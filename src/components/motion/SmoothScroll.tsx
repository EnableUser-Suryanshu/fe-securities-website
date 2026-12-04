"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;
/** The active Lenis instance (null with reduced motion or before mount). */
export const getLenis = () => instance;

/** Inertial smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -96 } });
    instance = lenis;
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: Lenis }).__lenis = lenis; // QA hook
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, []);

  // New page: jump to the top (unless navigating to an anchor) and re-measure triggers.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) instance?.scrollTo(0, { immediate: true, force: true });
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      // The browser's own jump to #anchor can be lost while the page hydrates: land on it explicitly.
      const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top >= 0 && top < window.innerHeight * 0.5) return;
      if (instance) instance.scrollTo(el, { offset: -96, immediate: true, force: true });
      else el.scrollIntoView({ block: "start" });
    }, 160);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
