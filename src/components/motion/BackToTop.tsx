"use client";

import { ArrowUp } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { getLenis } from "./SmoothScroll";

export function BackToTop() {
  return (
    <Magnetic strength={0.4}>
      <button
        type="button"
        onClick={() => {
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(0, { duration: 1.6 });
          else window.scrollTo({ top: 0, behavior: "smooth" });
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
        className="group grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-fe-blue shadow-card transition-colors hover:border-fe-blue hover:bg-fe-blue hover:text-white"
        aria-label="Back to top"
      >
        <ArrowUp aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-1" />
      </button>
    </Magnetic>
  );
}
