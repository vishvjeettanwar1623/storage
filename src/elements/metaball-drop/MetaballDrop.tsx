'use client';

import { useEffect, useRef } from 'react';

export interface MetaballDropProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
float smin(float a,float b,float k){
  float h=clamp(0.5+0.5*(b-a)/k,0.0,1.0);
  return mix(b,a,h)-k*h*(1.0-h);
}
float map(vec3 p){
  vec3 c=(vec3((uPointer-0.5)*1.8,0.0));
  float d=length(p)-0.36;
  for(int i=0;i<5;i++){
    float fi=float(i);
    float a=uTime*(0.7+fi*0.18)+fi*1.2566;
    vec3 o=vec3(cos(a)*0.62,sin(a*1.3)*0.44,sin(a)*0.32);
    d=smin(d,length(p-o)-(0.17+0.03*sin(uTime+fi)),0.26);
  }
  d=smin(d,length(p-c)-(0.19+uPulse*0.07),0.28);
  return d;
}
vec3 calcNormal(vec3 p){
  float e=0.0025;
  return normalize(vec3(
    map(p+vec3(e,0,0))-map(p-vec3(e,0,0)),
    map(p+vec3(0,e,0))-map(p-vec3(0,e,0)),
    map(p+vec3(0,0,e))-map(p-vec3(0,0,e))
  ));
}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 uv=(gl_FragCoord.xy/uRes*2.0-1.0)*asp;
  vec3 ro=vec3(0.0,0.0,2.4);
  vec3 rd=normalize(vec3(uv,-1.5));
  float t=0.0; float hit=0.0;
  for(int i=0;i<56;i++){
    float d=map(ro+rd*t);
    if(d<0.0025){hit=1.0;break;}
    t+=d*0.8;
    if(t>5.5)break;
  }
  vec3 col=vec3(0.95,0.94,0.92);
  if(hit>0.5){
    vec3 p=ro+rd*t;
    vec3 n=calcNormal(p);
    vec3 l=normalize(vec3(0.6,0.9,0.8));
    float diff=max(dot(n,l),0.0);
    float spec=pow(max(dot(reflect(-l,n),-rd),0.0),52.0);
    float fres=pow(1.0-max(dot(n,-rd),0.0),2.8);
    col=vec3(0.11,0.12,0.14)+vec3(0.32,0.34,0.38)*diff+vec3(1.0)*spec*1.4+vec3(0.95,0.36,0.14)*fres*0.45;
  }
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function MetaballDrop({ className = '' }: MetaballDropProps) {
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
      px += (tx - px) * Math.min(1, dt * 8);
      py += (ty - py) * Math.min(1, dt * 8);
      pulse = Math.max(0, pulse - dt * 2.4);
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
      aria-label="Interactive liquid metaball cluster WebGL animation"
    />
  );
}
