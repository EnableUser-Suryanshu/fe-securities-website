"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { getLenis } from "./SmoothScroll";
import { FE_E_PATH, FE_F_PATH } from "@/components/brand/FEMark";

gsap.registerPlugin(useGSAP);

function markIntroDone() {
  window.__feIntroDone = true;
  window.dispatchEvent(new Event("fe:intro-done"));
}

/**
 * First visit of a session: the F and E blocks slide together, a counter runs to 100,
 * then white, blue and green panels lift away to reveal the page.
 * Skipped (via a class set in <head>) for returning visitors and reduced-motion users.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || document.documentElement.classList.contains("no-intro")) {
        markIntroDone();
        return;
      }
      requestAnimationFrame(() => getLenis()?.stop());
      const q = gsap.utils.selector(el);
      const counter = q("[data-pl-count]")[0] as HTMLElement;
      const n = { v: 0 };

      const ready = Promise.race([
        Promise.all([document.fonts?.ready, new Promise((r) => setTimeout(r, 900))]),
        new Promise((r) => setTimeout(r, 2200)),
      ]);

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(q("[data-pl-f]"), { xPercent: -120, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out" }, 0)
        .fromTo(q("[data-pl-e]"), { xPercent: 120, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out" }, 0)
        .fromTo(q("[data-pl-meta]"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, 0.25)
        .to(n, {
          v: 100,
          duration: 1.1,
          ease: "power2.inOut",
          onUpdate: () => {
            counter.textContent = String(Math.round(n.v)).padStart(3, "0");
          },
        }, 0.1)
        .fromTo(q("[data-pl-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.1);

      const exit = gsap.timeline({
        paused: true,
        onComplete: () => {
          try {
            sessionStorage.setItem("fe-intro", "1");
          } catch {}
          document.documentElement.classList.add("no-intro");
          getLenis()?.start();
        },
      });
      exit
        .to(q("[data-pl-content]"), { y: -30, opacity: 0, duration: 0.4, ease: "power2.in" })
        .to(q("[data-pl-white]"), { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "-=0.05")
        .to(q("[data-pl-blue]"), { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "-=0.72")
        .to(q("[data-pl-green]"), { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "-=0.72")
        .call(markIntroDone, [], "-=0.55");

      tl.play();
      let cancelled = false;
      Promise.all([ready, new Promise((r) => setTimeout(r, 1250))]).then(() => {
        if (!cancelled) exit.play();
      });
      return () => {
        cancelled = true;
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader fixed inset-0 z-[100]" aria-hidden="true">
      <div data-pl-green className="absolute inset-0 bg-fe-green" />
      <div data-pl-blue className="absolute inset-0 bg-fe-blue" />
      <div data-pl-white className="absolute inset-0 flex items-center justify-center bg-white">
        <div data-pl-content className="flex flex-col items-center">
          <svg viewBox="0 0 223 156" className="h-20 w-auto overflow-visible sm:h-24" aria-hidden="true">
            <path data-pl-f d={FE_F_PATH} fill="#1B78B3" />
            <path data-pl-e d={FE_E_PATH} fill="#239847" />
          </svg>
          <div data-pl-meta className="mt-8 w-56 text-center">
            <div className="h-px w-full bg-line">
              <div data-pl-bar className="h-px w-full origin-left bg-ink" />
            </div>
            <div className="mt-3 flex items-baseline justify-between text-[0.75rem] text-muted">
              <span>Financial Market Specialists</span>
              <span data-pl-count className="num font-medium text-ink">
                000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
