'use client';

import { useEffect, useRef } from 'react';

export interface VoronoiCellsProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 uv = (gl_FragCoord.xy / uRes) * aspect * 4.2;
  vec2 mp = uPointer * aspect * 4.2;

  vec2 n = floor(uv);
  vec2 f = fract(uv);

  float md = 8.0;
  float md2 = 8.0;
  vec2 cellId = vec2(0.0);

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash2(n + g);
      o = 0.5 + 0.42 * sin(uTime * 0.7 + 6.2831 * o);
      vec2 r = g + o - f;
      float d = length(r);
      if (d < md) {
        md2 = md;
        md = d;
        cellId = n + g;
      } else if (d < md2) {
        md2 = d;
      }
    }
  }

  float edge = smoothstep(0.03, 0.11, md2 - md);
  float distMouse = length(uv - mp);
  float pulse = exp(-distMouse * 0.7);
  float tint = fract(sin(dot(cellId, vec2(12.9898, 78.233))) * 43758.5453);

  vec3 base = mix(vec3(0.06, 0.08, 0.12), vec3(0.16, 0.18, 0.24), tint);
  vec3 hot = mix(vec3(1.0, 0.30, 0.10), vec3(1.0, 0.84, 0.04), tint);
  vec3 cellCol = mix(base, hot, pulse * 0.82);

  vec3 edgeCol = mix(vec3(0.14, 0.92, 0.96), vec3(1.0, 0.84, 0.04), pulse);
  vec3 col = mix(edgeCol, cellCol, edge);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function VoronoiCells({ className = '' }: VoronoiCellsProps) {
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

  return <canvas ref={canvasRef} className={`block h-full w-full touch-none ${className}`.trim()} aria-label="Animated WebGL Voronoi stained-glass cells" />;
}
