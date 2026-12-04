"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { COLORS, presetShapes, type Preset, type Shape } from "./voxels";
import { StudioEnvironment, mulberry32, useInView, usePrefersReducedMotion } from "./shared";

const UNIT = 0.2; // world size of one voxel
const INTRO_DURATION = 1.1;

declare global {
  interface Window {
    __feIntroDone?: boolean;
  }
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);

type Prepared = {
  count: number;
  pos: Float32Array[]; // per shape: count * 3
  vis: Uint8Array[]; // per shape: 1 if the voxel exists in that shape
  col: THREE.Color[][]; // per shape
  scatter: Float32Array;
  spin: Float32Array;
  order: Float32Array; // 0..1, drives stagger
  height: number;
  width: number;
};

function prepare(shapes: Shape[]): Prepared {
  // Sort every shape left-to-right, bottom-to-top so cube i travels a short, coherent path between shapes.
  const sorted = shapes.map((s) => [...s].sort((a, b) => a.x - b.x || a.y - b.y || b.z - a.z));
  const count = Math.max(...sorted.map((s) => s.length));
  const rand = mulberry32(1995);
  const pos = sorted.map((s) => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = s[i] ?? s[Math.floor((i / count) * s.length)];
      arr[i * 3] = v.x;
      arr[i * 3 + 1] = v.y;
      arr[i * 3 + 2] = v.z;
    }
    return arr;
  });
  const vis = sorted.map((s) => {
    const arr = new Uint8Array(count);
    for (let i = 0; i < count; i++) arr[i] = i < s.length ? 1 : 0;
    return arr;
  });
  const col = sorted.map((s) =>
    Array.from({ length: count }, (_, i) => new THREE.Color(COLORS[(s[i] ?? s[s.length - 1]).c])),
  );
  const scatter = new Float32Array(count * 3);
  const spin = new Float32Array(count * 3);
  const order = new Float32Array(count);
  let minX = Infinity;
  let maxX = -Infinity;
  let maxY = 0;
  for (const s of sorted) for (const v of s) {
    minX = Math.min(minX, v.x);
    maxX = Math.max(maxX, v.x);
    maxY = Math.max(maxY, v.y);
  }
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const r = 10 + rand() * 12;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = maxY / 2 + (rand() - 0.2) * 22;
    scatter[i * 3 + 2] = Math.sin(a) * r * 0.6 + 6;
    spin[i * 3] = (rand() - 0.5) * 8;
    spin[i * 3 + 1] = (rand() - 0.5) * 8;
    spin[i * 3 + 2] = (rand() - 0.5) * 8;
    order[i] = (pos[0][i * 3] - minX) / Math.max(1, maxX - minX);
  }
  return { count, pos, vis, col, scatter, spin, order, height: maxY + 1, width: maxX - minX + 1 };
}

