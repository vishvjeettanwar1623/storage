'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface LenticularPrintProps {
  images: string[];
  lenses?: number;
  maxTilt?: number;
  flipAngle?: number;
  sheen?: number;
  ghosting?: number;
  aberration?: number;
  radius?: number;
  shadow?: number;
  idleSway?: boolean;
  intro?: boolean;
  theme?: 'dark' | 'light';
  className?: string;
}

const MAX_FRAMES = 4;
const STEP = 1 / 120;
const DEG = Math.PI / 180;

const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const CARD_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vW;
varying vec3 vN;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const FRONT_FRAG = /* glsl */ `
uniform sampler2D uFrame0;
uniform sampler2D uFrame1;
uniform sampler2D uFrame2;
uniform sampler2D uFrame3;
uniform vec2 uScale0;
uniform vec2 uScale1;
uniform vec2 uScale2;
uniform vec2 uScale3;
uniform float uCount;
uniform float uLenses;
uniform float uSpan;
uniform float uGhost;
uniform float uAberr;
uniform float uSheen;
uniform float uCardAngle;
uniform mat3 uCardRot;
uniform vec2 uSize;
uniform float uRadius;
uniform float uDay;
uniform float uReady;
varying vec2 vUv;
varying vec3 vW;

vec3 frameAt(float i, vec2 uv) {
  float k = mod(i, uCount);
  if (k < 0.5) return texture2D(uFrame0, (uv - 0.5) * uScale0 + 0.5).rgb;
  if (k < 1.5) return texture2D(uFrame1, (uv - 0.5) * uScale1 + 0.5).rgb;
  if (k < 2.5) return texture2D(uFrame2, (uv - 0.5) * uScale2 + 0.5).rgb;
  return texture2D(uFrame3, (uv - 0.5) * uScale3 + 0.5).rgb;
}

vec3 viewAt(float p, vec2 uv) {
  float k = floor(p + 0.5);
  float d = p - k;
  float w = smoothstep(0.3, 0.5, abs(d)) * 0.5;
  vec3 col = mix(frameAt(k, uv), frameAt(k + sign(d), uv), w);
  if (uGhost > 0.0) col = mix(col, frameAt(k + (d >= 0.0 ? 1.0 : -1.0), uv), uGhost * (1.0 - w * 2.0));
  return col;
}

void main() {
  vec2 pp = (vUv - 0.5) * uSize;
  vec2 q = abs(pp) - (uSize * 0.5 - uRadius);
  float sdf = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float mask = clamp(0.5 - sdf / max(fwidth(sdf), 1e-4), 0.0, 1.0);
  if (mask <= 0.0) discard;

  float x = vUv.x * uLenses;
  float fw = fwidth(x);
  float s = fract(x) - 0.5;
  float detail = 1.0 - smoothstep(0.22, 0.55, fw);
  float lensCenter = (floor(x) + 0.5) / uLenses;

  vec3 V = normalize(cameraPosition - vW);
  vec3 Vl = transpose(uCardRot) * V;
  float local = atan(Vl.x, Vl.z);
  float theta = uCardAngle + (local - uCardAngle) * 0.22;
  float p = -theta / uSpan + s * 0.3 * detail;
  vec2 uv = vec2(mix(vUv.x, lensCenter, 0.16 * detail), vUv.y);
  float disp = uAberr * 0.07 * (0.5 + abs(s));
  vec3 col;
  col.r = viewAt(p - disp, uv).r;
  col.g = viewAt(p, uv).g;
  col.b = viewAt(p + disp, uv).b;

  vec3 nl = normalize(vec3(s * 1.6 * detail, 0.0, 1.0));
  vec3 N = normalize(uCardRot * nl);
  vec3 Nc = normalize(uCardRot * vec3(0.0, 0.0, 1.0));
  vec3 K = normalize(vec3(-0.5, 0.65, 0.6));
  float diff = 0.94 + 0.06 * dot(Nc, K);
  float groove = 1.0 - 0.07 * smoothstep(0.34, 0.5, abs(s)) * detail;
  col *= diff * groove;
  col = col * 0.975 + 0.008;

  mat3 toLocal = transpose(uCardRot);
  vec3 Rl = toLocal * reflect(-V, N);
  vec3 La = toLocal * normalize(vec3(-0.3, 0.42, 0.86));
  vec3 Lb = toLocal * normalize(vec3(0.55, 0.25, 0.8));
  float dxa = Rl.x - La.x;
  float dya = Rl.y - La.y;
  vec3 Rc = toLocal * reflect(-V, Nc);
  float bx = Rc.x - La.x;
  float by = Rc.y - La.y;
  float band = exp(-bx * bx / 0.012 - by * by / 0.35);
  float glint = exp(-dxa * dxa / 0.0016 - dya * dya / 0.5) * band + band * 0.12;
  float dxb = Rl.x - Lb.x;
  float dyb = Rl.y - Lb.y;
  float soft = exp(-dxb * dxb / 0.01 - dyb * dyb / 0.6) * 0.06;
  float ndv = max(dot(Nc, V), 0.0);
  float fres = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  float ridgeLight = mix(0.35, 1.0, detail);
  col += vec3(glint * 2.6 + soft) * ridgeLight * uSheen;
  col += mix(vec3(0.04), vec3(0.12), uDay) * fres * uSheen;

  gl_FragColor = vec4(col * mask * uReady, mask * uReady);
}
`;

