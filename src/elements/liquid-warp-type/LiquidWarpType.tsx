'use client';

import { useEffect, useRef } from 'react';

export interface LiquidWarpTypeProps {
  text?: string;
  color?: string;
  accentColor?: string;
  backgroundColor?: string;
  className?: string;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uHover;
uniform vec3 uBg;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 mp = (uPointer - 0.5) * aspect;
  float d = length(p - mp);

  // Subtle ambient liquid flow
  float ambX = sin(uv.y * 14.0 + uTime * 1.4) * 0.004;
  float ambY = cos(uv.x * 11.0 - uTime * 1.1) * 0.003;

  // Interactive cursor ripple warp
  float ripple = sin(d * 28.0 - uTime * 8.0) * exp(-d * 4.5) * 0.045 * uHover;
  vec2 dir = normalize(p - mp + vec2(0.0001));
  vec2 offset = vec2(ambX, ambY) + dir * ripple / aspect;

  vec2 uvR = uv + offset * 1.25;
  vec2 uvG = uv + offset;
  vec2 uvB = uv + offset * 0.78;

  float r = texture2D(uTex, uvR).r;
  float g = texture2D(uTex, uvG).g;
  float b = texture2D(uTex, uvB).b;
  float a = max(max(r, g), b);

  vec3 textCol = vec3(r, g, b);
  float glow = exp(-d * 5.0) * uHover * 0.22;
  vec3 col = mix(uBg, textCol, a) + uAccent * glow * (1.0 - a * 0.5);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '').padEnd(6, '0');
  const n = Number.parseInt(c.slice(0, 6), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function LiquidWarpType({
  text = 'LIQUID',
  color = '#f8f8f6',
  accentColor = '#ff4d1a',
  backgroundColor = '#0c0c0c',
  className = '',
}: LiquidWarpTypeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;
    const prog = gl.createProgram();
    if (!prog) return undefined;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const texCanvas = document.createElement('canvas');
    const texCtx = texCanvas.getContext('2d');
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTex = gl.getUniformLocation(prog, 'uTex');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uPointer = gl.getUniformLocation(prog, 'uPointer');
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uBg = gl.getUniformLocation(prog, 'uBg');
    const uAccent = gl.getUniformLocation(prog, 'uAccent');

    const bg = hexToRgb(backgroundColor);
    const acc = hexToRgb(accentColor);
    gl.uniform3f(uBg, bg[0], bg[1], bg[2]);
    gl.uniform3f(uAccent, acc[0], acc[1], acc[2]);
    gl.uniform1i(uTex, 0);

    let width = 1;
    let height = 1;
    let px = 0.5;
    let py = 0.5;
    let tx = 0.5;
    let ty = 0.5;
    let hover = 0;
    let tHover = 0;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const paintText = () => {
      if (!texCtx) return;
      texCanvas.width = width;
      texCanvas.height = height;
      texCtx.clearRect(0, 0, width, height);
      const fontSize = Math.min(width * 0.24, height * 0.42);
      texCtx.font = `900 ${fontSize}px Anton, Impact, "Arial Black", sans-serif`;
      texCtx.textAlign = 'center';
      texCtx.textBaseline = 'middle';
      texCtx.fillStyle = color;
      texCtx.fillText(text, width / 2, height / 2);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      paintText();
    };

    const draw = () => {
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, px, py);
      gl.uniform1f(uHover, hover);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;
      px += (tx - px) * Math.min(1, dt * 10);
      py += (ty - py) * Math.min(1, dt * 10);
      hover += (tHover - hover) * Math.min(1, dt * 6);
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(r.width, 1);
      ty = (e.clientY - r.top) / Math.max(r.height, 1);
      tHover = 1;
    };
    const onLeave = () => {
      tHover = 0;
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) wake();
    });
    io.observe(canvas);

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [text, color, accentColor, backgroundColor]);

  return <canvas ref={canvasRef} className={`block h-full w-full touch-none ${className}`.trim()} aria-label={`${text} liquid warp typography`} />;
}