function Sculpture({
  preset,
  morph,
  animate,
  interactive,
}: {
  preset: Preset;
  morph?: React.RefObject<number>;
  animate: boolean;
  interactive: boolean;
}) {
  const data = useMemo(() => prepare(presetShapes(preset)), [preset]);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const inverse = useMemo(() => new THREE.Matrix4(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(0.92, 0.92, 0.92, 2, 0.14), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const offsetsRef = useRef<Float32Array | null>(null);
  const hover = useRef({ active: false, point: new THREE.Vector3(), local: new THREE.Vector3() });
  const start = useRef<number | null>(animate ? null : -100);
  const windowPointer = useRef({ x: 0 });

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      windowPointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animate]);

  useFrame(({ clock }) => {
    const m = mesh.current;
    const g = group.current;
    if (!m || !g) return;
    if (!offsetsRef.current || offsetsRef.current.length !== data.count * 3) offsetsRef.current = new Float32Array(data.count * 3);
    const offsets = offsetsRef.current;
    const now = clock.getElapsedTime();

    // Start the assembly once the page intro has finished (or after a short fallback).
    if (start.current === null && (window.__feIntroDone || now > 2.5)) start.current = now;
    const t = start.current === null ? -1 : now - start.current;

    // morph runs from 0 to (shapes - 1); each whole number is one finished shape.
    const segs = data.pos.length - 1;
    const mAll = segs > 0 ? Math.min(Math.max(morph?.current ?? 0, 0), segs) : 0;
    const k = segs > 0 ? Math.min(Math.floor(mAll), segs - 1) : 0;
    const mor = segs > 0 ? mAll - k : 0;
    const sway = animate ? Math.sin(now * 0.35) * 0.12 + windowPointer.current.x * 0.18 : 0;
    g.rotation.y += (-0.32 + sway - g.rotation.y) * 0.06;

    const hv = hover.current;
    if (hv.active && inner.current) hv.local.copy(hv.point).applyMatrix4(inverse.copy(inner.current.matrixWorld).invert());

    const A = data.pos[k];
    const B = data.pos[k + 1] ?? A;
    const visA = data.vis[k];
    const visB = data.vis[k + 1] ?? visA;
    const colA = data.col[k];
    const colB = data.col[k + 1] ?? colA;

    for (let i = 0; i < data.count; i++) {
      const i3 = i * 3;
      const o = data.order[i];

      const intro = animate ? easeOutCubic(clamp01((t - o * 0.55 - (i % 7) * 0.025) / INTRO_DURATION)) : 1;
      const mi = easeInOutCubic(clamp01(mor * 1.55 - o * 0.55));
      const arc = Math.sin(Math.PI * mi);

      let x = A[i3] + (B[i3] - A[i3]) * mi;
      let y = A[i3 + 1] + (B[i3 + 1] - A[i3 + 1]) * mi + arc * 1.2;
      let z = A[i3 + 2] + (B[i3 + 2] - A[i3 + 2]) * mi + arc * 4;

      // Pointer repulsion, eased per voxel.
      let tx = 0;
      let ty = 0;
      let tz = 0;
      if (hv.active && interactive && intro > 0.98) {
        const dx = x - hv.local.x;
        const dy = y - hv.local.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const R = 3.4;
        if (d < R) {
          const f = (1 - d / R) ** 2;
          tz = f * 3.2;
          tx = (dx / (d || 1)) * f * 0.9;
          ty = (dy / (d || 1)) * f * 0.9;
        }
      }
      offsets[i3] += (tx - offsets[i3]) * 0.12;
      offsets[i3 + 1] += (ty - offsets[i3 + 1]) * 0.12;
      offsets[i3 + 2] += (tz - offsets[i3 + 2]) * 0.12;
      x += offsets[i3];
      y += offsets[i3 + 1];
      z += offsets[i3 + 2];

      // Fly in from the scatter cloud.
      const sx = data.scatter[i3];
      const sy = data.scatter[i3 + 1];
      const sz = data.scatter[i3 + 2];
      dummy.position.set(sx + (x - sx) * intro, sy + (y - sy) * intro, sz + (z - sz) * intro);
      const r = 1 - intro + arc * 0.6;
      dummy.rotation.set(data.spin[i3] * r, data.spin[i3 + 1] * r, data.spin[i3 + 2] * r);
      const vis = visA[i] + (visB[i] - visA[i]) * mi;
      const s = t < 0 ? 0 : vis * (0.35 + 0.65 * intro);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);

      color.copy(colA[i]).lerp(colB[i], mi);
      m.setColorAt(i, color);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    hover.current.active = true;
    hover.current.point.copy(e.point);
  };

  return (
    <group ref={group} scale={UNIT} position={[0, 0, 0]} rotation={[0, -0.32, 0]}>
      <group ref={inner} position={[0, 0.5, 0]}>
        <instancedMesh ref={mesh} args={[geometry, undefined, data.count]} castShadow frustumCulled={false}>
          <meshStandardMaterial roughness={0.38} metalness={0.05} envMapIntensity={0.8} />
        </instancedMesh>
      </group>
      {interactive && (
        <mesh
          position={[0, data.height / 2, 1]}
          onPointerMove={onMove}
          onPointerOut={() => {
            hover.current.active = false;
          }}
        >
          <planeGeometry args={[data.width + 10, data.height + 10]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <shadowMaterial transparent opacity={0.13} />
      </mesh>
    </group>
  );
}

/** Fits the sculpture to the canvas whenever its aspect ratio changes. */
function CameraFit({ width, height }: { width: number; height: number }) {
  const last = useRef(0);
  useFrame(({ camera, size }) => {
    const aspect = size.width / size.height;
    if (aspect === last.current) return;
    last.current = aspect;
    const cam = camera as THREE.PerspectiveCamera;
    const w = width * UNIT * 1.25;
    const h = height * UNIT * 1.35;
    const fov = THREE.MathUtils.degToRad(cam.fov);
    const dist = Math.max(h, w / aspect) / (2 * Math.tan(fov / 2)) + 1.2;
    const cy = (height * UNIT) / 2;
    cam.position.set(dist * 0.12, cy + dist * 0.16, dist);
    cam.lookAt(0, cy * 0.92, 0);
  });
  return null;
}

export default function VoxelScene({
  preset,
  morph,
  label,
  interactive = true,
}: {
  preset: Preset;
  morph?: React.RefObject<number>;
  label: string;
  interactive?: boolean;
}) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>("80px");
  const dims = useMemo(() => {
    const d = prepare(presetShapes(preset));
    return { width: d.width, height: d.height };
  }, [preset]);

  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ fov: 28, near: 0.1, far: 80, position: [0, 2, 12] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
        frameloop={reduced ? "demand" : inView ? "always" : "never"}
        role="img"
        aria-label={label}
      >
        <CameraFit width={dims.width} height={dims.height} />
        <hemisphereLight args={["#ffffff", "#e3e9f0", 1.0]} />
        <directionalLight
          position={[4, 9, 7]}
          intensity={1.7}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-camera-near={1}
          shadow-camera-far={30}
          shadow-bias={-0.0004}
          shadow-radius={6}
        />
        <directionalLight position={[-6, 3, 4]} intensity={0.45} />
        <StudioEnvironment />
        <Sculpture preset={preset} morph={morph} animate={!reduced} interactive={interactive && !reduced} />
      </Canvas>
    </div>
  );
}
