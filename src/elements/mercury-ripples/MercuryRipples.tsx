'use client';

import { useEffect, useRef } from 'react';

export interface MercuryRipplesProps {
  className?: string;
  baseColor?: string;
  highlightColor?: string;
  accentColor?: string;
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
uniform float uPointerStrength;
uniform vec3 uDrops[6];
uniform vec3 uBase;
uniform vec3 uHighlight;
uniform vec3 uAccent;

float heightAt(vec2 p, float t) {
  float h = 0.0;
  h += sin(p.x * 3.1 + t * 1.1) * cos(p.y * 2.7 - t * 0.9) * 0.12;
  h += sin(length(p * vec2(1.1, 0.9)) * 5.2 - t * 1.7) * 0.08;
  h += cos(p.x * 6.4 - p.y * 4.1 + t * 1.3) * 0.035;

  // Pointer wake
  vec2 dp = p - uPointer;
  float r = length(dp);
  h += sin(r * 18.0 - t * 6.0) * exp(-r * 3.8) * 0.28 * uPointerStrength;
  h -= exp(-r * r * 14.0) * 0.18 * uPointerStrength;

  // Click ripples
  for (int i = 0; i < 6; i++) {
    vec3 drop = uDrops[i];
    if (drop.z >= 0.0) {
      float age = drop.z;
      float dr = length(p - drop.xy);
      float front = age * 1.35;
      float env = exp(-pow((dr - front) * 5.5, 2.0)) * exp(-age * 1.1);
      h += sin((dr - front) * 26.0) * env * 0.26;
    }
  }
  return h;
}

vec3 envReflect(vec3 rd) {
  float up = clamp(rd.y * 0.5 + 0.5, 0.0, 1.0);
  float band1 = smoothstep(0.45, 0.52, up) - smoothstep(0.54, 0.68, up);
  float band2 = smoothstep(0.18, 0.28, rd.x * 0.5 + 0.5) * smoothstep(0.82, 0.65, rd.x * 0.5 + 0.5);
  float hot = pow(max(dot(rd, normalize(vec3(-0.55, 0.62, 0.56))), 0.0), 18.0);
  float rim = pow(max(dot(rd, normalize(vec3(0.75, 0.15, 0.64))), 0.0), 8.0);

  vec3 col = mix(uBase * 0.35, uBase * 1.2, smoothstep(0.0, 0.85, up));
  col += uHighlight * (band1 * 1.25 + hot * 1.85);
  col += uAccent * (rim * 0.65 * band2 + pow(1.0 - abs(rd.y), 4.0) * 0.22);
  return col;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = ((gl_FragCoord.xy / uRes) * 2.0 - 1.0) * aspect;
  float t = uTime;

  float e = 0.008;
  float h = heightAt(p, t);
  float hx = heightAt(p + vec2(e, 0.0), t);
  float hy = heightAt(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3((h - hx) / e * 0.22, (h - hy) / e * 0.22, 1.0));

  vec3 viewDir = normalize(vec3(-p * 0.32, 1.2));
  vec3 refl = reflect(-viewDir, n);

  float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
  vec3 col = envReflect(refl);
  col = mix(col, uHighlight, fres * 0.45);

  // Specular glint along wave crests
  float spec = pow(max(dot(refl, normalize(vec3(0.3, 0.55, 0.78))), 0.0), 42.0);
  col += uHighlight * spec * 1.1;

  // Subtle vignette
  float vig = 1.0 - smoothstep(0.65, 1.85, length(p / aspect));
  col *= mix(0.68, 1.0, vig);

  // Fine dither
  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
  col += dither;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').padEnd(6, '0');
  const num = Number.parseInt(clean.slice(0, 6), 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function MercuryRipples({
  className = '',
  baseColor = '#6e737b',
  highlightColor = '#f8f8f6',
  accentColor = '#ffd60a',
  speed = 1,
}: MercuryRipplesProps) {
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
    const uPointerStrength = gl.getUniformLocation(prog, 'uPointerStrength');
    const uDrops = gl.getUniformLocation(prog, 'uDrops[0]');
    const uBase = gl.getUniformLocation(prog, 'uBase');
    const uHighlight = gl.getUniformLocation(prog, 'uHighlight');
    const uAccent = gl.getUniformLocation(prog, 'uAccent');

    const base = hexToRgb(baseColor);
    const hi = hexToRgb(highlightColor);
    const acc = hexToRgb(accentColor);
    gl.uniform3f(uBase, base[0], base[1], base[2]);
    gl.uniform3f(uHighlight, hi[0], hi[1], hi[2]);
    gl.uniform3f(uAccent, acc[0], acc[1], acc[2]);

    const drops = new Float32Array(18);
    for (let i = 0; i < 6; i++) drops[i * 3 + 2] = -1;
    let dropCursor = 0;

    let ptrX = 0;
    let ptrY = 0;
    let targetX = 0;
    let targetY = 0;
    let strength = 0;
    let targetStrength = 0;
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
      gl.uniform1f(uPointerStrength, strength);
      gl.uniform3fv(uDrops, drops);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt * speed;

      ptrX += (targetX - ptrX) * Math.min(1, dt * 8);
      ptrY += (targetY - ptrY) * Math.min(1, dt * 8);
      strength += (targetStrength - strength) * Math.min(1, dt * 5);

      for (let i = 0; i < 6; i++) {
        if (drops[i * 3 + 2] >= 0) {
          drops[i * 3 + 2] += dt;
          if (drops[i * 3 + 2] > 4.5) drops[i * 3 + 2] = -1;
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

    const toScene = (e: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = 1 - ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2;
      const aspect = rect.width / Math.max(rect.height, 1);
      return [nx * aspect, ny];
    };

    const onMove = (e: PointerEvent) => {
      const [x, y] = toScene(e);
      targetX = x;
      targetY = y;
      targetStrength = 1;
      if (reduce) {
        ptrX = x;
        ptrY = y;
        strength = 0.7;
        draw();
      }
    };

    const onLeave = () => {
      targetStrength = 0;
    };

    const onDown = (e: PointerEvent) => {
      const [x, y] = toScene(e);
      drops[dropCursor * 3] = x;
      drops[dropCursor * 3 + 1] = y;
      drops[dropCursor * 3 + 2] = 0;
      dropCursor = (dropCursor + 1) % 6;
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
      { threshold: 0.01 },
    );
    io.observe(canvas);

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [baseColor, highlightColor, accentColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full cursor-crosshair touch-none ${className}`.trim()}
      aria-label="Interactive liquid mercury ripple shader"
    />
  );
}
