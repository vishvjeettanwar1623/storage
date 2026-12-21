'use client';

import { useEffect, useRef, useState } from 'react';

export interface InkInWaterProps {
  name?: string;
}

const VS = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`;
const HEAD = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 o;
uniform vec2 px;
uniform sampler2D a, b;
#define N(t) texture(t, uv + vec2(0.0, px.y))
#define S(t) texture(t, uv - vec2(0.0, px.y))
#define E(t) texture(t, uv + vec2(px.x, 0.0))
#define W(t) texture(t, uv - vec2(px.x, 0.0))
`;
const SHADERS = {
  advect: `uniform float dt, keep;
    void main() { o = texture(b, uv - dt * texture(a, uv).xy * px) * keep; }`,
  splat: `uniform vec2 at; uniform vec3 value; uniform float radius, aspect;
    void main() { vec2 d = (uv - at) * vec2(aspect, 1.0);
      o = texture(a, uv) + vec4(value * exp(-dot(d, d) / radius), 0.0); }`,
  curl: `void main() { o = vec4(0.5 * (E(a).y - W(a).y - N(a).x + S(a).x)); }`,
  swirl: `uniform float dt;
    void main() {
      vec2 f = 0.5 * vec2(abs(N(b).x) - abs(S(b).x), abs(E(b).x) - abs(W(b).x));
      f /= length(f) + 0.0001;
      f *= 24.0 * texture(b, uv).x * vec2(1.0, -1.0);
      o = vec4(clamp(texture(a, uv).xy + f * dt, -900.0, 900.0), 0.0, 1.0); }`,
  diverge: `void main() { o = vec4(0.5 * (E(a).x - W(a).x + N(a).y - S(a).y)); }`,
  pressure: `void main() { o = vec4((E(a).x + W(a).x + N(a).x + S(a).x - texture(b, uv).x) * 0.25); }`,
  project: `void main() {
    o = vec4(texture(b, uv).xy - 0.5 * vec2(E(a).x - W(a).x, N(a).x - S(a).x), 0.0, 1.0); }`,
  settle: `uniform float rate;
    void main() { o = mix(texture(a, uv), texture(b, uv), rate); }`,
  show: `uniform float time;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
    void main() {
      vec2 g = gl_FragCoord.xy;
      vec2 wobble = vec2(noise(g * 0.06 + time * 0.3), noise(g * 0.06 - time * 0.3)) - 0.5;
      vec2 p = uv + wobble * 0.006;
      vec2 ink = max(texture(a, p).xy, 0.0);
      vec2 rim = abs(E(a).xy - W(a).xy) + abs(N(a).xy - S(a).xy);
      ink += rim * 0.35;
      ink *= 0.85 + 0.3 * noise(g * 0.18);
      vec3 paper = vec3(0.91, 0.875, 0.8) + (noise(g * 0.7) - 0.5) * 0.06;
      vec3 color = paper * exp(-ink.x * vec3(2.7, 2.75, 2.8) - ink.y * vec3(0.45, 2.1, 2.2));
      color *= 1.0 - 0.45 * pow(length(uv - 0.5), 2.0);
      o = vec4(color, 1.0); }`,
};

interface FboTarget {
  tex: WebGLTexture;
  fbo: WebGLFramebuffer;
  w: number;
  h: number;
}

