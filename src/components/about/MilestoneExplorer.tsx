"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Pause, Play } from "lucide-react";
import { VoxelVisual } from "@/components/three/LazyScenes";
import { cn } from "@/lib/utils";

export type Milestone = { year: string; title: string; text: string };

const STEP_MS = 4200;

/**
 * Compact milestone explorer: choose a year and the 3D blocks rebuild into it
 * (the last step rebuilds the FE logo). Advances on its own while visible, until
 * the visitor picks a year or presses pause.
 */
export function MilestoneExplorer({ items }: { items: Milestone[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const morph = useRef(0);
  const proxy = useRef({ v: 0 });
  const root = useRef<HTMLDivElement>(null);

  // Tween the sculpture to the chosen shape.
  useEffect(() => {
    const tween = gsap.to(proxy.current, {
      v: active,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        morph.current = proxy.current.v;
      },
    });
    return () => {
      tween.kill();
    };
  }, [active]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, auto, inView, hover, items.length]);

  const m = items[active];

  return (
    <div
      ref={root}
      className="card grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1" aria-label="Milestones">
          {items.map((it, i) => (
            <li key={it.year + it.title}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-300",
                  i === active ? "bg-fe-blue text-white shadow-[0_10px_22px_-12px_rgba(27,120,179,0.9)]" : "hover:bg-sky",
                )}
              >
                <span className={cn("num w-12 shrink-0 text-[0.9375rem] font-semibold", i === active ? "text-white" : "text-fe-blue")}>
                  {it.year}
                </span>
                <span className={cn("text-[0.8125rem] font-medium leading-snug", i === active ? "text-white" : "text-ink")}>
                  {it.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative flex flex-col justify-between bg-gradient-to-br from-sky via-white to-fe-green-50/60 p-6 sm:p-8">
        <div className="relative z-[1]" aria-live={auto ? "off" : "polite"}>
          <p className="num text-[3rem] font-light leading-none text-fe-blue sm:text-[3.6rem]">{m.year}</p>
          <p className="mt-2 text-[1.0625rem] font-semibold text-ink">{m.title}</p>
          <p className="mt-1 max-w-md text-[0.875rem] leading-relaxed text-body">{m.text}</p>
        </div>
        <div className="relative -mx-4 my-2 h-[15rem] shrink-0 sm:h-[17rem]">
          <VoxelVisual preset="years" morph={morph} />
        </div>
        <div className="relative z-[1] flex items-center justify-between gap-4">
          <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-fe-blue-100" aria-hidden="true">
            <div className="h-full rounded-full bg-fe-blue transition-[width] duration-700" style={{ width: `${((active + 1) / items.length) * 100}%` }} />
          </div>
          <button
            type="button"
            onClick={() => setAuto((a) => !a)}
            aria-pressed={!auto}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[0.75rem] font-medium text-muted hover:text-fe-blue"
          >
            {auto ? <Pause aria-hidden="true" className="size-3.5" /> : <Play aria-hidden="true" className="size-3.5" />}
            {auto ? "Pause tour" : "Play tour"}
          </button>
        </div>
      </div>
    </div>
  );
}
