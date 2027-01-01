'use client';

import { useEffect, useRef } from 'react';

export interface OceanSwellProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
float sea(vec2 p,float t){
  float h=sin(p.x*1.5+t*0.75)*0.24+sin(p.y*2.1-t*0.95+p.x*0.55)*0.16;
  h+=sin(p.x*4.4-p.y*3.2+t*1.35)*0.07;
  h+=cos(p.x*8.8+p.y*6.6-t*1.8)*0.03;
  h+=sin(p.x*16.0-p.y*12.5+t*2.4)*0.012;
  return h;
}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 p=(uv-0.5)*asp;
  vec2 mp=(uPointer-0.5)*asp;

  // Endless full-bleed ocean surface — no hard horizon cutoff
  float depth=1.0/(0.38+(1.0-uv.y)*0.9);
  vec2 wp=vec2(p.x*depth*2.4,depth*3.2+uTime*0.72);
  float e=0.035;
  float h=sea(wp,uTime);
  float hx=sea(wp+vec2(e,0.0),uTime);
  float hy=sea(wp+vec2(0.0,e),uTime);
  vec3 n=normalize(vec3((h-hx)/e*0.28,(h-hy)/e*0.28,1.0));

  vec3 viewDir=normalize(vec3(-p.x*0.25,0.28,1.0));
  vec3 lightDir=normalize(vec3((mp.x)*1.4,0.42+mp.y*0.28,0.8));
  vec3 halfVec=normalize(lightDir+viewDir);

  float diff=max(dot(n,lightDir),0.0);
  float spec=pow(max(dot(n,halfVec),0.0),48.0);
  float fres=pow(1.0-max(dot(n,viewDir),0.0),3.2);
  float foam=smoothstep(0.32,0.48,h);

  vec3 deep=vec3(0.01,0.055,0.12);
  vec3 swell=vec3(0.04,0.22,0.34);
  vec3 mist=vec3(0.09,0.17,0.28);

  vec3 col=mix(deep,swell,clamp(h*1.65+0.42+diff*0.2,0.0,1.0));
  col+=vec3(0.84,0.93,1.0)*spec*(1.25+uPulse*0.55);
  col+=vec3(0.28,0.52,0.72)*fres*0.42;
  col+=vec3(0.76,0.89,0.97)*foam*0.28;

  // Soft endless atmospheric distance fade near the top
  float haze=smoothstep(0.45,1.0,uv.y)*0.55;
  col=mix(col,mist,haze);

  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function OceanSwell({ className = '' }: OceanSwellProps) {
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
      aria-label="Interactive moonlit ocean swell WebGL shader"
    />
  );
}
