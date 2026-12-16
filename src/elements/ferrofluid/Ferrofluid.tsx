'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export interface FerrofluidProps {
  children?: ReactNode;
}

const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
uniform vec2 uRes; uniform vec3 uDir; uniform float uTime, uPull, uSplit;

float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float spikes(vec3 d){
  vec3 t = normalize(cross(uDir, vec3(0,1,0))), b = cross(t, uDir);
  vec2 u = vec2(dot(d,t), dot(d,b)) / (1.+max(dot(d,uDir),-.5)) * 9.;
  vec2 s = vec2(1.,1.732), a = mod(u,s)-s*.5, c = mod(u-s*.5,s)-s*.5;
  vec2 g = dot(a,a)<dot(c,c) ? a : c;
  float tip = pow(max(1.-length(g)*1.75, 0.), 2.2);
  return tip * smoothstep(.1,.95,dot(d,uDir));
}
float map(vec3 p){
  float len = length(p);
  float d = len - (.82 - .3*uSplit) - spikes(p/max(len,.001))*.48*uPull;
  d += sin(p.x*5.+uTime*1.7)*sin(p.y*4.-uTime*1.3)*sin(p.z*5.+uTime)*.02;
  for(int i=0;i<6;i++){
    float f=float(i), a=f*1.047+uTime*.25;
    vec3 c = vec3(cos(a), sin(a)*.8, sin(a*2.+f)*.35) * (.25+1.35*uSplit);
    d = smin(d, length(p-c) - (.16+.05*sin(f*2.3)), .28);
  }
  return d;
}
vec3 studio(vec3 r){
  vec3 c = mix(vec3(.015), vec3(.3,.29,.28), smoothstep(-.3,1.,r.y));
  c += vec3(1.,.97,.93)*smoothstep(.16,.02,abs(r.x+.62))*smoothstep(-.3,.2,r.y)*1.2;
  c += vec3(.75,.82,.9)*smoothstep(.07,.01,abs(r.x-.72))*.8;
  c += vec3(1.)*smoothstep(.9,.97,dot(r,normalize(vec3(.25,.85,.45))));
  return c + vec3(.55,.12,.08)*smoothstep(.2,-.9,r.y)*.6;
}
void main(){
  vec2 uv = (gl_FragCoord.xy*2.-uRes)/min(uRes.x,uRes.y);
  vec3 ro = vec3(0,0,4.6), rd = normalize(vec3(uv,-2.6));
  vec3 bg = mix(vec3(.91,.89,.85), vec3(.66,.63,.59), clamp(length(uv*.6),0.,1.));
  bg *= 1. - .3*exp(-6.*length((uv-vec2(0,-.82))*vec2(.9,3.5)));
  float t = 2.4; vec3 col = bg;
  for(int i=0;i<90;i++){
    vec3 p = ro+rd*t;
    float d = map(p);
    if(d<.002){
      vec2 e = vec2(.004,0);
      vec3 n = normalize(vec3(map(p+e.xyy)-map(p-e.xyy), map(p+e.yxy)-map(p-e.yxy), map(p+e.yyx)-map(p-e.yyx)));
      float fres = .09 + .91*pow(1.-max(dot(n,-rd),0.),4.);
      col = vec3(.006) + studio(reflect(rd,n))*(fres+.14);
      break;
    }
    t += d*.55;
    if(t>7.) break;
  }
  gl_FragColor = vec4(col,1.);
}`;

export default function Ferrofluid({ children }: FerrofluidProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext('webgl');
    if (!cv || !gl) return undefined;

    const prog = gl.createProgram();
    if (!prog) return undefined;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const s = gl.createShader(type);
      if (!s) continue;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U('uRes');
    const uDir = U('uDir');
    const uTime = U('uTime');
    const uPull = U('uPull');
    const uSplit = U('uSplit');

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let mx = 0.4;
    let my = 0.3;
    let x = 0.4;
    let y = 0.3;
    let near = 0;
    let pull = 0.3;
    let split = 0;
    let v = 0;

    const frame = (ms: number) => {
      x += (mx - x) * 0.09;
      y += (my - y) * 0.09;
      pull += (0.35 + 0.65 * near - pull) * 0.06;
      v = (v - split * 0.012) * 0.95;
      split = Math.max(0, split + v);
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.85;
      const W = Math.round(cv.clientWidth * scale);
      const H = Math.round(cv.clientHeight * scale);
      if (cv.width !== W || cv.height !== H) {
        cv.width = W;
        cv.height = H;
        gl.viewport(0, 0, W, H);
      }
      const len = Math.hypot(x, y, 0.7);
      gl.uniform2f(uRes, W, H);
      gl.uniform3f(uDir, x / len, y / len, 0.7 / len);
      gl.uniform1f(uTime, calm ? 0 : (ms / 1000) % 600);
      gl.uniform1f(uPull, pull);
      gl.uniform1f(uSplit, split);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const m = Math.min(r.width, r.height);
      mx = (2 * (e.clientX - r.left) - r.width) / m;
      my = (r.height - 2 * (e.clientY - r.top)) / m;
      near = 1;
    };
    const onLeave = () => {
      near = 0;
    };
    const onClick = () => {
      if (!calm) v += 0.085;
    };

    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);
    cv.addEventListener('click', onClick);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(frame);
    });
    seen.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
      cv.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#dcd8d0',
        color: '#171412',
        textAlign: 'center',
      }}
    >
      <canvas
        ref={ref}
        aria-hidden="true"
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          touchAction: 'pan-y',
          cursor: 'pointer',
        }}
      />
      {children}
    </section>
  );
}