const EDGE_FRAG = /* glsl */ `
uniform float uDay;
uniform float uReady;
varying vec3 vW;
varying vec3 vN;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 K = normalize(vec3(-0.5, 0.65, 0.6));
  float diff = 0.5 + 0.5 * max(dot(N, K), 0.0);
  vec3 base = mix(vec3(0.62, 0.63, 0.66), vec3(0.86, 0.87, 0.9), uDay);
  float spec = pow(max(dot(N, normalize(K + V)), 0.0), 50.0) * 1.2;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.25;
  gl_FragColor = vec4((base * diff + spec + fres) * uReady, uReady);
}
`;

const SHADOW_FRAG = /* glsl */ `
uniform vec2 uSize;
uniform vec2 uOffset;
uniform float uRadius;
uniform float uBlur;
uniform float uStrength;
uniform float uReady;
varying vec2 vUv;
varying vec3 vW;
void main() {
  vec2 p = vW.xy - uOffset;
  vec2 q = abs(p) - (uSize * 0.5 - uRadius);
  float sdf = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float a = 1.0 - smoothstep(-uBlur, uBlur * 1.6, sdf);
  float contact = 1.0 - smoothstep(-uBlur * 0.25, uBlur * 0.45, sdf);
  float alpha = (a * a * 0.75 + contact * 0.35) * uStrength * uReady;
  gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
}
`;

