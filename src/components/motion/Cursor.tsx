"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * A soft ring that trails the pointer, swells over links and buttons, and shows a short
 * label over elements marked [data-cursor="Label"]. The native cursor stays visible.
 * Mouse and trackpad only; skipped on touch devices and with reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    const text = label.current;
    if (!el || !text) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let visible = false;
    let mode: "idle" | "link" | "label" = "idle";

    const setMode = (next: typeof mode, value = "") => {
      if (next === mode && text.textContent === value) return;
      mode = next;
      text.textContent = value;
      gsap.to(el, {
        width: next === "label" ? 86 : next === "link" ? 54 : 34,
        height: next === "label" ? 86 : next === "link" ? 54 : 34,
        backgroundColor: next === "label" ? "rgba(27,120,179,0.95)" : next === "link" ? "rgba(27,120,179,0.08)" : "rgba(27,120,179,0)",
        borderColor: next === "idle" ? "rgba(27,120,179,0.45)" : "rgba(27,120,179,0.9)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(text, { opacity: next === "label" ? 1 : 0, duration: 0.2 });
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor], a, button, summary, select, input, textarea, label");
      const custom = target?.getAttribute("data-cursor");
      if (custom) setMode("label", custom);
      else if (target) setMode("link");
      else setMode("idle");
    };
    const leave = () => {
      visible = false;
      gsap.to(el, { opacity: 0, duration: 0.3 });
    };
    const down = () => gsap.to(el, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(el, { scale: 1, duration: 0.3, ease: "back.out(3)" });

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] grid size-[34px] place-items-center rounded-full border border-fe-blue/45 opacity-0"
    >
      <span ref={label} className="text-[0.72rem] font-semibold tracking-wide text-white opacity-0" />
    </div>
  );
}
