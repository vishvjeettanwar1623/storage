'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

export interface BurnThroughProps {
  name?: string;
  role?: string;
  children?: ReactNode;
  className?: string;
}

const VS = `attribute vec2 a; varying vec2 v;
void main() { v = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;

const FS = `precision highp float;
varying vec2 v;
uniform sampler2D u_paper;
uniform float u_burn, u_time, u_aspect;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p *= 2.1; a *= 0.5; }
  return s;
}
void main() {
  vec2 p = (v - 0.5) * vec2(u_aspect, 1.0);
  float far = length(vec2(u_aspect, 1.0)) * 0.5;
  float d = length(p) + (fbm(p * 5.0) - 0.5) * 0.45 - mix(-0.3, far + 0.45, u_burn);
  float alive = smoothstep(0.0, 0.006, d);

  vec3 paper = texture2D(u_paper, v).rgb;
  paper = mix(paper, paper * vec3(0.72, 0.48, 0.25), 1.0 - smoothstep(0.04, 0.16, d));
  paper = mix(paper, vec3(0.06, 0.035, 0.02), 1.0 - smoothstep(0.012, 0.06, d));

  float flicker = 0.6 + 0.8 * noise(p * 28.0 + vec2(0.0, -u_time * 3.0));
  float ember = (1.0 - smoothstep(0.0, 0.028, d)) * flicker * step(0.001, u_burn);
  paper += vec3(1.0, 0.34, 0.04) * ember * 1.4;

  float shade = (1.0 - alive) * smoothstep(-0.07, 0.0, d) * 0.6;
  gl_FragColor = vec4(paper * alive, alive + shade);
}`;

const CSS = `
.bt { position: relative; height: 280%; min-height: 280vh; }
.bt-stage { position: sticky; top: 0; height: 100%; min-height: 100vh; overflow: hidden;
  background: #0e0d0c; color: #e9e2d3; }
.bt-under, .bt-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.bt-under { display: grid; place-items: center; padding: 24px; }
.bt-canvas { pointer-events: none; }
.bt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (prefers-reduced-motion: reduce) {
  .bt { height: auto; min-height: 0; }
  .bt-stage { position: static; height: auto; min-height: 100%; }
  .bt-canvas { display: none; }
  .bt-under { position: static; min-height: 100%; }
  .bt-sr { position: static; width: auto; height: auto; clip-path: none; text-align: center; }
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

function drawPaper(width: number, height: number, name: string, role: string) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const g = c.getContext('2d');
  if (!g) return c;
  g.fillStyle = '#e4dccb';
  g.fillRect(0, 0, width, height);
  for (let i = 0; i < (width * height) / 60; i++) {
    g.fillStyle = `rgba(70,55,35,${Math.random() * 0.16})`;
    g.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5);
  }
  g.fillStyle = '#171412';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = width * 0.16;
  g.font = `800 ${size}px Inter, system-ui, sans-serif`;
  size *= Math.min(1, (width * 0.88) / Math.max(1, g.measureText(name).width));
  g.font = `800 ${size}px Inter, system-ui, sans-serif`;
  g.fillText(name, width / 2, height / 2);
  const small = Math.max(12, width * 0.014);
  g.font = `${small}px "DM Mono", monospace`;
  g.fillText(role.toUpperCase(), width / 2, height * 0.27);
  g.fillStyle = '#9d3f37';
  g.fillText('SCROLL TO BURN ↓', width / 2, height * 0.88);
  g.fillRect(width * 0.87, height * 0.2, small * 2.8, small * 2.8);
  return c;
}

export default function BurnThrough({
  name = 'ELEMENTS',
  role = 'Full-Stack · Web3 · 3D',
  children,
  className = '',
}: BurnThroughProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;
    const gl = canvas.getContext('webgl');
    if (!gl) {
      canvas.style.display = 'none';
      return undefined;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.style.display = 'none';
      return undefined;
    }
    const shaders: WebGLShader[] = [];
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      shaders.push(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      return undefined;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const uBurn = gl.getUniformLocation(program, 'u_burn');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uAspect = gl.getUniformLocation(program, 'u_aspect');

    const scroller = getScrollParent(section);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      if (!canvas.width || !canvas.height) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        drawPaper(canvas.width, canvas.height, name, role)
      );
      gl.uniform1f(uAspect, canvas.width / canvas.height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.fonts?.ready.then(resize);

    let frame = 0;
    let shown = 0;
    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      const rect = section.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      if (rect.bottom < viewTop || rect.top > viewTop + viewHeight) return;
      const goal = Math.min(
        1,
        Math.max(0, (viewTop - rect.top) / Math.max(1, rect.height - viewHeight))
      );
      shown += (goal - shown) * 0.12;
      gl.uniform1f(uBurn, shown < 0.002 ? 0 : shown);
      gl.uniform1f(uTime, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    };
  }, [name, role]);

  return (
    <section ref={sectionRef} className={`bt ${className}`.trim()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bt-stage" style={{ minHeight: '100%' }}>
        <h1 className="bt-sr">{name}</h1>
        <div className="bt-under">{children}</div>
        <canvas ref={canvasRef} className="bt-canvas" aria-hidden="true" />
      </div>
    </section>
  );
}
