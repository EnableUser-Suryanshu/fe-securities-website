"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Pauses or resumes CSS motion (orbits, marquees) inside the nearest [data-motion-scope]. */
export function MotionToggle({ className, label = "animation" }: { className?: string; label?: string }) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        ref.current?.closest("[data-motion-scope]")?.setAttribute("data-motion", next ? "paused" : "running");
      }}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white/90 px-3 py-1.5 text-[0.75rem] font-medium text-muted shadow-card hover:text-fe-blue",
        className,
      )}
    >
      {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
      {paused ? `Play ${label}` : `Pause ${label}`}
    </button>
  );
}
