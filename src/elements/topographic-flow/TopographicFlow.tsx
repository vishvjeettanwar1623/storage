'use client';

import { useEffect, useRef } from 'react';

const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
uniform vec2 uRes, uMouse;
uniform float uTime;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i = 0; i < 4; i++){
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}
void main(){
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y);
  float d = length(uv - uMouse);
  float lift = exp(-d * d * 2.2) * 0.55;
  float h = fbm(uv * 1.45 + vec2(uTime * 0.08, -uTime * 0.05)) + lift;
  float bands = h * 11.0;
  float line = abs(fract(bands - 0.5) - 0.5) / max(0.001, fwidth(bands));
  float contour = 1.0 - min(line, 1.0);
  float major = 1.0 - min(abs(fract(h * 2.75 - 0.5) - 0.5) / max(0.001, fwidth(h * 2.75)), 1.0);
  vec3 bg = vec3(0.055, 0.055, 0.06);
  vec3 baseLine = vec3(0.45, 0.44, 0.41);
  vec3 hotLine = vec3(1.0, 0.30, 0.10);
  vec3 col = mix(bg, baseLine, contour * 0.65);
  col = mix(col, vec3(0.95, 0.92, 0.86), major * 0.8);
  col = mix(col, hotLine, contour * smoothstep(0.65, 0.12, d) * 0.95);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function TopographicFlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext('webgl');
    if (!cv || !gl) return undefined;
    gl.getExtension('OES_standard_derivatives');

    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, '#extension GL_OES_standard_derivatives : enable\n' + FS],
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

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(cv.clientWidth * dpr));
      cv.height = Math.max(1, Math.round(cv.clientHeight * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    resize();

    const frame = (ms: number) => {
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uTime, calm ? 0 : ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const m = Math.min(r.width, r.height);
      tx = (2 * (e.clientX - r.left) - r.width) / m;
      ty = (r.height - 2 * (e.clientY - r.top)) / m;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(frame);
    });
    seen.observe(cv);
    cv.addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      seen.disconnect();
      cv.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full cursor-crosshair" />;
}
