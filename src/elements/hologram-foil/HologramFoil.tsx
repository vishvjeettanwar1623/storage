'use client';

import { useEffect, useRef } from 'react';

export interface HologramFoilProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
vec3 spectrum(float t){return 0.5+0.5*cos(6.2831*(t+vec3(0.0,0.33,0.67)));}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 tilt=(uPointer-0.5)*2.0;
  float diag=uv.x*0.85+uv.y*0.65;
  float band1=sin((diag+tilt.x*0.4+tilt.y*0.3+uTime*0.06)*18.0);
  float band2=sin((uv.x-uv.y+tilt.y*0.5-uTime*0.08)*26.0);
  float grating=sin((uv.x*220.0+uv.y*120.0))*0.06;
  float phase=diag*1.6+tilt.x*0.75+tilt.y*0.55+band1*0.09+band2*0.06+grating;
  vec3 foil=spectrum(phase);
  vec2 sp=uv-uPointer;
  float sheen=exp(-dot(sp,sp)*5.5)*(0.8+uPulse*0.5);
  float micro=pow(max(sin(uv.x*90.0+uTime)*sin(uv.y*90.0-uTime*0.7),0.0),16.0);
  vec3 base=vec3(0.11,0.12,0.16);
  vec3 col=mix(base,foil,0.48+0.42*sheen)+vec3(1.0)*sheen*0.45+foil*micro*0.9;
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function HologramFoil({ className = '' }: HologramFoilProps) {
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
    const uPulse = gl.getUniformLocation(prog, 'uPulse');

    let w = 1, h = 1, px = 0.5, py = 0.5, tx = 0.5, ty = 0.5, pulse = 0, elapsed = 0;
    let last = performance.now(), raf = 0, visible = true;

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
      gl.uniform1f(uPulse, pulse);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) elapsed += dt;
      px += (tx - px) * Math.min(1, dt * 7);
      py += (ty - py) * Math.min(1, dt * 7);
      pulse = Math.max(0, pulse - dt * 2.2);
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
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(r.width, 1);
      ty = 1 - (e.clientY - r.top) / Math.max(r.height, 1);
      if (reduce) draw();
    };
    const onDown = () => {
      pulse = 1;
      wake();
    };

    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) wake();
    });
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full touch-none ${className}`.trim()}
      aria-label="Interactive iridescent hologram foil WebGL shader"
    />
  );
}
