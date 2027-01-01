'use client';

import { useEffect, useRef } from 'react';

export interface ReactionBloomProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (gl_FragCoord.xy / uRes - 0.5) * aspect * 3.4;
  vec2 mp = (uPointer - 0.5) * aspect * 3.4;
  float t = uTime * 0.25;

  // Domain-warped organic Turing / coral ridges
  vec2 w = vec2(fbm(p + t), fbm(p - t + vec2(5.2, 1.3)));
  vec2 w2 = vec2(fbm(p + 2.1 * w + vec2(1.7, 9.2) + t * 0.5), fbm(p + 2.1 * w + vec2(8.3, 2.8) - t * 0.5));
  float n = fbm(p + 2.4 * w2);

  float dMouse = length(p - mp);
  float bands = sin((n * 18.0) - exp(-dMouse * 1.4) * 5.0 + t * 2.0);
  float ridge = smoothstep(-0.18, 0.22, bands);

  vec3 dark = vec3(0.05, 0.05, 0.06);
  vec3 cream = vec3(0.97, 0.96, 0.93);
  vec3 accent = vec3(1.0, 0.30, 0.10);

  vec3 col = mix(dark, cream, ridge);
  float highlight = exp(-dMouse * 1.8) * ridge;
  col = mix(col, accent, highlight * 0.92);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function ReactionBloom({ className = '' }: ReactionBloomProps) {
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

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uPointer = gl.getUniformLocation(prog, 'uPointer');

    let w = 1, h = 1, px = 0.5, py = 0.5, tx = 0.5, ty = 0.5, elapsed = 0, last = performance.now(), raf = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width * dpr));
      h = Math.max(1, Math.round(r.height * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    const draw = () => {
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, px, py);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;
      px += (tx - px) * Math.min(1, dt * 8);
      py += (ty - py) * Math.min(1, dt * 8);
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(r.width, 1);
      ty = 1 - (e.clientY - r.top) / Math.max(r.height, 1);
    };
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); });
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full touch-none ${className}`.trim()} aria-label="Organic reaction-diffusion coral bloom shader" />;
}
