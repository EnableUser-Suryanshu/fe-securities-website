"use client";

import { useEffect, useState } from "react";
import { Apple, Globe, Landmark, Monitor, Pause, Phone, Play, ShieldCheck, Smartphone, Vault } from "lucide-react";
import { VoxelVisual } from "@/components/three/LazyScenes";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { Laurel } from "@/components/ui/Laurel";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

const WORDS = ["Equities", "Derivatives", "IPOs", "Gold Bonds", "PMS"];

/** The real ways to trade with FE Securities, shown orbiting the logo. */
const outer = [
  { label: "Web trading", icon: Globe, angle: -50 },
  { label: "Call & trade", icon: Phone, angle: 70 },
  { label: "Windows terminal", icon: Monitor, angle: 190 },
];
const inner = [
  { label: "iOS app", icon: Apple, angle: 20 },
  { label: "Android app", icon: Smartphone, angle: 200 },
];

const badges = [
  { icon: Landmark, text: "NSE & BSE member" },
  { icon: Vault, text: "CDSL DP" },
  { icon: ShieldCheck, text: "SEBI registered PMS" },
];

function Chip({ label, icon: Icon, angle, counter }: { label: string; icon: typeof Globe; angle: number; counter: string }) {
  return (
    <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${angle}deg) translateX(var(--r)) rotate(${-angle}deg)` }}>
      <div className={cn("-translate-x-1/2 -translate-y-1/2", counter)}>
        <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white/95 py-1.5 pl-1.5 pr-3.5 text-[0.78rem] font-medium text-ink shadow-card">
          <span className="grid size-6 place-items-center rounded-full bg-fe-blue-50 text-fe-blue">
            <Icon className="size-3.5" strokeWidth={2} />
          </span>
          <span className="hidden sm:inline">{label}</span>
        </span>
      </div>
    </div>
  );
}

export function HomeHero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => window.clearTimeout(id);
  }, [i, paused]);

  return (
    <section
      aria-labelledby="hero-title"
      data-motion={paused ? "paused" : "running"}
      className="relative overflow-hidden bg-gradient-to-b from-sky via-white to-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 size-[36rem] rounded-full bg-fe-green-50/80 blur-3xl" />
      <div className="container-fe relative grid items-center gap-6 pb-12 pt-10 lg:min-h-[min(40rem,calc(100svh-7rem))] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-16 lg:pt-6">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="size-1.5 rounded-full bg-fe-green" /> Financial Market Specialists since 1995
          </p>
          <h1
            id="hero-title"
            aria-label="Trading and investing in equities, derivatives, IPOs, Sovereign Gold Bonds and PMS"
            className="mt-5 text-[2.5rem] font-normal leading-[1.12] text-ink sm:text-[3.25rem] xl:text-[3.6rem]"
            data-reveal
          >
            <span aria-hidden="true">
              Trading &amp; Investing in
              <br />
              <span className="rotator font-semibold text-fe-green">
                {WORDS.map((w, n) => (
                  <span key={w} data-state={n === i ? "active" : n === (i - 1 + WORDS.length) % WORDS.length ? "after" : "before"}>
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-body sm:text-base" data-reveal>
            A New Delhi stock broker on the <strong className="font-semibold text-ink">NSE and BSE</strong>, a{" "}
            <strong className="font-semibold text-ink">CDSL depository participant</strong> and a{" "}
            <strong className="font-semibold text-ink">SEBI registered portfolio manager</strong>. Trade on the web, on your phone, on a
            desktop terminal, or simply call our desk.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3" data-reveal>
            <Magnetic>
              <ButtonLink href={links.openAccount} icon="none" className="min-h-12 px-7">
                Open an account
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/services" variant="secondary" icon="arrow" className="min-h-12">
              Products &amp; Services
            </ButtonLink>
          </div>
          <p className="mt-3 text-[0.75rem] text-muted" data-reveal>
            Demat &amp; trading account opening: no charges. Individual CDSL demat annual maintenance: Rs. 250 + GST.
          </p>

          <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" data-pop-group>
            <li data-pop className="relative grid size-16 place-items-center">
              <Laurel className="absolute inset-0 size-full" />
              <span className="num relative text-center text-[0.8125rem] font-bold leading-none text-[#6e5512]">
                1995
                <span className="block text-[0.5625rem] font-semibold uppercase tracking-wider">Est.</span>
              </span>
            </li>
            {badges.map((b) => (
              <li key={b.text} data-pop className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
                <span className="grid size-8 place-items-center rounded-full bg-white text-fe-blue shadow-card ring-1 ring-line">
                  <b.icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </span>
                {b.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Orbit: 3D FE logo with the ways to trade circling it */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem] [container-type:inline-size]">
          <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-gradient-to-br from-fe-blue-50 via-white to-fe-green-50" />
          <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-fe-blue-100" />
          <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-dashed border-fe-blue-200" />

          <div className="absolute inset-[24%]">
            <VoxelVisual preset="fe" />
          </div>

          <div aria-hidden="true" className="absolute inset-0 animate-orbit [--r:44cqw]">
            <span className="absolute left-[50%] top-[6%] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fe-blue" />
            <span className="absolute bottom-[20%] right-[8%] size-2 rounded-full bg-fe-green" />
            {outer.map((c) => (
              <Chip key={c.label} {...c} counter="animate-orbit-reverse" />
            ))}
          </div>
          <div aria-hidden="true" className="absolute inset-0 animate-orbit-fast [--r:28cqw]">
            <span className="absolute left-[22%] top-[50%] size-2 rounded-full bg-fe-green" />
            {inner.map((c) => (
              <Chip key={c.label} {...c} counter="animate-orbit-fast-reverse" />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="absolute bottom-1 right-1 flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white/90 px-3 py-1.5 text-[0.75rem] font-medium text-muted shadow-card hover:text-fe-blue"
          >
            {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
            {paused ? "Play animation" : "Pause animation"}
          </button>
        </div>
      </div>
    </section>
  );
}