const DOWN_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uFirst;
varying vec2 vUv;
vec3 s(vec2 o) { return texture2D(tSrc, vUv + uTexel * o).rgb; }
void main() {
  vec3 a = s(vec2(-2.0, 2.0)), b = s(vec2(0.0, 2.0)), c = s(vec2(2.0, 2.0));
  vec3 d = s(vec2(-2.0, 0.0)), e = s(vec2(0.0)), f = s(vec2(2.0, 0.0));
  vec3 g = s(vec2(-2.0, -2.0)), h = s(vec2(0.0, -2.0)), i = s(vec2(2.0, -2.0));
  vec3 j = s(vec2(-1.0, 1.0)), k = s(vec2(1.0, 1.0)), l = s(vec2(-1.0, -1.0)), m = s(vec2(1.0, -1.0));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  if (uFirst > 0.5) {
    float br = max(col.r, max(col.g, col.b));
    float soft = clamp(br - 0.6, 0.0, 0.8);
    soft = soft * soft / 3.2;
    col *= max(soft, br - 1.0) / max(br, 1e-4);
    col = min(col, vec3(30.0));
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

const UP_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 s(vec2 o) { return texture2D(tSrc, vUv + uTexel * o).rgb; }
void main() {
  vec3 col = s(vec2(0.0)) * 4.0;
  col += (s(vec2(-1.0, 0.0)) + s(vec2(1.0, 0.0)) + s(vec2(0.0, -1.0)) + s(vec2(0.0, 1.0))) * 2.0;
  col += s(vec2(-1.0, -1.0)) + s(vec2(1.0, -1.0)) + s(vec2(-1.0, 1.0)) + s(vec2(1.0, 1.0));
  gl_FragColor = vec4(col / 16.0, 1.0);
}
`;

const COMPOSITE_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
varying vec2 vUv;
vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
void main() {
  vec4 sc = texture2D(tScene, vUv);
  vec3 col = sc.rgb + texture2D(tBloom, vUv).rgb * uBloom;
  float m = max(col.r, max(col.g, col.b));
  float knee = 0.8;
  float mapped = m <= knee ? m : knee + (m - knee) / (1.0 + (m - knee) / (1.0 - knee));
  col *= mapped / max(m, 1e-5);
  col = mix(col, vec3(mapped), smoothstep(1.2, 5.0, m) * 0.6);
  vec3 disp = toSrgb(col);
  float a = clamp(max(sc.a, max(disp.r, max(disp.g, disp.b))), 0.0, 1.0);
  gl_FragColor = vec4(min(disp, vec3(a)), a);
}
`;

const roundedShape = (w: number, h: number, r: number) => {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
};

const LenticularPrint = ({
  images,
  lenses = 120,
  maxTilt = 24,
  flipAngle = 20,
  sheen = 0.8,
  ghosting = 0.05,
  aberration = 0.5,
  radius = 18,
  shadow = 0.6,
  idleSway = true,
  intro = true,
  theme = 'dark',
  className = ''
}: LenticularPrintProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const live = useRef({ lenses, maxTilt, flipAngle, sheen, ghosting, aberration, radius, shadow, idleSway, theme });
  live.current = { lenses, maxTilt, flipAngle, sheen, ghosting, aberration, radius, shadow, idleSway, theme };
  const imageKey = (images || []).slice(0, MAX_FRAMES).join('|');

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const sources = imageKey ? imageKey.split('|') : [];
    if (!sources.length) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return undefined;
    }
    renderer.autoClear = false;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.className = 'absolute inset-0 block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing';
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 20000);
    const card = new THREE.Group();
    scene.add(card);

    const placeholder = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    placeholder.needsUpdate = true;
    const textures: (THREE.Texture | null)[] = sources.map(() => null);
    const ratios: number[] = sources.map(() => 1.5);
    let aspect = 1.5;
    let loaded = 0;

    const frontUniforms = {
      uFrame0: { value: placeholder as THREE.Texture },
      uFrame1: { value: placeholder as THREE.Texture },
      uFrame2: { value: placeholder as THREE.Texture },
      uFrame3: { value: placeholder as THREE.Texture },
      uScale0: { value: new THREE.Vector2(1, 1) },
      uScale1: { value: new THREE.Vector2(1, 1) },
      uScale2: { value: new THREE.Vector2(1, 1) },
      uScale3: { value: new THREE.Vector2(1, 1) },
      uCount: { value: sources.length },
      uLenses: { value: lenses },
      uSpan: { value: flipAngle * DEG },
      uGhost: { value: ghosting },
      uAberr: { value: aberration },
      uSheen: { value: sheen },
      uCardAngle: { value: 0 },
      uCardRot: { value: new THREE.Matrix3() },
      uSize: { value: new THREE.Vector2(1, 1) },
      uRadius: { value: radius },
      uDay: { value: 0 },
      uReady: { value: 0 }
    };
    const frontMaterial = new THREE.ShaderMaterial({
      vertexShader: CARD_VERT,
      fragmentShader: FRONT_FRAG,
      uniforms: frontUniforms,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor
    });
    const edgeMaterial = new THREE.ShaderMaterial({
      vertexShader: CARD_VERT,
      fragmentShader: EDGE_FRAG,
      uniforms: { uDay: frontUniforms.uDay, uReady: frontUniforms.uReady }
    });
    const shadowUniforms = {
      uSize: { value: new THREE.Vector2(1, 1) },
      uOffset: { value: new THREE.Vector2() },
      uRadius: { value: radius },
      uBlur: { value: 30 },
      uStrength: { value: 0.5 },
      uReady: frontUniforms.uReady
    };
    const shadowMaterial = new THREE.ShaderMaterial({
      vertexShader: CARD_VERT,
      fragmentShader: SHADOW_FRAG,
      uniforms: shadowUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor
    });

    const front = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), frontMaterial);
    const edge = new THREE.Mesh(new THREE.BufferGeometry(), edgeMaterial);
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMaterial);
    front.renderOrder = 2;
    shadowPlane.renderOrder = -1;
    card.add(edge);
    card.add(front);
    scene.add(shadowPlane);

    const quadGeometry = new THREE.BufferGeometry();
    quadGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );
    const quadScene = new THREE.Scene();
    const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.Mesh(quadGeometry);
    quad.frustumCulled = false;
    quadScene.add(quad);
    const downMaterial = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: DOWN_FRAG,
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 } },
      depthTest: false,
      depthWrite: false
    });
    const upMaterial = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: UP_FRAG,
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: THREE.AdditiveBlending
    });
    const compositeMaterial = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: COMPOSITE_FRAG,
      uniforms: { tScene: { value: null }, tBloom: { value: null }, uBloom: { value: 0.7 } },
      depthTest: false,
      depthWrite: false
    });
    const sceneTarget = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    const mips = Array.from(
      { length: 6 },
      () =>
        new THREE.WebGLRenderTarget(1, 1, {
          type: THREE.HalfFloatType,
          depthBuffer: false,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter
        })
    );

    let width = 1;
    let height = 1;
    let dist = 1;
    let cardW = 1;
    let cardH = 1;
    let builtRadius = -1;
    let visible = true;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let clock = 0;
    let readyAt = -1;
    let dirty = true;
    const thickness = 4;

    const tilt = { x: 0, y: 0, vx: 0, vy: 0 };
    const target = { x: 0, y: 0 };
    const pointer = { inside: false, nx: 0, ny: 0 };
    const drag = { active: false, moved: false, id: -1, sx: 0, sy: 0, bx: 0, by: 0, px: 0, py: 0, t: 0, vx: 0 };
    let bias = 0;
    let lastInteract = -10;

    if (intro && !reduce) {
      tilt.y = -42 * DEG;
      tilt.x = 14 * DEG;
    }

    const buildCard = () => {
      const r = Math.min(live.current.radius, cardW / 2, cardH / 2);
      const geometry = new THREE.ExtrudeGeometry(roundedShape(cardW, cardH, Math.max(0.01, r)), {
        depth: thickness,
        bevelEnabled: false,
        curveSegments: 10
      });
      geometry.translate(0, 0, -thickness / 2);
      edge.geometry.dispose();
      edge.geometry = geometry;
      front.scale.set(cardW, cardH, 1);
      front.position.z = thickness / 2 + 0.05;
      frontUniforms.uSize.value.set(cardW, cardH);
      frontUniforms.uRadius.value = r;
      shadowUniforms.uRadius.value = r;
      builtRadius = live.current.radius;
    };

    const fitTextures = () => {
      sources.forEach((_, i) => {
        const r = ratios[i];
        const scale = frontUniforms[`uScale${i}` as 'uScale0'].value;
        if (r > aspect) scale.set(aspect / r, 1);
        else scale.set(1, r / aspect);
      });
    };

    const layout = () => {
      const fitW = width * 0.84;
      const fitH = height * 0.8;
      if (fitW / fitH > aspect) {
        cardH = fitH;
        cardW = fitH * aspect;
      } else {
        cardW = fitW;
        cardH = fitW / aspect;
      }
      buildCard();
      fitTextures();
      shadowPlane.scale.set(width * 1.4, height * 1.4, 1);
      shadowPlane.position.z = -Math.max(40, cardW * 0.08);
    };

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    sources.forEach((src, i) => {
      loader.load(src, texture => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.generateMipmaps = true;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        const img = texture.image as { width: number; height: number };
        ratios[i] = img.width / img.height;
        textures[i] = texture;
        frontUniforms[`uFrame${i}` as 'uFrame0'].value = texture;
        loaded++;
        if (i === 0) {
          aspect = ratios[0];
          layout();
        }
        fitTextures();
        if (loaded === sources.length) readyAt = clock;
        dirty = true;
        start();
      });
    });

    const pass = (material: THREE.ShaderMaterial, rt: THREE.WebGLRenderTarget | null, clearFirst: boolean) => {
      quad.material = material;
      renderer.setRenderTarget(rt);
      if (clearFirst) renderer.clear();
      renderer.render(quadScene, quadCamera);
    };

    const center = new THREE.Vector3();
    const view = new THREE.Vector3();
    const rot3 = new THREE.Matrix3();

    const render = () => {
      const l = live.current;
      const day = l.theme === 'light';
      if (l.radius !== builtRadius) buildCard();
      frontUniforms.uLenses.value = Math.max(8, l.lenses);
      frontUniforms.uSpan.value = Math.max(3, l.flipAngle) * DEG;
      frontUniforms.uGhost.value = Math.max(0, l.ghosting);
      frontUniforms.uAberr.value = Math.max(0, l.aberration);
      frontUniforms.uSheen.value = Math.max(0, l.sheen);
      frontUniforms.uDay.value = day ? 1 : 0;
      compositeMaterial.uniforms.uBloom.value = day ? 0.35 : 0.7;

      card.rotation.set(tilt.x, tilt.y, 0, 'YXZ');
      card.updateMatrixWorld(true);
      rot3.setFromMatrix4(card.matrixWorld);
      frontUniforms.uCardRot.value.copy(rot3);
      card.getWorldPosition(center);
      view.copy(camera.position).sub(center).normalize().applyMatrix3(rot3.clone().transpose());
      frontUniforms.uCardAngle.value = Math.atan2(view.x, view.z);

      const lift = Math.abs(tilt.x) + Math.abs(tilt.y);
      shadowUniforms.uSize.value.set(cardW * Math.cos(tilt.y) * 0.97, cardH * Math.cos(tilt.x) * 0.95);
      shadowUniforms.uOffset.value.set(
        Math.sin(tilt.y) * cardW * 0.08 + cardW * 0.015,
        -cardH * 0.06 - Math.sin(tilt.x) * cardH * 0.06
      );
      shadowUniforms.uBlur.value = cardW * (0.05 + lift * 0.05);
      shadowUniforms.uStrength.value = Math.max(0, l.shadow) * (day ? 0.32 : 0.75);
      frontUniforms.uReady.value = readyAt < 0 ? 0 : reduce ? 1 : smooth(0, 0.5, clock - readyAt);

      renderer.setRenderTarget(sceneTarget);
      renderer.clear();
      renderer.render(scene, camera);
      let src: THREE.Texture = sceneTarget.texture;
      let sw = sceneTarget.width;
      let sh = sceneTarget.height;
      const used = mips.filter(m => m.width >= 4 && m.height >= 4);
      used.forEach((mip, i) => {
        downMaterial.uniforms.tSrc.value = src;
        downMaterial.uniforms.uTexel.value.set(1 / sw, 1 / sh);
        downMaterial.uniforms.uFirst.value = i === 0 ? 1 : 0;
        pass(downMaterial, mip, true);
        src = mip.texture;
        sw = mip.width;
        sh = mip.height;
      });
      for (let i = used.length - 1; i > 0; i--) {
        upMaterial.uniforms.tSrc.value = used[i].texture;
        upMaterial.uniforms.uTexel.value.set(1 / used[i].width, 1 / used[i].height);
        pass(upMaterial, used[i - 1], false);
      }
      compositeMaterial.uniforms.tScene.value = sceneTarget.texture;
      compositeMaterial.uniforms.tBloom.value = used[0]?.texture ?? null;
      pass(compositeMaterial, null, true);
    };

    const updateTarget = () => {
      const l = live.current;
      const max = Math.max(2, l.maxTilt) * DEG;
      if (drag.active) {
        target.y = Math.max(-max * 1.5, Math.min(max * 1.5, drag.by + (drag.px - drag.sx) * 0.006));
        target.x = Math.max(-max, Math.min(max, drag.bx - (drag.py - drag.sy) * 0.004));
        return;
      }
      const idle = l.idleSway && !reduce && !pointer.inside && clock - lastInteract > 1.2;
      if (pointer.inside) {
        target.y = pointer.nx * max + bias;
        target.x = -pointer.ny * max * 0.6;
      } else if (idle) {
        const t = clock - Math.max(0, lastInteract);
        const ramp = smooth(0, 2.5, t);
        target.y = (Math.sin(clock * 0.75) * max * 0.85 + bias) * ramp + bias * (1 - ramp);
        target.x = Math.sin(clock * 0.47 + 1.3) * max * 0.3 * ramp;
      } else {
        target.y = bias;
        target.x = 0;
      }
    };

    const physics = (dt: number) => {
      const k = drag.active ? 260 : 70;
      const c = drag.active ? 30 : 11;
      tilt.vx += ((target.x - tilt.x) * k - tilt.vx * c) * dt;
      tilt.vy += ((target.y - tilt.y) * k - tilt.vy * c) * dt;
      tilt.x += tilt.vx * dt;
      tilt.y += tilt.vy * dt;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (w === width && h === height) return;
      width = w;
      height = h;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      dist = h / 2 / Math.tan((camera.fov * Math.PI) / 360);
      camera.position.set(0, 0, dist);
      camera.near = dist * 0.1;
      camera.far = dist * 4;
      camera.updateProjectionMatrix();
      sceneTarget.setSize(Math.round(w * dpr), Math.round(h * dpr));
      let mw = Math.round(w * dpr);
      let mh = Math.round(h * dpr);
      mips.forEach(mip => {
        mw = Math.max(1, Math.floor(mw / 2));
        mh = Math.max(1, Math.floor(mh / 2));
        mip.setSize(mw, mh);
      });
      layout();
      dirty = true;
      start();
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      const frame = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (readyAt >= 0 || !intro) clock += frame;
      updateTarget();
      acc += frame;
      let steps = 0;
      while (acc >= STEP && steps < 10) {
        physics(STEP);
        acc -= STEP;
        steps++;
      }
      if (steps === 10) acc = 0;
      const moving =
        Math.abs(tilt.vx) + Math.abs(tilt.vy) > 0.002 ||
        Math.abs(target.x - tilt.x) + Math.abs(target.y - tilt.y) > 0.0005;
      const fading = readyAt >= 0 && clock - readyAt < 0.6;
      const swaying = live.current.idleSway && !reduce && !pointer.inside;
      if (moving || fading || swaying || drag.active || dirty) {
        render();
        dirty = false;
      }
      if (moving || fading || swaying || drag.active || readyAt < 0) raf = requestAnimationFrame(loop);
    };

    function start() {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    }

    const normalized = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      return {
        x: Math.max(-1, Math.min(1, x / (cardW * 0.6))),
        y: Math.max(-1, Math.min(1, y / (cardH * 0.6))),
        cx: event.clientX,
        cy: event.clientY
      };
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.inside = true;
      lastInteract = clock;
      start();
    };
    const onMove = (event: PointerEvent) => {
      const p = normalized(event);
      if (drag.id === event.pointerId) {
        drag.px = p.cx;
        drag.py = p.cy;
        if (Math.hypot(drag.px - drag.sx, drag.py - drag.sy) > 4) {
          drag.moved = true;
          drag.active = true;
        }
      }
      if (event.pointerType === 'mouse') {
        pointer.inside = true;
        pointer.nx = p.x;
        pointer.ny = p.y;
      }
      lastInteract = clock;
      start();
    };
    const onLeave = () => {
      pointer.inside = false;
      lastInteract = clock;
      start();
    };
    const onDown = (event: PointerEvent) => {
      drag.id = event.pointerId;
      drag.sx = drag.px = event.clientX;
      drag.sy = drag.py = event.clientY;
      drag.bx = tilt.x;
      drag.by = tilt.y;
      drag.moved = false;
      drag.active = false;
      canvas.setPointerCapture(event.pointerId);
      lastInteract = clock;
      start();
    };
    const onUp = (event: PointerEvent) => {
      if (drag.id !== event.pointerId) return;
      const wasDrag = drag.moved;
      drag.id = -1;
      drag.active = false;
      if (!wasDrag) {
        bias = bias ? 0 : -Math.max(3, live.current.flipAngle) * DEG;
        tilt.vy += bias ? -2.6 : 2.6;
      } else {
        tilt.vy *= 1.4;
      }
      lastInteract = clock;
      start();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        dirty = true;
        start();
      }
    });
    io.observe(host);
    canvas.addEventListener('pointerenter', onEnter);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    const onLost = (event: Event) => event.preventDefault();
    const onRestored = () => {
      dirty = true;
      start();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    resize();
    const wake = () => {
      dirty = true;
      start();
    };
    (host as HTMLDivElement & { __wake?: () => void }).__wake = wake;

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerenter', onEnter);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      delete (host as HTMLDivElement & { __wake?: () => void }).__wake;
      textures.forEach(texture => texture?.dispose());
      placeholder.dispose();
      front.geometry.dispose();
      edge.geometry.dispose();
      shadowPlane.geometry.dispose();
      quadGeometry.dispose();
      [frontMaterial, edgeMaterial, shadowMaterial, downMaterial, upMaterial, compositeMaterial].forEach(m =>
        m.dispose()
      );
      sceneTarget.dispose();
      mips.forEach(m => m.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, [imageKey, intro]);

  useEffect(() => {
    (hostRef.current as (HTMLDivElement & { __wake?: () => void }) | null)?.__wake?.();
  }, [lenses, maxTilt, flipAngle, sheen, ghosting, aberration, radius, shadow, idleSway, theme]);

  return <div ref={hostRef} className={`relative h-full w-full overflow-hidden ${className}`.trim()} />;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default LenticularPrint;
