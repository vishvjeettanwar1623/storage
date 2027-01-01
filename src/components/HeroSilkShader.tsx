'use client';

import { useEffect, useRef } from 'react';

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
uniform float uHover;
uniform vec3 uRipples[4];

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
    p = rot * p * 2.02 + vec2(1.9, 7.3);
    a *= 0.5;
  }
  return v;
}

float heightAt(vec2 p, float t) {
  // Domain-warped flowing silk surface
  vec2 q = vec2(
    fbm(p * 1.1 + vec2(t * 0.14, -t * 0.09)),
    fbm(p * 1.1 + vec2(4.2 - t * 0.11, 1.7 + t * 0.12))
  );
  vec2 r = vec2(
    fbm(p * 1.4 + 2.4 * q + vec2(t * 0.08, 3.1)),
    fbm(p * 1.4 + 2.4 * q + vec2(7.6, -t * 0.07))
  );
  float h = fbm(p * 1.2 + 1.8 * r) * 1.15;

  // Crisp pleated silk waves
  h += sin(p.x * 2.1 + r.x * 3.8 + t * 0.35) * 0.12;
  h += cos(p.y * 1.8 - r.y * 3.2 - t * 0.28) * 0.10;

  // Interactive pointer lens dent/crest
  vec2 dp = p - uPointer;
  float d = length(dp);
  h += sin(d * 10.5 - t * 3.4) * exp(-d * 2.2) * 0.14 * uHover;
  h += exp(-d * d * 3.2) * 0.18 * uHover;

  // Click ripples
  for (int i = 0; i < 4; i++) {
    vec3 rip = uRipples[i];
    if (rip.z >= 0.0) {
      float age = rip.z;
      float rd = length(p - rip.xy);
      float front = age * 1.25;
      float env = exp(-pow((rd - front) * 4.2, 2.0)) * exp(-age * 0.95);
      h += sin((rd - front) * 20.0) * env * 0.22;
    }
  }
  return h;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = ((gl_FragCoord.xy / uRes) * 2.0 - 1.0) * aspect;
  float t = uTime;

  float e = 0.012;
  float h = heightAt(p, t);
  float hx = heightAt(p + vec2(e, 0.0), t);
  float hy = heightAt(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3((h - hx) / e * 0.16, (h - hy) / e * 0.16, 1.0));

  vec3 lightPos = normalize(vec3(-0.35 + uPointer.x * 0.35 * uHover, 0.48 + uPointer.y * 0.35 * uHover, 0.86));
  vec3 viewDir = normalize(vec3(-p * 0.18, 1.0));
  vec3 halfVec = normalize(lightPos + viewDir);

  float diff = clamp(dot(n, lightPos) * 0.5 + 0.5, 0.0, 1.0);
  float spec = pow(max(dot(n, halfVec), 0.0), 34.0);
  float sheen = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);

  // LazyDev poster-yellow sculptural palette
  vec3 valley = vec3(0.89, 0.65, 0.00);
  vec3 baseYellow = vec3(1.00, 0.84, 0.04);
  vec3 sunlit = vec3(1.00, 0.96, 0.64);
  vec3 accent = vec3(1.00, 0.30, 0.10);

  vec3 col = mix(valley, baseYellow, smoothstep(0.18, 0.72, diff));
  col = mix(col, sunlit, spec * 0.62 + sheen * 0.28);

  // Ultra-subtle topographic contour lines carved into the yellow silk
  float bands = abs(fract(h * 7.0) - 0.5);
  float contour = 1.0 - smoothstep(0.0, 0.045, bands);
  col = mix(col, valley * 0.82, contour * 0.22);

  // Warm signal-orange micro-rim hugging the pointer wake
  float nearMouse = exp(-length(p - uPointer) * 2.1) * uHover;
  col = mix(col, accent, contour * nearMouse * 0.42);

  // Soft corner vignette so the center wordmark always pops
  float vig = 1.0 - smoothstep(0.55, 1.65, length(p / aspect));
  col = mix(col * 0.94, col, vig);

  // Tactile print-stock grain
  float grain = (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.022;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function HeroSilkShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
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
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uRipples = gl.getUniformLocation(prog, 'uRipples[0]');

    const ripples = new Float32Array(12);
    for (let i = 0; i < 4; i++) ripples[i * 3 + 2] = -1;
    let ripCursor = 0;

    let width = 1;
    let height = 1;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let hover = 0;
    let tHover = 0;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Cap DPR at 1.5 for buttery 60fps across full-screen viewports
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const draw = () => {
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, px, py);
      gl.uniform1f(uHover, hover);
      gl.uniform3fv(uRipples, ripples);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;

      px += (tx - px) * Math.min(1, dt * 6);
      py += (ty - py) * Math.min(1, dt * 6);
      hover += (tHover - hover) * Math.min(1, dt * 4);

      for (let i = 0; i < 4; i++) {
        if (ripples[i * 3 + 2] >= 0) {
          ripples[i * 3 + 2] += dt;
          if (ripples[i * 3 + 2] > 4.2) ripples[i * 3 + 2] = -1;
        }
      }

      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const parent = canvas.parentElement;
    const toScene = (e: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = 1 - ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2;
      const aspect = rect.width / Math.max(rect.height, 1);
      return [nx * aspect, ny];
    };

    const onMove = (e: PointerEvent) => {
      const [x, y] = toScene(e);
      tx = x;
      ty = y;
      tHover = 1;
      if (reduce) {
        px = x;
        py = y;
        hover = 0.6;
        draw();
      }
    };

    const onLeave = () => {
      tHover = 0;
    };

    const onDown = (e: PointerEvent) => {
      const [x, y] = toScene(e);
      ripples[ripCursor * 3] = x;
      ripples[ripCursor * 3 + 1] = y;
      ripples[ripCursor * 3 + 2] = 0;
      ripCursor = (ripCursor + 1) % 4;
      wake();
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
      { threshold: 0.01 }
    );
    io.observe(canvas);

    parent?.addEventListener('pointermove', onMove, { passive: true });
    parent?.addEventListener('pointerleave', onLeave, { passive: true });
    parent?.addEventListener('pointerdown', onDown, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      parent?.removeEventListener('pointermove', onMove);
      parent?.removeEventListener('pointerleave', onLeave);
      parent?.removeEventListener('pointerdown', onDown);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
