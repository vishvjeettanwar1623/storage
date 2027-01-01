'use client';

import { useEffect, useRef } from 'react';

export interface QuantumWaveProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uSources[5];

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (gl_FragCoord.xy / uRes * 2.0 - 1.0) * aspect;

  float sum = 0.0;
  for (int i = 0; i < 5; i++) {
    float d = length(p - uSources[i]);
    sum += sin(d * 24.0 - uTime * 3.8) / (1.0 + d * 1.4);
  }
  sum /= 2.2;

  float band = smoothstep(-0.15, 0.25, sum);
  float crest = smoothstep(0.62, 0.92, abs(sum));

  vec3 bg = vec3(0.04, 0.06, 0.10);
  vec3 cyan = vec3(0.13, 0.83, 0.93);
  vec3 yellow = vec3(1.0, 0.84, 0.04);

  vec3 col = mix(bg, cyan * 0.65, band);
  col = mix(col, yellow, crest * 0.78);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function QuantumWave({ className = '' }: QuantumWaveProps) {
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
    const uSources = gl.getUniformLocation(prog, 'uSources[0]');

    const sources = new Float32Array([-0.6, 0.2, 0.6, -0.2, 0.0, 0.45, -0.35, -0.45, 0.35, 0.35]);
    let cursor = 0;
    let w = 1, h = 1, elapsed = 0, last = performance.now(), raf = 0, visible = true;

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
      gl.uniform2fv(uSources, sources);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const aspect = r.width / Math.max(r.height, 1);
      sources[cursor * 2] = (((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1) * aspect;
      sources[cursor * 2 + 1] = (1 - ((e.clientY - r.top) / Math.max(r.height, 1)) * 2);
      cursor = (cursor + 1) % 5;
      draw();
    };
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); });
    io.observe(canvas);
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-crosshair touch-none ${className}`.trim()} aria-label="Interactive WebGL quantum wave interference" />;
}
