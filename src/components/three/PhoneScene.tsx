"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { StudioEnvironment, useInView, usePrefersReducedMotion } from "./shared";

const W = 2.2;
const H = 4.5;
const D = 0.26;

/** Draws an illustrative trading-app screen. Deliberately shows no prices or market data. */
function drawScreen(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 1230;
  const x = c.getContext("2d")!;
  const ink = "#0c1e31";
  const muted = "#c9d2dd";
  x.fillStyle = "#ffffff";
  x.fillRect(0, 0, c.width, c.height);

  // status bar + island
  x.fillStyle = ink;
  x.beginPath();
  x.roundRect(225, 26, 150, 40, 20);
  x.fill();
  x.font = "600 26px -apple-system, Segoe UI, sans-serif";
  x.fillText("9:41", 48, 58);

  // FE mark + title
  const mark = (ox: number, oy: number, s: number) => {
    x.save();
    x.translate(ox, oy);
    x.scale(s, s);
    x.fillStyle = "#1B78B3";
    x.fill(new Path2D("M0 0H111V30H38V66H96V95H38V156H0Z"));
    x.fillStyle = "#239847";
    x.fill(new Path2D("M111 0H223V30H148V62H207V95H148V126H223V156H111Z"));
    x.restore();
  };
  mark(48, 112, 0.28);
  x.fillStyle = ink;
  x.font = "700 40px Georgia, serif";
  x.fillText("Watchlist", 48, 230);

  // segmented control
  ["NSE", "BSE", "F&O"].forEach((t, i) => {
    x.fillStyle = i === 0 ? ink : "#eef2f6";
    x.beginPath();
    x.roundRect(48 + i * 122, 262, 110, 50, 25);
    x.fill();
    x.fillStyle = i === 0 ? "#ffffff" : "#63708a";
    x.font = "600 22px -apple-system, Segoe UI, sans-serif";
    x.fillText(t, 48 + i * 122 + 55 - x.measureText(t).width / 2, 295);
  });

  // chart card
  x.fillStyle = "#f5f7fa";
  x.beginPath();
  x.roundRect(36, 340, 528, 330, 28);
  x.fill();
  const pts: [number, number][] = [];
  for (let i = 0; i <= 24; i++) {
    const px = 60 + i * 20;
    const py = 600 - i * 9 - Math.sin(i * 0.9) * 22 - Math.cos(i * 0.4) * 14;
    pts.push([px, py]);
  }
  const grad = x.createLinearGradient(0, 380, 0, 650);
  grad.addColorStop(0, "rgba(27,120,179,0.28)");
  grad.addColorStop(1, "rgba(27,120,179,0)");
  x.beginPath();
  x.moveTo(pts[0][0], 650);
  pts.forEach(([px, py]) => x.lineTo(px, py));
  x.lineTo(pts[pts.length - 1][0], 650);
  x.closePath();
  x.fillStyle = grad;
  x.fill();
  x.beginPath();
  pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
  x.strokeStyle = "#1B78B3";
  x.lineWidth = 6;
  x.lineJoin = "round";
  x.stroke();

  // rows (placeholder bars instead of numbers)
  for (let i = 0; i < 5; i++) {
    const y = 712 + i * 86;
    x.fillStyle = "#eef2f6";
    x.beginPath();
    x.arc(76, y + 30, 26, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = muted;
    x.beginPath();
    x.roundRect(122, y + 14, 150 + (i % 3) * 30, 16, 8);
    x.fill();
    x.fillStyle = "#e2e7ee";
    x.beginPath();
    x.roundRect(122, y + 40, 90, 12, 6);
    x.fill();
    x.fillStyle = i % 2 ? "#d8e9f6" : "#dcf0e3";
    x.beginPath();
    x.roundRect(452, y + 14, 100, 34, 17);
    x.fill();
    x.fillStyle = "#e2e7ee";
    x.fillRect(48, y + 76, 504, 2);
  }

  // buy / sell
  x.fillStyle = "#239847";
  x.beginPath();
  x.roundRect(36, 1140, 256, 66, 20);
  x.fill();
  x.fillStyle = "#1B78B3";
  x.beginPath();
  x.roundRect(308, 1140, 256, 66, 20);
  x.fill();
  x.fillStyle = "#ffffff";
  x.font = "700 28px -apple-system, Segoe UI, sans-serif";
  x.fillText("Buy", 164 - x.measureText("Buy").width / 2, 1183);
  x.fillText("Sell", 436 - x.measureText("Sell").width / 2, 1183);
  return c;
}

function Phone({ progress, animate }: { progress?: React.RefObject<number>; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const body = useMemo(() => new RoundedBoxGeometry(W, H, D, 6, 0.3), []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(drawScreen());
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  const screenShape = useMemo(() => {
    const w = W - 0.16;
    const h = H - 0.16;
    const r = 0.24;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const g = new THREE.ShapeGeometry(s, 8);
    // map UVs to the full screen rectangle
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = (pos.getX(i) + w / 2) / w;
      uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    return g;
  }, []);
  useEffect(
    () => () => {
      body.dispose();
      texture.dispose();
      screenShape.dispose();
    },
    [body, texture, screenShape],
  );

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const p = progress?.current ?? 0.5;
    const t = clock.getElapsedTime();
    const targetY = -0.55 + p * 1.1 + (animate ? Math.sin(t * 0.5) * 0.04 : 0);
    const targetX = 0.12 - p * 0.1;
    g.rotation.y += (targetY - g.rotation.y) * 0.08;
    g.rotation.x += (targetX - g.rotation.x) * 0.08;
    g.position.y = H / 2 + 0.35 + (animate ? Math.sin(t * 0.9) * 0.06 : 0);
  });

  return (
    <>
      <group ref={group} position={[0, H / 2 + 0.35, 0]} rotation={[0.1, -0.55, 0.04]}>
        <mesh geometry={body} castShadow>
          <meshPhysicalMaterial color="#0c1e31" metalness={0.35} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />
        </mesh>
        <mesh geometry={screenShape} position={[0, 0, D / 2 + 0.002]}>
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        {/* side buttons */}
        <mesh position={[W / 2 + 0.015, 0.9, 0]}>
          <boxGeometry args={[0.04, 0.5, 0.1]} />
          <meshStandardMaterial color="#1a2b3d" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[-W / 2 - 0.015, 1.1, 0]}>
          <boxGeometry args={[0.04, 0.3, 0.1]} />
          <meshStandardMaterial color="#1a2b3d" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[-W / 2 - 0.015, 0.6, 0]}>
          <boxGeometry args={[0.04, 0.3, 0.1]} />
          <meshStandardMaterial color="#1a2b3d" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.14} />
      </mesh>
    </>
  );
}

export default function PhoneScene({ progress }: { progress?: React.RefObject<number> }) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>("80px");
  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ fov: 28, near: 0.1, far: 60, position: [0, 3.4, 13] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
        frameloop={reduced ? "demand" : inView ? "always" : "never"}
        onCreated={({ camera }) => camera.lookAt(0, 2.6, 0)}
        role="img"
        aria-label="Illustration of the FE Securities trading app on a phone"
      >
        <hemisphereLight args={["#ffffff", "#e3e9f0", 1.0]} />
        <directionalLight
          position={[3, 9, 6]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
          shadow-radius={8}
        />
        <directionalLight position={[-5, 3, 5]} intensity={0.5} />
        <StudioEnvironment />
        <Phone progress={progress} animate={!reduced} />
      </Canvas>
    </div>
  );
}
