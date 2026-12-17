'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type FoldoutSource = string | HTMLCanvasElement | HTMLImageElement;

export interface FoldoutProps {
  image: FoldoutSource;
  cover?: FoldoutSource;
  paperColor?: string;
  creases?: number;
  flex?: number;
  tilt?: number;
  shadow?: number;
  hoverLift?: number;
  defaultOpen?: boolean;
  intro?: boolean;
  label?: string;
  onChange?: (open: boolean) => void;
  className?: string;
}

const FLAP = 26;
const FOLD = 10;
const BASE = 6;
const COLUMNS = FLAP * 2 + FOLD * 2 + BASE + 1;
const THICKNESS = 0.0034;
const CREASE = 0.0096;
const REST = 0.11;
const WALL = -0.78;

const BLUR_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const BLUR_FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tMap;
uniform vec2 uStep;
void main() {
  float sum = texture2D(tMap, vUv).r * 0.1329;
  sum += (texture2D(tMap, vUv + uStep).r + texture2D(tMap, vUv - uStep).r) * 0.1253;
  sum += (texture2D(tMap, vUv + uStep * 2.0).r + texture2D(tMap, vUv - uStep * 2.0).r) * 0.1051;
  sum += (texture2D(tMap, vUv + uStep * 3.0).r + texture2D(tMap, vUv - uStep * 3.0).r) * 0.0783;
  sum += (texture2D(tMap, vUv + uStep * 4.0).r + texture2D(tMap, vUv - uStep * 4.0).r) * 0.0519;
  sum += (texture2D(tMap, vUv + uStep * 5.0).r + texture2D(tMap, vUv - uStep * 5.0).r) * 0.0306;
  sum += (texture2D(tMap, vUv + uStep * 6.0).r + texture2D(tMap, vUv - uStep * 6.0).r) * 0.0160;
  sum += (texture2D(tMap, vUv + uStep * 7.0).r + texture2D(tMap, vUv - uStep * 7.0).r) * 0.0075;
  sum += (texture2D(tMap, vUv + uStep * 8.0).r + texture2D(tMap, vUv - uStep * 8.0).r) * 0.0031;
  gl_FragColor = vec4(vec3(sum), 1.0);
}`;

const WALL_VERTEX = `
varying vec4 vCast;
uniform mat4 uCast;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vCast = uCast * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const WALL_FRAGMENT = `
precision highp float;
varying vec4 vCast;
uniform sampler2D tMap;
uniform float uOpacity;
void main() {
  vec2 uv = vCast.xy / vCast.w * 0.5 + 0.5;
  vec2 edge = smoothstep(vec2(0.0), vec2(0.08), uv) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - uv);
  float cover = texture2D(tMap, clamp(uv, 0.0, 1.0)).r * edge.x * edge.y;
  gl_FragColor = vec4(0.0, 0.0, 0.0, cover * uOpacity);
}`;

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Drawable = HTMLImageElement | HTMLCanvasElement;

const resolve = (source: FoldoutSource | undefined) =>
  new Promise<Drawable | null>(done => {
    if (!source) {
      done(null);
      return;
    }
    if (typeof source !== 'string') {
      if (source instanceof HTMLImageElement && !source.complete) {
        source.addEventListener('load', () => done(source), { once: true });
        source.addEventListener('error', () => done(null), { once: true });
      } else done(source);
      return;
    }
    const picture = new Image();
    picture.crossOrigin = 'anonymous';
    picture.onload = () => done(picture);
    picture.onerror = () => done(null);
    picture.src = source;
  });

const sizeOf = (item: Drawable) =>
  item instanceof HTMLImageElement ? [item.naturalWidth, item.naturalHeight] : [item.width, item.height];

const paperSheet = (color: string) => {
  const sheet = document.createElement('canvas');
  sheet.width = 256;
  sheet.height = 256;
  const context = sheet.getContext('2d')!;
  context.fillStyle = color;
  context.fillRect(0, 0, 256, 256);
  const pixels = context.getImageData(0, 0, 256, 256);
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < pixels.data.length; i += 4) {
    const shift = (random() + random() - 1) * 5;
    pixels.data[i] += shift;
    pixels.data[i + 1] += shift;
    pixels.data[i + 2] += shift;
  }
  context.putImageData(pixels, 0, 0);
  context.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const x = random() * 256;
    const y = random() * 256;
    const angle = random() * Math.PI;
    const length = 4 + random() * 12;
    context.strokeStyle = random() > 0.5 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.022)';
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    context.stroke();
  }
  return sheet;
};

