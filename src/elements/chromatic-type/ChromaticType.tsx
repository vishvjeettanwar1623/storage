'use client';

import { useEffect, useRef } from 'react';

export interface ChromaticTypeProps {
  text?: string;
}

const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uMouse;
uniform float uSpeed, uTime;
void main(){
  vec2 uv = vUv;
  uv.y = 1.0 - uv.y;
  vec2 d = uv - uMouse;
  float dist = length(d);
  float wave = sin(dist * 24.0 - uTime * 5.0) * exp(-dist * 3.8);
  vec2 disp = normalize(d + 0.0001) * wave * (0.014 + 0.045 * uSpeed);
  float split = (0.004 + 0.022 * uSpeed) * (0.4 + 0.6 * exp(-dist * 2.5));
  vec2 dir = normalize(d + vec2(0.001, 0.0));
  float r = texture2D(uTex, uv + disp + dir * split).r;
  float g = texture2D(uTex, uv + disp).g;
  float b = texture2D(uTex, uv + disp - dir * split).b;
  vec3 col = vec3(r, g, b);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function ChromaticType({ text = 'OPTICS' }: ChromaticTypeProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext('webgl');
    if (!cv || !gl) return undefined;

    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    const art = document.createElement('canvas');
    const paint = (w: number, h: number) => {
      art.width = w;
      art.height = h;
      const c = art.getContext('2d')!;
      c.fillStyle = '#0c0c0c';
      c.fillRect(0, 0, w, h);
      const size = Math.min(w * 0.22, h * 0.5);
      c.font = `700 ${size}px Anton, Impact, sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#f8f8f6';
      c.fillText(text, w / 2, h / 2);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
    };

    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uSpeed = gl.getUniformLocation(prog, 'uSpeed');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    let mx = 0.5;
    let my = 0.5;
    let tx = 0.5;
    let ty = 0.5;
    let speed = 0;
    let raf = 0;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr));
      const h = Math.max(1, Math.round(cv.clientHeight * dpr));
      cv.width = w;
      cv.height = h;
      gl.viewport(0, 0, w, h);
      paint(w, h);
    };
    resize();

    const frame = (ms: number) => {
      const vx = tx - mx;
      const vy = ty - my;
      mx += vx * 0.14;
      my += vy * 0.14;
      const inst = Math.min(1, Math.hypot(vx, vy) * 14);
      speed += (inst - speed) * 0.1;
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uSpeed, calm ? 0 : speed);
      gl.uniform1f(uTime, calm ? 0 : ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width);
      ty = (e.clientY - r.top) / Math.max(1, r.height);
    };
    const onLeave = () => {
      tx = 0.5;
      ty = 0.5;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(frame);
    });
    seen.observe(cv);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      seen.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [text]);

  return (
    <canvas
      ref={ref}
      aria-label={text}
      className="block h-full w-full cursor-crosshair bg-[#0c0c0c]"
    />
  );
}
