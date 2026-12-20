'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

export interface InkBleedProps {
  title?: string;
  children?: ReactNode;
  className?: string;
}

const VS = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FS = `
precision highp float;
uniform vec2 u_res;
uniform float u_t;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.1; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

  float fall = clamp(u_t / 0.15, 0.0, 1.0);
  vec2 q = p - vec2(0.0, (1.0 - fall * fall) * 0.65);
  q.y *= mix(0.55, 1.0, step(1.0, fall));
  float drop = (1.0 - smoothstep(0.018, 0.022, length(q))) * step(0.001, u_t);

  float s = clamp((u_t - 0.15) / 0.7, 0.0, 1.0);
  float reach = length(vec2(0.5 * u_res.x / u_res.y, 0.5)) + 0.35;
  float r = pow(s, 1.5) * reach;
  float ragged = (fbm(p * 4.0) - 0.5) * 0.36 + (fbm(p * 28.0) - 0.5) * 0.07;
  float d = length(p) + ragged * smoothstep(0.0, 0.15, s);
  float ink = (1.0 - smoothstep(r - 0.006, r + 0.006, d)) * step(0.001, s);
  float halo = (1.0 - smoothstep(r, r + 0.09, d)) * 0.4 * step(0.001, s);

  vec2 cell = floor(p * 11.0);
  vec2 centre = (cell + 0.3 + 0.4 * vec2(hash(cell), hash(cell + 7.0))) / 11.0;
  float size = 0.012 * step(0.82, hash(cell + 3.0)) * smoothstep(0.0, 0.1, r - length(centre) + 0.16);
  float spot = (1.0 - smoothstep(size * 0.7, size + 0.001, length(p - centre))) * step(0.0001, size);

  float alpha = max(max(drop, ink), max(halo, spot));
  vec3 color = vec3(0.055, 0.051, 0.047) + (fbm(p * 7.0) - 0.5) * 0.025 * (1.0 - s);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const CSS = `
.ib { position: relative; height: 260%; min-height: 260vh; --show: 0; }
.ib-stage { position: sticky; top: 0; height: 100%; min-height: 100vh; overflow: hidden;
  background: #e4dccb; color: #171412; }
.ib-title, .ib-under { position: absolute; inset: 0; display: grid; place-items: center;
  padding: 24px; text-align: center; }
.ib-title { align-content: start; padding-top: 18%;
  font: 800 clamp(2rem, 6vw, 4.5rem)/1 Inter, system-ui, sans-serif; }
.ib-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.ib-under { color: #e9e2d3; opacity: var(--show); visibility: hidden;
  transform: translateY(calc((1 - var(--show)) * 24px)); }
@media (prefers-reduced-motion: reduce) {
  .ib { height: auto; min-height: 0; }
  .ib-stage { position: static; height: auto; background: #0e0d0c; }
  .ib-canvas { display: none; }
  .ib-title, .ib-under { position: static; color: #e9e2d3; opacity: 1;
    visibility: visible !important; transform: none; padding: 48px 24px; }
}`;

function getScrollParent(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function InkBleed({ title = 'The work', children, className = '' }: InkBleedProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const underRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const under = underRef.current;
    if (!section || !canvas || !under) return undefined;
    const gl = canvas.getContext('webgl');
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uT: WebGLUniformLocation | null = null;
    const shaders: WebGLShader[] = [];

    if (gl) {
      program = gl.createProgram();
      if (program) {
        (
          [
            [gl.VERTEX_SHADER, VS],
            [gl.FRAGMENT_SHADER, FS],
          ] as const
        ).forEach(([type, src]) => {
          const shader = gl.createShader(type);
          if (!shader || !program) return;
          gl.shaderSource(shader, src);
          gl.compileShader(shader);
          gl.attachShader(program, shader);
          shaders.push(shader);
        });
        gl.linkProgram(program);
        gl.useProgram(program);
        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(program, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        uRes = gl.getUniformLocation(program, 'u_res');
        uT = gl.getUniformLocation(program, 'u_t');
      }
    }

    const scroller = getScrollParent(section);
    const target: EventTarget = scroller ?? window;

    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const t = Math.min(
        1,
        Math.max(0, (viewTop - rect.top) / Math.max(1, rect.height - viewHeight))
      );
      const show = gl ? Math.min(1, Math.max(0, (t - 0.8) / 0.15)) : 1;
      section.style.setProperty('--show', String(show));
      under.style.visibility = show > 0 ? 'visible' : 'hidden';
      if (!gl || !program) {
        canvas.style.background = '#0e0d0c';
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uT, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    target.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      if (gl) {
        if (buffer) gl.deleteBuffer(buffer);
        shaders.forEach((s) => gl.deleteShader(s));
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={`ib ${className}`.trim()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ib-stage" style={{ minHeight: '100%' }}>
        <h2 className="ib-title">{title}</h2>
        <canvas ref={canvasRef} className="ib-canvas" aria-hidden="true" />
        <div ref={underRef} className="ib-under">
          {children}
        </div>
      </div>
    </section>
  );
}
