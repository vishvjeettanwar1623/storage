'use client';

import { useEffect, useRef } from 'react';

export interface NeonTunnelProps {
  className?: string;
}

const VERT = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPulse;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float map(vec3 p){
  p.xy+=vec2(sin(p.z*0.22),cos(p.z*0.17))*0.45;
  p.xy*=rot(p.z*0.12);
  vec2 q=abs(p.xy);
  float box=max(q.x,q.y);
  return 1.35-box+0.08*sin(p.z*3.0);
}
void main(){
  vec2 asp=vec2(uRes.x/max(uRes.y,1.0),1.0);
  vec2 uv=(gl_FragCoord.xy/uRes*2.0-1.0)*asp;
  vec3 ro=vec3(0.0,0.0,uTime*(2.8+uPulse*1.8));
  vec3 rd=normalize(vec3(uv+(uPointer-0.5)*0.9,1.3));
  float t=0.0; float hit=0.0;
  for(int i=0;i<56;i++){
    vec3 p=ro+rd*t;
    float d=map(p);
    if(d<0.01){hit=1.0;break;}
    t+=d*0.75;
    if(t>26.0)break;
  }
  vec3 p=ro+rd*t;
  float rib=smoothstep(0.08,0.0,abs(fract(p.z*0.65)-0.5));
  float rails=smoothstep(0.06,0.0,abs(abs(p.x)-abs(p.y)));
  vec3 neon=mix(vec3(0.0,0.95,1.0),vec3(1.0,0.18,0.55),0.5+0.5*sin(p.z*0.35-uTime));
  float fog=exp(-t*0.11);
  vec3 col=mix(vec3(0.02,0.01,0.05),neon*(rib*1.6+rails*0.8+0.12),hit*fog);
  col+=vec3(0.25,0.08,0.35)*(1.0-fog)*0.5;
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

export function NeonTunnel({ className = '' }: NeonTunnelProps) {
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
      aria-label="Interactive infinite neon tunnel WebGL shader"
    />
  );
}