const fit = (context: CanvasRenderingContext2D, item: Drawable, width: number, height: number) => {
  const [w, h] = sizeOf(item);
  const ratio = Math.max(width / w, height / h);
  context.drawImage(item, (width - w * ratio) / 2, (height - h * ratio) / 2, w * ratio, h * ratio);
};

const buildSheet = (width: number, frontMaterial: THREE.Material, backMaterial: THREE.Material) => {
  const total = width * 3 + CREASE * 2;
  const steps: number[] = [];
  for (let i = 0; i < FLAP; i++) steps.push(width / FLAP);
  for (let i = 0; i < FOLD; i++) steps.push(CREASE / FOLD);
  for (let i = 0; i < BASE; i++) steps.push(width / BASE);
  for (let i = 0; i < FOLD; i++) steps.push(CREASE / FOLD);
  for (let i = 0; i < FLAP; i++) steps.push(width / FLAP);
  const uvs = new Float32Array(COLUMNS * 4);
  let travelled = 0;
  for (let i = 0; i < COLUMNS; i++) {
    const u = travelled / total;
    uvs[i * 4] = u;
    uvs[i * 4 + 1] = 0;
    uvs[i * 4 + 2] = u;
    uvs[i * 4 + 3] = 1;
    travelled += steps[i] ?? 0;
  }
  const make = (material: THREE.Material, facing: number) => {
    const geometry = new THREE.BufferGeometry();
    const index: number[] = [];
    for (let i = 0; i < COLUMNS - 1; i++) {
      const a = i * 2;
      if (facing > 0) index.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
      else index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COLUMNS * 6), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(COLUMNS * 6), 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs.slice(), 2));
    geometry.setIndex(index);
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    return mesh;
  };
  const front = make(frontMaterial, 1);
  const back = make(backMaterial, -1);
  const spine = new Float32Array(COLUMNS * 4);
  const left = FLAP + FOLD;
  const right = left + BASE;

  const shape = (angles: number[], bends: number[]) => {
    for (let i = left; i <= right; i++) {
      spine[i * 4] = -width / 2 + (width * (i - left)) / BASE;
      spine[i * 4 + 1] = 0;
      spine[i * 4 + 2] = 0;
      spine[i * 4 + 3] = 1;
    }
    let x = -width / 2;
    let z = 0;
    let heading = 0;
    for (let i = left - 1; i >= 0; i--) {
      const step = steps[i];
      const turn = i >= FLAP ? angles[0] / FOLD : bends[0] * step;
      const middle = heading + turn / 2;
      x -= Math.cos(middle) * step;
      z += Math.sin(middle) * step;
      heading += turn;
      spine[i * 4] = x;
      spine[i * 4 + 1] = z;
      spine[i * 4 + 2] = Math.sin(heading);
      spine[i * 4 + 3] = Math.cos(heading);
    }
    x = width / 2;
    z = 0;
    heading = 0;
    for (let i = right; i < COLUMNS - 1; i++) {
      const step = steps[i];
      const turn = i < right + FOLD ? angles[1] / FOLD : -bends[1] * step;
      const middle = heading + turn / 2;
      x += Math.cos(middle) * step;
      z -= Math.sin(middle) * step;
      heading += turn;
      spine[(i + 1) * 4] = x;
      spine[(i + 1) * 4 + 1] = z;
      spine[(i + 1) * 4 + 2] = Math.sin(heading);
      spine[(i + 1) * 4 + 3] = Math.cos(heading);
    }
    const sides: [THREE.Mesh, number][] = [
      [front, 1],
      [back, -1]
    ];
    sides.forEach(([mesh, facing]) => {
      const position = mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      const normal = mesh.geometry.getAttribute('normal') as THREE.BufferAttribute;
      for (let i = 0; i < COLUMNS; i++) {
        const nx = spine[i * 4 + 2] * facing;
        const nz = spine[i * 4 + 3] * facing;
        const px = spine[i * 4] + nx * THICKNESS * 0.5;
        const pz = spine[i * 4 + 1] + nz * THICKNESS * 0.5;
        position.setXYZ(i * 2, px, -0.5, pz);
        position.setXYZ(i * 2 + 1, px, 0.5, pz);
        normal.setXYZ(i * 2, nx, 0, nz);
        normal.setXYZ(i * 2 + 1, nx, 0, nz);
      }
      position.needsUpdate = true;
      normal.needsUpdate = true;
    });
  };

  const region = (u: number) => {
    const at = u * total;
    if (at < width + CREASE / 2) return 0;
    if (at > width * 2 + CREASE * 1.5) return 2;
    return 1;
  };

  shape([REST, REST], [0, 0]);
  return { front, back, shape, region, total };
};

