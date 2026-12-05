"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Declarative scroll motion for server-rendered pages:
 *  [data-reveal]        fade-up when entering the viewport (IntersectionObserver, never left hidden)
 *  [data-split]         words rise out of a mask (see SplitText)
 *  [data-scrub-text]    words fill from grey to ink while scrolling through
 *  [data-counter]       count-up (data-counter-from / data-counter-suffix optional)
 *  [data-svg-draw]      strokes (pathLength=1) draw themselves in
 *  [data-parallax]      scrubbed vertical drift (value = strength); [data-parallax-x] sideways drift
 *  [data-pop-group]     children marked [data-pop] scale in, staggered
 *  [data-draw-x/y]      hairlines that draw as you scroll
 *  [data-stack-card]    sticky cards that recede as the next one slides over
 * Everything is visible without JavaScript and with prefers-reduced-motion.
 */
export function PageAnimations({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const root = scope.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-reveal]"), { opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* Enter-once animations, driven by IntersectionObserver */
        const enter = contextSafe!((el: Element, animate: boolean) => {
          const h = el as HTMLElement;
          if (h.hasAttribute("data-split")) {
            const words = h.querySelectorAll(".w > span");
            if (!animate) return gsap.set(words, { yPercent: 0, y: 0 });
            // y: 0 cancels the pixel offset GSAP parses from the stylesheet's translateY(112%).
            gsap.fromTo(
              words,
              { yPercent: 112, y: 0 },
              { yPercent: 0, y: 0, duration: 1.05, ease: "power4.out", stagger: 0.045, delay: Number(h.dataset.splitDelay ?? 0) },
            );
          } else if (h.hasAttribute("data-counter")) {
            const end = parseFloat(h.dataset.counter || "0");
            const suffix = h.dataset.counterSuffix ?? "";
            const obj = { v: parseFloat(h.dataset.counterFrom || "0") };
            if (!animate) return void (h.textContent = String(end) + suffix);
            gsap.to(obj, {
              v: end,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: () => {
                h.textContent = String(Math.round(obj.v)) + suffix;
              },
            });
          } else if (h.hasAttribute("data-pop-group")) {
            const kids = h.querySelectorAll("[data-pop]");
            if (!animate) return gsap.set(kids, { opacity: 1, scale: 1 });
            gsap.fromTo(
              kids,
              { opacity: 0, scale: 0.6 },
              { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)", stagger: { each: 0.025, from: "start" }, clearProps: "transform" },
            );
          } else if (h.hasAttribute("data-svg-draw")) {
            const paths = h.querySelectorAll("path, circle, line, polyline, rect");
            if (!animate) return gsap.set(paths, { strokeDashoffset: 0 });
            gsap.fromTo(
              paths,
              { strokeDasharray: 1, strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.08 },
            );
          } else {
            if (!animate) return gsap.set(h, { opacity: 1 });
            gsap.fromTo(h, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", clearProps: "transform" });
          }
        });

        const io = new IntersectionObserver(
          (entries) => {
            let i = 0;
            for (const e of entries) {
              if (e.isIntersecting) {
                const el = e.target;
                const delay = i++ * 0.06;
                const run = () => gsap.delayedCall(delay, () => enter(el, true));
                // Wait for the first-visit intro to finish before animating what is on screen.
                if (window.__feIntroDone) run();
                else window.addEventListener("fe:intro-done", run, { once: true });
              } else if (e.boundingClientRect.top < 0) enter(e.target, false);
              else continue;
              io.unobserve(e.target);
            }
          },
          { rootMargin: "0px 0px -7% 0px" },
        );
        q("[data-reveal], [data-split], [data-counter], [data-svg-draw], [data-pop-group]").forEach((el) => io.observe(el));

        /* Scrubbed effects */
        q("[data-scrub-text]").forEach((el: HTMLElement) => {
          gsap.fromTo(
            el.querySelectorAll("[data-scrub-word]"),
            // Fills in from the muted grey (5.4:1 on white) rather than from near-transparent,
            // so the text meets WCAG contrast at every scroll position.
            { color: "#5f6b7d" },
            { color: "#0f1c2b", stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true } },
          );
        });
        q("[data-parallax]").forEach((el: HTMLElement) => {
          const s = parseFloat(el.dataset.parallax || "0.12");
          gsap.fromTo(
            el,
            { yPercent: s * 50 },
            { yPercent: -s * 50, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
        q("[data-parallax-x]").forEach((el: HTMLElement) => {
          // Drift stays on the positive side so text never slides over anything to its left.
          const s = parseFloat(el.dataset.parallaxX || "8");
          const [from, to] = s >= 0 ? [0, s] : [-s, 0];
          gsap.fromTo(
            el,
            { xPercent: from },
            { xPercent: to, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
        q("[data-draw-x]").forEach((el: HTMLElement) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 40%", scrub: 0.6 } },
          );
        });
        q("[data-draw-y]").forEach((el: HTMLElement) => {
          gsap.fromTo(
            el,
            { scaleY: 0, transformOrigin: "center top" },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top 70%", end: "bottom 65%", scrub: 0.6 } },
          );
        });
        const cards = q("[data-stack-card]") as HTMLElement[];
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.93,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 25%", scrub: true },
          });
        });

        // Failsafe: never leave content waiting on an intro that did not run.
        const failsafe = window.setTimeout(() => {
          if (window.__feIntroDone) return;
          window.__feIntroDone = true;
          window.dispatchEvent(new Event("fe:intro-done"));
        }, 3500);

        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh, { once: true });
        return () => {
          io.disconnect();
          window.clearTimeout(failsafe);
          window.removeEventListener("load", refresh);
        };
      });

      return () => mm.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
