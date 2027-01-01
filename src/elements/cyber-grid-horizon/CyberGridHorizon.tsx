'use client';

import { useEffect, useRef } from 'react';

export interface CyberGridHorizonProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
float ridge(float x){return sin(x*2.1)*0.08+sin(x*5.3+1.2)*0.035+sin(x*11.0)*0.012;}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 uv=(gl_FragCoord.xy/uRes*2.0-1.0)*asp;
  float horizon=-0.06+(uPointer.y-0.5)*0.22;
  vec3 col=mix(vec3(0.05,0.01,0.12),vec3(0.26,0.03,0.24),smoothstep(1.0,horizon,uv.y));
  vec2 sunP=vec2(uv.x-(uPointer.x-0.5)*0.4,uv.y-horizon-0.38);
  float sunD=length(sunP);
  float sunMask=smoothstep(0.38,0.365,sunD);
  float stripes=smoothstep(-0.08,0.08,sin(sunP.y*48.0+uTime*1.8)+0.25-sunP.y*1.4);
  vec3 sunCol=mix(vec3(1.0,0.18,0.45),vec3(1.0,0.86,0.2),clamp(sunP.y*1.8+0.55,0.0,1.0));
  col=mix(col,sunCol,sunMask*(uv.y>horizon+0.32?1.0:stripes));
  col+=vec3(1.0,0.22,0.5)*exp(-sunD*3.2)*0.45;
  float mH=horizon+0.03+abs(ridge(uv.x*1.6+(uPointer.x-0.5)*0.8));
  if(uv.y<mH&&uv.y>horizon){col=vec3(0.04,0.01,0.09);col+=vec3(1.0,0.15,0.55)*smoothstep(0.015,0.0,abs(uv.y-mH));}
  if(uv.y<=horizon){
    float z=0.45/max(horizon-uv.y,0.008);
    float x=uv.x*z*0.9+(uPointer.x-0.5)*2.0;
    float zz=z+uTime*(3.5+uPulse*2.5);
    float gx=abs(fract(x)-0.5);
    float gz=abs(fract(zz)-0.5);
    float line=max(smoothstep(0.055,0.01,gx),smoothstep(0.055,0.01,gz));
    float fade=exp(-z*0.085);
    vec3 gridCol=mix(vec3(0.05,0.85,1.0),vec3(1.0,0.18,0.65),smoothstep(0.0,14.0,z));
    col=mix(vec3(0.02,0.01,0.06),gridCol,line*fade);
    col+=vec3(1.0,0.2,0.6)*exp(-abs(uv.y-horizon)*14.0)*0.7;
  }
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function CyberGridHorizon({ className = '' }: CyberGridHorizonProps) {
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
      aria-label="Interactive perspective neon horizon grid WebGL shader"
    />
  );
}