const Foldout = ({
  image,
  cover,
  paperColor = '#f4f1ea',
  creases = 0.5,
  flex = 1,
  tilt = 1,
  shadow = 0.6,
  hoverLift = 16,
  defaultOpen = false,
  intro = true,
  label = 'Fold-out print',
  onChange,
  className = ''
}: FoldoutProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const live = useRef({ flex, tilt, shadow, hoverLift, onChange });
  live.current = { flex, tilt, shadow, hoverLift, onChange };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return undefined;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const canvas = renderer.domElement;
    canvas.className =
      'absolute inset-0 block h-full w-full opacity-0 [transition:opacity_0.6s_ease] group-[.is-ready]:opacity-100';
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
    const root = new THREE.Group();
    scene.add(root);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2c6, 1.9));
    const key = new THREE.DirectionalLight(0xfff7ec, 1.75);
    key.position.set(-1.5, 2.3, 3.4);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -2.6;
    key.shadow.camera.right = 2.6;
    key.shadow.camera.top = 2;
    key.shadow.camera.bottom = -2;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 9;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.012;
    scene.add(key);

    const caster = new THREE.OrthographicCamera(-2.7, 2.7, 1.8, -1.8, 0.1, 14);
    caster.position.set(-0.75, 1.25, 4.6);
    caster.lookAt(0, 0, 0);
    caster.updateMatrixWorld();
    const targetOptions = { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const outline = new THREE.WebGLRenderTarget(216, 144, targetOptions);
    const softA = new THREE.WebGLRenderTarget(216, 144, targetOptions);
    const softB = new THREE.WebGLRenderTarget(216, 144, targetOptions);
    const flat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const blurMaterial = new THREE.ShaderMaterial({
      vertexShader: BLUR_VERTEX,
      fragmentShader: BLUR_FRAGMENT,
      uniforms: { tMap: { value: null as THREE.Texture | null }, uStep: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false
    });
    const blurScene = new THREE.Scene();
    const blurCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const blurQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurMaterial);
    blurQuad.frustumCulled = false;
    blurScene.add(blurQuad);
    const wallMaterial = new THREE.ShaderMaterial({
      vertexShader: WALL_VERTEX,
      fragmentShader: WALL_FRAGMENT,
      uniforms: {
        tMap: { value: softB.texture },
        uCast: { value: new THREE.Matrix4().multiplyMatrices(caster.projectionMatrix, caster.matrixWorldInverse) },
        uOpacity: { value: 0.2 }
      },
      transparent: true,
      depthWrite: false
    });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), wallMaterial);
    wall.position.z = WALL;
    wall.renderOrder = -1;
    scene.add(wall);

    const castShadow = () => {
      wall.visible = false;
      scene.overrideMaterial = flat;
      renderer.setClearColor(0x000000, 1);
      renderer.setRenderTarget(outline);
      renderer.render(scene, caster);
      scene.overrideMaterial = null;
      wall.visible = true;
      const passes: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, number, number][] = [
        [outline, softA, 1 / 216, 0],
        [softA, softB, 0, 1 / 144],
        [softB, softA, 1.6 / 216, 0],
        [softA, softB, 0, 1.6 / 144]
      ];
      passes.forEach(([from, to, x, y]) => {
        blurMaterial.uniforms.tMap.value = from.texture;
        blurMaterial.uniforms.uStep.value.set(x, y);
        renderer.setRenderTarget(to);
        renderer.render(blurScene, blurCamera);
      });
      renderer.setRenderTarget(null);
      renderer.setClearColor(0x000000, 0);
    };

    const textures: THREE.Texture[] = [];
    const materials: THREE.Material[] = [];
    let sheet: ReturnType<typeof buildSheet> | null = null;
    let width = 0.59;
    let disposed = false;

    const texture = (source: HTMLCanvasElement) => {
      const map = new THREE.CanvasTexture(source);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      textures.push(map);
      return map;
    };

    const material = (map: THREE.Texture) => {
      const item = new THREE.MeshStandardMaterial({ map, roughness: 0.88, metalness: 0 });
      materials.push(item);
      return item;
    };

    Promise.all([resolve(image), resolve(cover)]).then(([print, front]) => {
      if (disposed || !print) return;
      const [pw, ph] = sizeOf(print);
      width = (pw / ph - CREASE * 2) / 3;
      const total = width * 3 + CREASE * 2;

      const printSheet = document.createElement('canvas');
      printSheet.width = Math.min(2400, pw);
      printSheet.height = Math.round((printSheet.width * ph) / pw);
      const printContext = printSheet.getContext('2d')!;
      printContext.imageSmoothingQuality = 'high';
      printContext.drawImage(print, 0, 0, printSheet.width, printSheet.height);
      const wear = clamp(creases);
      if (wear > 0) {
        [width + CREASE / 2, width * 2 + CREASE * 1.5].forEach(fold => {
          const x = (printSheet.width * fold) / total;
          const soft = printSheet.width * 0.0045;
          const band = printContext.createLinearGradient(x - soft, 0, x + soft, 0);
          band.addColorStop(0, 'rgba(255, 255, 255, 0)');
          band.addColorStop(0.5, `rgba(255, 255, 255, ${0.3 * wear})`);
          band.addColorStop(1, 'rgba(255, 255, 255, 0)');
          printContext.fillStyle = band;
          printContext.fillRect(x - soft, 0, soft * 2, printSheet.height);
        });
      }

      const backSheet = document.createElement('canvas');
      backSheet.width = 2700;
      backSheet.height = Math.round(2700 / total);
      const backContext = backSheet.getContext('2d')!;
      backContext.fillStyle = backContext.createPattern(paperSheet(paperColor), 'repeat')!;
      backContext.fillRect(0, 0, backSheet.width, backSheet.height);
      if (front) {
        const span = Math.round((backSheet.width * width) / total);
        backContext.save();
        backContext.beginPath();
        backContext.rect(0, 0, span, backSheet.height);
        backContext.clip();
        backContext.translate(span, 0);
        backContext.scale(-1, 1);
        backContext.imageSmoothingQuality = 'high';
        fit(backContext, front, span, backSheet.height);
        backContext.restore();
      }

      sheet = buildSheet(width, material(texture(printSheet)), material(texture(backSheet)));
      root.add(sheet.front, sheet.back);
      host.classList.add('is-ready');
      if (intro && !reduce && !defaultOpen) introTimer = window.setTimeout(() => setOpen(true), 900);
    });

    const flaps = [0, 1].map(() => ({
      value: defaultOpen ? 1 : 0,
      speed: 0,
      target: defaultOpen ? 1 : 0,
      bend: 0,
      bendSpeed: 0,
      held: false
    }));
    const pose = { x: 0, y: 0, tx: 0, ty: 0, distance: 0 };
    const pointer = { x: 0, y: 0, inside: false, over: -1 };
    let open = defaultOpen;
    let hostWidth = 1;
    let hostHeight = 1;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let visible = true;
    let introTimer = 0;
    let stagger = 0;
    let drag: { id: number; x: number; y: number; flap: number; reach: number; moved: boolean } | null = null;

    const setOpen = (next: boolean, lead = -1) => {
      window.clearTimeout(stagger);
      const changed = next !== open;
      open = next;
      host.setAttribute('aria-expanded', String(open));
      const first = lead >= 0 ? lead : next ? 0 : 1;
      flaps[first].target = next ? 1 : 0;
      stagger = window.setTimeout(
        () => {
          flaps[1 - first].target = next ? 1 : 0;
        },
        reduce ? 0 : 170
      );
      if (changed) live.current.onChange?.(open);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      hostWidth = Math.max(1, rect.width);
      hostHeight = Math.max(1, rect.height);
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(hostWidth, hostHeight, false);
      camera.aspect = hostWidth / hostHeight;
      camera.updateProjectionMatrix();
    };

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const origin = new THREE.Vector3();
    const ahead = new THREE.Vector3();

    const aim = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -(((clientY - rect.top) / rect.height) * 2 - 1));
      raycaster.setFromCamera(ndc, camera);
    };

    const pick = (clientX: number, clientY: number) => {
      if (!sheet) return -1;
      aim(clientX, clientY);
      const hits = raycaster.intersectObjects([sheet.front, sheet.back], false);
      if (!hits.length || !hits[0].uv) return -1;
      return sheet.region(hits[0].uv.x);
    };

    const sheetX = (clientX: number, clientY: number) => {
      aim(clientX, clientY);
      origin.copy(raycaster.ray.origin);
      ahead.copy(raycaster.ray.origin).add(raycaster.ray.direction);
      root.worldToLocal(origin);
      root.worldToLocal(ahead);
      const step = ahead.z - origin.z;
      const t = Math.abs(step) < 1e-6 ? 0 : -origin.z / step;
      return origin.x + (ahead.x - origin.x) * t;
    };

    const follow = (clientX: number, clientY: number) => {
      if (!drag) return;
      const x = sheetX(clientX, clientY);
      const side = drag.flap === 0 ? -1 : 1;
      const cosine = clamp(((x - (side * width) / 2) * side) / drag.reach, -1, 1);
      const angle = Math.acos(cosine);
      flaps[drag.flap].target = clamp(1 - (angle - REST) / (Math.PI - REST), 0, 1.02);
    };

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.inside = true;
      if (drag && drag.id === event.pointerId) {
        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) drag.moved = true;
        if (drag.moved && drag.flap >= 0) follow(event.clientX, event.clientY);
        return;
      }
      pointer.over = pick(event.clientX, event.clientY);
      host.classList.toggle('is-over', pointer.over >= 0);
    };

    const onDown = (event: PointerEvent) => {
      if (!sheet || event.button > 0) return;
      window.clearTimeout(introTimer);
      const hit = pick(event.clientX, event.clientY);
      if (hit < 0) return;
      const flap = hit === 0 ? 0 : hit === 2 ? 1 : -1;
      const side = flap === 0 ? -1 : 1;
      const x = sheetX(event.clientX, event.clientY);
      const closedCover = flap === 0 && flaps[0].value < 0.5;
      const from = closedCover ? x + width / 2 : (x - (side * width) / 2) * side;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        flap,
        reach: clamp(Math.abs(from), width * 0.35, width),
        moved: false
      };
      if (flap >= 0) flaps[flap].held = true;
      host.setPointerCapture(event.pointerId);
      host.classList.add('is-dragging');
    };

    const onUp = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      const held = drag;
      drag = null;
      host.classList.remove('is-dragging');
      flaps.forEach(flap => {
        flap.held = false;
      });
      if (!held.moved || held.flap < 0) {
        if (!held.moved) setOpen(!open);
        return;
      }
      const flap = flaps[held.flap];
      const next = flap.speed > 1.4 ? true : flap.speed < -1.4 ? false : flap.value > 0.5;
      setOpen(next, held.flap);
    };

    const onLeave = () => {
      pointer.inside = false;
      pointer.over = -1;
      host.classList.remove('is-over');
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      window.clearTimeout(introTimer);
      setOpen(!open);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(0.034, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!reduce) clock += dt;
      const settings = live.current;

      const lift = clamp(settings.hoverLift / 180, 0, 0.3);
      const angles = [0, 0];
      const bends = [0, 0];
      flaps.forEach((flap, index) => {
        let target = flap.target;
        if (!flap.held && !drag) {
          const over = pointer.over === (index === 0 ? 0 : 2);
          if (index === 0 && !open && pointer.over >= 0) target = Math.max(target, lift);
          else if (open && over && flap.target === 1) target = 1 - lift * 0.45;
        }
        const stiffness = flap.held ? 520 : 105;
        const damping = 2 * Math.sqrt(stiffness) * (flap.held ? 0.9 : 0.74);
        for (let i = 0; i < 2; i++) {
          flap.speed += ((target - flap.value) * stiffness - flap.speed * damping) * (dt / 2);
          flap.value += flap.speed * (dt / 2);
          if (flap.value < 0) {
            flap.value = 0;
            flap.speed = Math.abs(flap.speed) * 0.12;
          }
        }
        if (reduce) {
          flap.value = target;
          flap.speed = 0;
        }
        const angle = REST + (Math.PI - REST) * (1 - flap.value);
        const swing = -flap.speed * (Math.PI - REST);
        const rest = (index === 0 ? 0.16 : -0.13) * flap.value;
        const side = index === 0 ? 1 : -1;
        const wanted = rest + clamp(-swing * 0.085, -0.62, 0.62) * side * settings.flex;
        flap.bendSpeed += ((wanted - flap.bend) * 150 - flap.bendSpeed * 11) * dt;
        flap.bend += flap.bendSpeed * dt;
        if (reduce) flap.bend = rest;
        const room = (1.5 * Math.max(0, Math.PI - angle - 0.04)) / width;
        if (flap.bend * side > room) {
          flap.bend = room * side;
          if (flap.bendSpeed * side > 0) flap.bendSpeed = 0;
        }
        angles[index] = angle;
        bends[index] = flap.bend;
      });

      if (sheet) {
        sheet.shape(angles, bends);
        const spread = (flaps[0].value + flaps[1].value) / 2;
        const amount = settings.tilt;
        pose.tx = pointer.inside ? pointer.x : 0;
        pose.ty = pointer.inside ? pointer.y : 0;
        const ease = 1 - Math.exp(-dt * 4.5);
        pose.x += (pose.tx - pose.x) * ease;
        pose.y += (pose.ty - pose.y) * ease;
        root.rotation.y = (mix(-0.3, -0.07, spread) + pose.x * 0.12 + Math.sin(clock * 0.5) * 0.012) * amount;
        root.rotation.x = (mix(0.12, 0.05, spread) + pose.y * 0.08 + Math.sin(clock * 0.37 + 1.3) * 0.01) * amount;
        root.rotation.z = Math.sin(clock * 0.43 + 0.6) * 0.006 * amount;
        root.position.y = Math.sin(clock * 0.6) * 0.008 * amount;
        root.position.x = mix(-width * 0.04, 0, spread);

        const reach = Math.tan((camera.fov * Math.PI) / 360);
        const wide = mix(width * 1.5, sheet.total * 1.04, spread);
        const tall = mix(1.42, 1.3, spread);
        const wanted = Math.max(tall / (2 * reach), wide / (2 * reach * camera.aspect));
        pose.distance = pose.distance ? pose.distance + (wanted - pose.distance) * (1 - Math.exp(-dt * 5)) : wanted;
        camera.position.set(0, 0, pose.distance);
        camera.lookAt(0, 0, 0);
        wallMaterial.uniforms.uOpacity.value = 0.4 * clamp(settings.shadow);
        castShadow();
        renderer.render(scene, camera);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) start();
    });
    io.observe(host);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onDown);
    host.addEventListener('pointerup', onUp);
    host.addEventListener('pointercancel', onUp);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('keydown', onKey);
    host.setAttribute('aria-expanded', String(open));
    resize();
    start();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(introTimer);
      window.clearTimeout(stagger);
      observer.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('pointercancel', onUp);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('keydown', onKey);
      host.classList.remove('is-ready', 'is-over', 'is-dragging');
      if (sheet) {
        sheet.front.geometry.dispose();
        sheet.back.geometry.dispose();
      }
      wall.geometry.dispose();
      wallMaterial.dispose();
      blurQuad.geometry.dispose();
      blurMaterial.dispose();
      flat.dispose();
      outline.dispose();
      softA.dispose();
      softB.dispose();
      materials.forEach(item => item.dispose());
      textures.forEach(item => item.dispose());
      key.shadow.map?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [image, cover, paperColor, creases, defaultOpen, intro]);

  return (
    <div
      ref={hostRef}
      className={`group relative h-full w-full touch-pan-y outline-none select-none focus-visible:rounded-[12px] focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-current focus-visible:outline-solid [&.is-dragging]:cursor-grabbing [&.is-over:not(.is-dragging)]:cursor-grab ${className}`.trim()}
      role="button"
      tabIndex={0}
      aria-label={label}
    />
  );
};

export default Foldout;
