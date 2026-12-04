"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { FEMark } from "@/components/brand/FEMark";
import type { Preset } from "./voxels";

/** Static stand-in: shown while WebGL code downloads, when WebGL is unavailable, or if a scene fails. */
function Fallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <FEMark className="h-24 w-auto opacity-90 sm:h-32" title="" />
    </div>
  );
}

const VoxelScene = dynamic(() => import("./VoxelScene"), { ssr: false, loading: () => <Fallback /> });
const PhoneScene = dynamic(() => import("./PhoneScene"), { ssr: false, loading: () => <Fallback /> });

let webglSupport: boolean | undefined;
function detectWebGL() {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}
const noopSubscribe = () => () => {};

/** Keeps a WebGL failure from taking down the rest of the page. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

function Guard({ children }: { children: ReactNode }) {
  const supported = useSyncExternalStore(noopSubscribe, detectWebGL, () => null);
  if (!supported) return <Fallback />;
  return <SceneBoundary>{children}</SceneBoundary>;
}

const LABELS: Record<Preset, string> = {
  "fe-chart": "The FE Securities logo built from blue and green blocks, which rearrange into four rising bars as you scroll",
  fe: "The FE Securities logo built from blue and green blocks",
  year: "The year 1995, when FE Securities was founded, built from blocks",
  years: "Blocks that rebuild into each milestone year as you scroll the timeline, ending as the FE logo",
  candles: "A row of candlesticks built from blocks",
  shield: "A shield with a check mark built from blocks, representing investor protection",
  pin: "A map pin built from blocks, marking our New Delhi office",
  bars: "Four rising bars built from blue and green blocks",
  doc: "A document with a signature line, built from blocks",
  scale: "A balance scale built from blocks, standing for fair treatment of investors",
  alert: "A warning sign built from blocks",
  bell: "A notification bell built from blocks",
  lock: "A padlock built from blocks, standing for privacy",
  gold: "A stack of gold bars built from blocks",
  rocket: "A rocket built from blocks, standing for new listings",
  vault: "A safe built from blocks, standing for depository services",
  briefcase: "A briefcase built from blocks, standing for portfolio management",
  percent: "A percent sign built from blocks",
  envelope: "An envelope built from blocks",
  bank: "A bank building built from blocks",
  idcard: "An identity card built from blocks",
  folder: "A folder built from blocks",
  calendar: "A calendar built from blocks, with published months in green",
  check: "A round badge with a check mark, built from blocks",
};

export function VoxelVisual({ preset, morph }: { preset: Preset; morph?: React.RefObject<number> }) {
  return (
    <Guard>
      <VoxelScene preset={preset} morph={morph} label={LABELS[preset]} />
    </Guard>
  );
}

export function PhoneVisual({ progress }: { progress?: React.RefObject<number> }) {
  return (
    <Guard>
      <PhoneScene progress={progress} />
    </Guard>
  );
}
