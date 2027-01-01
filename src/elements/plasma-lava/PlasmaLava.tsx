'use client';

import { useEffect, useRef } from 'react';

export interface PlasmaLavaProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (gl_FragCoord.xy / uRes * 2.0 - 1.0) * aspect;
  float t = uTime * 0.55;

  float field = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = vec2(
      sin(t * (0.7 + fi * 0.13) + fi * 1.9) * 0.85,
      cos(t * (0.55 + fi * 0.11) + fi * 2.7) * 0.58
    );
    float r = 0.24 + 0.07 * sin(fi * 3.1 + t);
    float d = length(p - c);
    field += (r * r) / (d * d + 0.015);
  }
  // Pointer metaball
  float dp = length(p - uPointer);
  field += (0.28 * 0.28) / (dp * dp + 0.018);

  float edge = smoothstep(0.92, 1.06, field);
  float inner = smoothstep(1.06, 2.35, field);

  // Subtle shading from field gradient approximation
  vec3 bg = mix(vec3(0.06, 0.04, 0.08), vec3(0.14, 0.05, 0.08), gl_FragCoord.y / uRes.y);
  vec3 lava = mix(vec3(1.0, 0.30, 0.10), vec3(1.0, 0.84, 0.04), inner);
  float gloss = smoothstep(1.8, 2.7, field) * 0.42;

  vec3 col = mix(bg, lava + vec3(gloss), edge);
  // Ambient rim glow outside blobs
  col += vec3(1.0, 0.32, 0.10) * smoothstep(0.35, 1.0, field) * (1.0 - edge) * 0.32;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function PlasmaLava({ className = '' }: PlasmaLavaProps) {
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

    let w = 1, h = 1, px = 0, py = 0, tx = 0, ty = 0, elapsed = 0, last = performance.now(), raf = 0, visible = true;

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
      const aspect = r.width / Math.max(r.height, 1);
      tx = (((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1) * aspect;
      ty = (1 - ((e.clientY - r.top) / Math.max(r.height, 1)) * 2);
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

  return <canvas ref={canvasRef} className={`block h-full w-full touch-none ${className}`.trim()} aria-label="Interactive WebGL plasma lava metaballs" />;
}
