'use client';

import { useEffect, useRef } from 'react';

export interface RainOnGlassProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;

vec3 N13(float p) {
  vec3 p3 = fract(vec3(p) * vec3(.1031, .11369, .13787));
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3((p3.x + p3.y) * p3.z, (p3.x + p3.z) * p3.y, (p3.y + p3.z) * p3.x));
}

vec2 dropLayer(vec2 uv, float t) {
  vec2 UV = uv;
  uv.y += t * 0.72;
  vec2 a = vec2(6.0, 1.0);
  vec2 grid = a * 2.0;
  vec2 id = floor(uv * grid);
  float colShift = N13(id.x).x;
  uv.y += colShift;
  id = floor(uv * grid);
  vec3 n = N13(id.x * 35.2 + id.y * 2376.1);
  vec2 st = fract(uv * grid) - vec2(0.5, 0.0);
  float x = (n.x - 0.5) * 0.8;
  float y = UV.y * 20.0;
  float wiggle = sin(y + sin(y));
  x += wiggle * (0.5 - abs(x)) * (n.z - 0.5);
  x *= 0.7;
  float ti = fract(t + n.z);
  y = (smoothstep(0.0, 0.85, ti) - smoothstep(0.85, 1.0, ti) - 0.5) * 0.9 + 0.5;
  vec2 p = vec2(x, y);
  float d = length((st - p) * a.yx);
  float mainDrop = smoothstep(0.4, 0.0, d);
  float r = sqrt(smoothstep(1.0, y, st.y));
  float cd = abs(st.x - x);
  float trail = smoothstep(0.23 * r, 0.15 * r * r, cd);
  float trailFront = smoothstep(-0.02, 0.02, st.y - y);
  trail *= trailFront * r * r;
  return vec2(mainDrop, trail);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / max(uRes.y, 1.0);
  float t = uTime * 0.35;

  vec2 d1 = dropLayer(uv, t);
  vec2 d2 = dropLayer(uv * 1.85 + 7.2, t * 1.15);
  float drops = smoothstep(0.3, 1.0, d1.x + d2.x * 0.7);
  float trail = clamp(d1.y + d2.y * 0.6, 0.0, 1.0);

  // Night city bokeh behind frosted rain glass
  vec2 buv = uv + vec2(drops * 0.08, drops * 0.12);
  vec3 col = mix(vec3(0.04, 0.06, 0.10), vec3(0.09, 0.08, 0.14), buv.y + 0.5);
  col += vec3(1.0, 0.36, 0.14) * exp(-length(buv - vec2(-0.42, 0.08)) * 3.8) * 0.75;
  col += vec3(1.0, 0.84, 0.08) * exp(-length(buv - vec2(0.32, 0.18)) * 4.5) * 0.65;
  col += vec3(0.18, 0.78, 0.96) * exp(-length(buv - vec2(0.06, -0.18)) * 3.2) * 0.65;

  float clarity = clamp(drops * 1.2 + trail * 0.9, 0.0, 1.0);
  col = mix(col * 0.62 + vec3(0.04, 0.05, 0.07), col * 1.45 + vec3(0.12) * drops, clarity);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function RainOnGlass({ className = '' }: RainOnGlassProps) {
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
    const draw = () => { gl.uniform2f(uRes, w, h); gl.uniform1f(uTime, elapsed); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const tick = (now: number) => {
      raf = 0; if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      if (!reduce) elapsed += dt; draw(); if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const ro = new ResizeObserver(() => { resize(); draw(); }); ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); }); io.observe(canvas);
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`.trim()} aria-label="Procedural WebGL rain droplets on foggy glass" />;
}
