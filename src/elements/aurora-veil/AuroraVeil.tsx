'use client';

import { useEffect, useRef } from 'react';

export interface AuroraVeilProps {
  className?: string;
  colorA?: string;
  colorB?: string;
  colorC?: string;
  speed?: number;
}

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 drift = (uPointer - 0.5) * 0.45;
  float t = uTime * 0.28;

  // Deep sky base
  vec3 col = mix(vec3(0.03, 0.04, 0.06), vec3(0.05, 0.07, 0.11), uv.y);

  // Subtle starfield
  vec2 starGrid = floor(gl_FragCoord.xy / 3.0);
  float s = hash(starGrid);
  if (s > 0.9965) {
    float twinkle = 0.5 + 0.5 * sin(uTime * 2.5 + s * 100.0);
    col += vec3(0.85, 0.9, 1.0) * twinkle * smoothstep(0.15, 0.8, uv.y) * 0.65;
  }

  // Three volumetric curtain ribbons
  vec3 accum = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float bandOffset = (fi - 1.0) * 0.22;
    float sway = fbm(vec2(p.x * 1.35 + fi * 3.1 + t * (0.45 + fi * 0.12), fi * 1.7 + drift.x));
    float yLine = bandOffset + (sway - 0.5) * 0.62 + drift.y * (0.4 + fi * 0.2) + sin(p.x * 1.9 + t + fi * 2.1) * 0.08;

    float d = uv.y - (0.52 + yLine);
    float upward = smoothstep(-0.04, 0.03, d) * exp(-max(d, 0.0) * (4.2 - fi * 0.6));
    float shimmer = 0.6 + 0.4 * fbm(vec2(p.x * 5.2 + t * 0.9, uv.y * 2.2 - t * 0.4 + fi));
    float rays = 0.72 + 0.28 * sin(p.x * 24.0 + sway * 10.0 + t * 1.6);

    vec3 tint = i == 0 ? uColorA : (i == 1 ? uColorB : uColorC);
    accum += tint * upward * shimmer * rays * (0.62 - fi * 0.08);
  }

  // Soft tone-mapping
  col += accum;
  col = col / (1.0 + col * 0.35);

  float dither = (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.01;
  col += dither;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').padEnd(6, '0');
  const num = Number.parseInt(clean.slice(0, 6), 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function AuroraVeil({
  className = '',
  colorA = '#22d3ee',
  colorB = '#ffd60a',
  colorC = '#ff4d1a',
  speed = 1,
}: AuroraVeilProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;

    const prog = gl.createProgram();
    if (!prog) return undefined;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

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
    const uColorA = gl.getUniformLocation(prog, 'uColorA');
    const uColorB = gl.getUniformLocation(prog, 'uColorB');
    const uColorC = gl.getUniformLocation(prog, 'uColorC');

    const a = hexToRgb(colorA);
    const b = hexToRgb(colorB);
    const c = hexToRgb(colorC);
    gl.uniform3f(uColorA, a[0], a[1], a[2]);
    gl.uniform3f(uColorB, b[0], b[1], b[2]);
    gl.uniform3f(uColorC, c[0], c[1], c[2]);

    let ptrX = 0.5;
    let ptrY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let width = 1;
    let height = 1;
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
    };

    const draw = () => {
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, ptrX, ptrY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt * speed;
      ptrX += (targetX - ptrX) * Math.min(1, dt * 4);
      ptrY += (targetY - ptrY) * Math.min(1, dt * 4);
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
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetY = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      if (reduce) {
        ptrX = targetX;
        ptrY = targetY;
        draw();
      }
    };

    const onLeave = () => {
      targetX = 0.5;
      targetY = 0.5;
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) wake();
      },
      { threshold: 0.01 },
    );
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
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [colorA, colorB, colorC, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full touch-none ${className}`.trim()}
      aria-label="Volumetric aurora veil light ribbons"
    />
  );
}