export default function InkInWater({ name = 'ELEMENTS' }: InkInWaterProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl2');
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) {
      setFailed(true);
      return undefined;
    }

    const programs: Record<string, WebGLProgram> = {};
    for (const [key, body] of Object.entries(SHADERS)) {
      const program = gl.createProgram();
      if (!program) {
        setFailed(true);
        return undefined;
      }
      for (const [type, src] of [
        [gl.VERTEX_SHADER, VS],
        [gl.FRAGMENT_SHADER, HEAD + body],
      ] as const) {
        const s = gl.createShader(type);
        if (!s) continue;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(program, s);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        setFailed(true);
        return undefined;
      }
      programs[key] = program;
    }

    const made: FboTarget[] = [];
    const texture = (w: number, h: number): FboTarget => {
      const tex = gl.createTexture()!;
      const fbo = gl.createFramebuffer()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      for (const [k, v] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ] as const) {
        gl.texParameteri(gl.TEXTURE_2D, k, v);
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const t = { tex, fbo, w, h };
      made.push(t);
      return t;
    };
    const pair = (w: number, h: number) => ({
      now: texture(w, h),
      next: texture(w, h),
      swap() {
        const tmp = this.now;
        this.now = this.next;
        this.next = tmp;
      },
    });

    const rect = canvas.getBoundingClientRect();
    const aspect = Math.max(0.1, rect.width / Math.max(1, rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    const sw = Math.round(128 * Math.max(1, aspect));
    const sh = Math.round(128 * Math.max(1, 1 / aspect));
    const dw = sw * 6;
    const dh = sh * 6;
    const vel = pair(sw, sh);
    const pres = pair(sw, sh);
    const dye = pair(dw, dh);
    const div = texture(sw, sh);
    const curl = texture(sw, sh);

    const art = Object.assign(document.createElement('canvas'), { width: dw, height: dh });
    const c = art.getContext('2d')!;
    c.fillStyle = '#000';
    c.fillRect(0, 0, dw, dh);
    let size = dh * 0.3;
    c.font = `900 ${size}px Georgia, serif`;
    size *= Math.min(1, (dw * 0.86) / Math.max(1, c.measureText(name).width));
    c.font = `900 ${size}px Georgia, serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#f00';
    c.fillText(name, dw / 2, dh * 0.48);
    c.fillStyle = '#0d0';
    c.beginPath();
    c.arc(dw / 2, dh * 0.48 + size * 0.85, size * 0.13, 0, 7);
    c.fill();
    const target = texture(dw, dh);
    gl.bindTexture(gl.TEXTURE_2D, target.tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, gl.RGBA, gl.FLOAT, art);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

    const run = (
      key: string,
      out: FboTarget | null,
      a: FboTarget | null,
      b?: FboTarget | null,
      set: Record<string, number | number[]> = {}
    ) => {
      const p = programs[key];
      gl.useProgram(p);
      [a, b].forEach((t, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, t ? t.tex : null);
        gl.uniform1i(gl.getUniformLocation(p, i ? 'b' : 'a'), i);
      });
      for (const [k, v] of Object.entries({ px: [1 / sw, 1 / sh], ...set })) {
        const loc = gl.getUniformLocation(p, k);
        if (Array.isArray(v)) {
          if (v.length === 2) gl.uniform2f(loc, v[0], v[1]);
          else if (v.length === 3) gl.uniform3f(loc, v[0], v[1], v[2]);
        } else {
          gl.uniform1f(loc, v);
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.fbo : null);
      gl.viewport(0, 0, out ? out.w : canvas.width, out ? out.h : canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const splat = (
      field: ReturnType<typeof pair>,
      at: [number, number],
      value: [number, number, number],
      radius: number
    ) => {
      run('splat', field.next, field.now, null, { at, value, radius, aspect });
      field.swap();
    };

    const drop = (x: number, y: number, red: boolean) => {
      splat(dye, [x, y], red ? [0, 1.4, 0] : [1.3, 0, 0], 0.0022);
      for (let i = 0; i < 6; i++) {
        const t = (i / 6) * Math.PI * 2 + Math.random();
        splat(
          vel,
          [x + (Math.cos(t) * 0.025) / aspect, y + Math.sin(t) * 0.025],
          [Math.cos(t) * 130, Math.sin(t) * 130, 0],
          0.0008
        );
      }
    };

    let last: [number, number] | null = null;
    let touched = -10;
    let frame = 0;
    let clock = 0;
    let before = performance.now();
    let count = 0;

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      if (last) {
        const red = Math.floor(clock / 2) % 2 === 1;
        splat(vel, [x, y], [(x - last[0]) * sw * 28, (y - last[1]) * sh * 28, 0], 0.001);
        splat(dye, [x, y], red ? [0, 0.3, 0] : [0.28, 0, 0], 0.0006);
      }
      last = [x, y];
      touched = clock;
    };
    const down = (e: PointerEvent) => {
      last = null;
      move(e);
      if (last) drop(last[0], last[1], Math.random() < 0.5);
    };
    const leave = () => {
      last = null;
    };

    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointerleave', leave);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (now: number) => {
      const dt = Math.min((now - before) / 1000, 1 / 30);
      before = now;
      clock += dt;
      if (count < 7 && clock > count * 0.22) {
        drop(0.14 + count * 0.12, 0.5 + (count % 2 ? 0.14 : -0.12), count % 3 === 1);
        count++;
      }
      run('curl', curl, vel.now);
      run('swirl', vel.next, vel.now, curl, { dt });
      vel.swap();
      run('diverge', div, vel.now);
      for (let i = 0; i < 20; i++) {
        run('pressure', pres.next, pres.now, div);
        pres.swap();
      }
      run('project', vel.next, pres.now, vel.now);
      vel.swap();
      run('advect', vel.next, vel.now, vel.now, { dt, keep: 0.985 });
      vel.swap();
      run('advect', dye.next, vel.now, dye.now, { dt, keep: 0.997 });
      dye.swap();
      const calm = Math.min(1, Math.max(0, Math.min(clock - 2.5, clock - touched - 1) / 3));
      run('settle', dye.next, dye.now, target, { rate: reduced ? 1 : calm * 0.035 });
      dye.swap();
      run('show', null, dye.now, null, { px: [1 / dw, 1 / dh], time: reduced ? 0 : clock });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointerleave', leave);
      made.forEach((t) => {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      });
      Object.values(programs).forEach((p) => gl.deleteProgram(p));
    };
  }, [name]);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#e8dfcc',
      }}
    >
      <h1
        style={
          failed
            ? { textAlign: 'center', paddingTop: '40vh', color: '#171412' }
            : { position: 'absolute', opacity: 0, pointerEvents: 'none' }
        }
      >
        {name}
      </h1>
      {!failed && (
        <canvas
          ref={ref}
          aria-hidden="true"
          style={{ display: 'block', width: '100%', height: '100%', touchAction: 'pan-y' }}
        />
      )}
    </section>
  );
}
