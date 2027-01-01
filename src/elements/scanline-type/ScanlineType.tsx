'use client';

import { useEffect, useRef } from 'react';

export interface ScanlineTypeProps {
  text?: string;
  phosphorColor?: string;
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
uniform float uGlitch;
uniform vec3 uPhosphor;
varying vec2 vUv;

void main() {
  // Subtle CRT barrel curve
  vec2 c = vUv * 2.0 - 1.0;
  c *= 1.0 + dot(c, c) * 0.065;
  vec2 uv = c * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(0.02, 0.02, 0.02, 1.0);
    return;
  }

  vec2 tuv = vec2(uv.x, 1.0 - uv.y);
  float band = step(0.92, fract(tuv.y * 9.0 + uTime * 1.4));
  float shift = (sin(tuv.y * 42.0 + uTime * 18.0) * 0.008 + band * 0.03) * uGlitch;

  float r = texture2D(uTex, vec2(tuv.x + shift + 0.0025, tuv.y)).a;
  float g = texture2D(uTex, vec2(tuv.x, tuv.y)).a;
  float b = texture2D(uTex, vec2(tuv.x - shift - 0.0025, tuv.y)).a;

  vec3 col = vec3(r * 1.1, g, b * 0.9) * uPhosphor;
  col += vec3(0.03, 0.04, 0.03);

  // Phosphor scanlines
  float scan = 0.78 + 0.22 * sin(gl_FragCoord.y * 1.6);
  float sweep = exp(-pow(fract(uv.y - uTime * 0.14) - 0.5, 2.0) * 180.0) * 0.14;
  col = col * scan + uPhosphor * sweep;

  float vig = 1.0 - smoothstep(0.65, 1.35, length(c));
  col *= mix(0.45, 1.0, vig);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '').padEnd(6, '0');
  const n = Number.parseInt(c.slice(0, 6), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function ScanlineType({
  text = 'SIGNAL',
  phosphorColor = '#ffd60a',
  className = '',
}: ScanlineTypeProps) {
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

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTex = gl.getUniformLocation(prog, 'uTex');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uGlitch = gl.getUniformLocation(prog, 'uGlitch');
    const uPhosphor = gl.getUniformLocation(prog, 'uPhosphor');
    gl.uniform1i(uTex, 0);
    const pc = hexToRgb(phosphorColor);
    gl.uniform3f(uPhosphor, pc[0], pc[1], pc[2]);

    const off = document.createElement('canvas');
    const octx = off.getContext('2d');
    let width = 1;
    let height = 1;
    let glitch = 0.08;
    let tGlitch = 0.08;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      if (octx) {
        off.width = width;
        off.height = height;
        octx.clearRect(0, 0, width, height);
        const fontSize = Math.min(width * 0.24, height * 0.42);
        octx.font = `900 ${fontSize}px Anton, Impact, sans-serif`;
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.fillStyle = '#fff';
        octx.fillText(text, width / 2, height / 2);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
      }
    };

    const draw = () => {
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uGlitch, glitch);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;
      glitch += (tGlitch - glitch) * Math.min(1, dt * 8);
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onEnter = () => { tGlitch = 0.85; };
    const onLeave = () => { tGlitch = 0.08; };
    const onDown = () => { glitch = 1.6; wake(); };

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
    canvas.addEventListener('pointerenter', onEnter, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerenter', onEnter);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [text, phosphorColor]);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-pointer touch-none ${className}`.trim()} aria-label={`${text} CRT scanline typography`} />;
}
