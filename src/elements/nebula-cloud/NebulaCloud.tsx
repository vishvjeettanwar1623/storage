'use client';

import { useEffect, useRef } from 'react';

export interface NebulaCloudProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.04+vec2(2.3,4.1);a*=0.5;}return v;}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 uv=(gl_FragCoord.xy/uRes-0.5)*asp;
  vec2 p=uv*2.6+(uPointer-0.5)*0.55;
  float t=uTime*0.08;
  float n1=fbm(p+vec2(t,-t*0.7));
  float n2=fbm(p*1.6+n1*1.8+vec2(-t*0.5,t));
  float n3=fbm(p*2.8-n2*1.4);
  vec3 col=vec3(0.015,0.012,0.04);
  col+=vec3(0.08,0.62,0.78)*pow(n1,2.2)*0.95;
  col+=vec3(0.92,0.18,0.58)*pow(n2,2.4)*1.05;
  col+=vec3(0.98,0.78,0.38)*pow(n3,4.0)*0.7;
  vec2 sg=floor((uv+(uPointer-0.5)*0.12)*42.0);
  vec2 sf=fract((uv+(uPointer-0.5)*0.12)*42.0)-0.5;
  float st=step(0.95,hash(sg))*smoothstep(0.18,0.02,length(sf));
  float tw=0.6+0.4*sin(uTime*3.0+hash(sg)*40.0);
  col+=vec3(0.95,0.97,1.0)*st*tw*(1.0+uPulse*0.5);
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function NebulaCloud({ className = '' }: NebulaCloudProps) {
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
      aria-label="Interactive deep space nebula cloud WebGL shader"
    />
  );
}
