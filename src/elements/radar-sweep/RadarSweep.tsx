'use client';

import { useEffect, useRef } from 'react';

export interface RadarSweepProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
float hash(float n){return fract(sin(n)*43758.5453);}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 p=(gl_FragCoord.xy/uRes*2.0-1.0)*asp;
  float r=length(p);
  float scope=smoothstep(0.86,0.84,r);
  float a=atan(p.y,p.x);
  float sweep=mod(-uTime*1.35,6.2831)-3.1415;
  float da=mod(sweep-a+6.2831,6.2831);
  float trail=exp(-da*1.7)*scope;
  float beam=smoothstep(0.05,0.0,da)*scope;
  float rings=smoothstep(0.012,0.0,abs(fract(r*4.6)-0.5))*step(r,0.85);
  float axes=max(smoothstep(0.008,0.0,abs(p.x)),smoothstep(0.008,0.0,abs(p.y)))*step(r,0.85);
  float blips=0.0;
  for(int i=0;i<7;i++){
    float fi=float(i);
    float ba=hash(fi*12.3)*6.2831-3.1415;
    float br=0.18+hash(fi*7.7)*0.58;
    vec2 bp=vec2(cos(ba),sin(ba))*br;
    float ping=exp(-mod(sweep-ba+6.2831,6.2831)*1.4);
    blips+=smoothstep(0.042,0.008,length(p-bp))*ping;
  }
  vec2 mp=(uPointer-0.5)*2.0*asp;
  float mBlip=exp(-length(p-mp)*14.0)*(0.8+uPulse*1.2)*step(length(mp),0.85);
  vec3 green=vec3(0.08,0.95,0.42);
  vec3 col=vec3(0.01,0.03,0.02);
  col+=green*(trail*0.42+beam*0.95+rings*0.22+axes*0.16+blips*1.35+mBlip*1.1);
  col+=vec3(0.18,0.95,0.45)*smoothstep(0.018,0.0,abs(r-0.85))*0.6;
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function RadarSweep({ className = '' }: RadarSweepProps) {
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
      aria-label="Interactive phosphor radar sweep WebGL shader"
    />
  );
}
