"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

let hasNavigated = false;

/**
 * Page-transition curtain. Templates re-mount on every navigation: after the first page load,
 * a blue and a green panel cover the new page and lift away to reveal it.
 */
export default function Template({ children }: { children: ReactNode }) {
  const blue = useRef<HTMLDivElement>(null);
  const green = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const first = !hasNavigated;
    hasNavigated = true;
    // No curtain on reduced motion, or into the admin panel (/studio), which has its own loading screen.
    if (first || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.pathname.startsWith("/studio")) return;
    gsap
      .timeline()
      // y: 0 cancels the pixel offset GSAP parses from the stylesheet's translateY(100%).
      .set([green.current, blue.current], { yPercent: 0, y: 0 })
      .to(blue.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut", delay: 0.05 })
      .to(green.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.68")
      .set([green.current, blue.current], { yPercent: 100, y: 0 });
  });

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
        <div ref={green} className="curtain absolute inset-0 bg-fe-green" />
        <div ref={blue} className="curtain absolute inset-0 bg-fe-blue" />
      </div>
      {children}
    </>
  );
}
