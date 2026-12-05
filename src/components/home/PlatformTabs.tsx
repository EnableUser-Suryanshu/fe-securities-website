"use client";

import { useRef } from "react";
import { linkName } from "@/lib/link-names";
import { Apple, ArrowUpRight, Globe, Monitor, Phone, Smartphone } from "lucide-react";
import { PhoneVisual } from "@/components/three/LazyScenes";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { SmartLink } from "@/components/ui/SmartLink";
import { contact, links, platforms } from "@/lib/site";

const ICONS = { web: Globe, ios: Apple, android: Smartphone, exe: Monitor, call: Phone } as const;

const details: Record<(typeof platforms)[number]["id"], string[]> = {
  web: ["Nothing to download or install", "Opens at webtrade.fesecurities.in"],
  ios: ["FESECU on the App Store", "For iPhone"],
  android: ["FE Securities trading app on Google Play", "For Android phones"],
  exe: ["Desktop terminal for Windows", "Mac users can use the web or mobile apps"],
  call: [`Landlines ${contact.landlineDisplay}`, `Mobile ${contact.mobile}`, contact.hours],
};

/** Pill tabs for the five ways to trade; the 3D phone turns to face each choice. */
export function PlatformTabs() {
  const progress = useRef(0);

  const tabs: TabItem[] = platforms.map((p) => {
    const Icon = ICONS[p.id];
    return {
      id: `platform-${p.id}`,
      label: p.name,
      icon: <Icon />,
      content: (
        <div className="max-w-xl lg:min-h-[25rem] lg:pt-6">
          <h3 className="text-[1.375rem] font-semibold text-ink">{p.name}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{p.description}</p>
          <ul className="mt-5 space-y-2">
            {details[p.id].map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[0.875rem] text-ink">
                <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-fe-green" />
                <span className="num">{d}</span>
              </li>
            ))}
          </ul>
          <SmartLink
            href={p.href}
            className="group mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-fe-blue underline decoration-fe-blue/30 underline-offset-4 hover:decoration-fe-blue"
          >
            <span className="num">{p.cta}</span>
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </SmartLink>

          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-3 pr-4 shadow-card">
            <span className="pl-1 text-[0.8125rem] font-medium text-ink">Download our app</span>
            <a
              href={links.iosApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${linkName(links.iosApp)} (opens in a new tab)`}
              className="flex items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-white transition-colors hover:bg-fe-blue-dark"
            >
              <Apple aria-hidden="true" className="size-4" />
              <span className="text-left text-[0.625rem] leading-tight">
                Download on the{" "}
                <span className="block text-[0.8125rem] font-semibold">App Store</span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={links.androidApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${linkName(links.androidApp)} (opens in a new tab)`}
              className="flex items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-white transition-colors hover:bg-fe-blue-dark"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                <path fill="#34A853" d="M3.6 1.8 13.4 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
                <path fill="#FBBC04" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.8-.5.8-1.7 0-2.2l-3.9-2.4Z" />
                <path fill="#4285F4" d="M3.6 1.8c.3-.2.8-.2 1.2 0l12 6.8-3.4 3.4L3.6 1.8Z" />
                <path fill="#EA4335" d="M13.4 12l3.4 3.4-12 6.8c-.4.2-.9.2-1.2 0L13.4 12Z" />
              </svg>
              <span className="text-left text-[0.625rem] leading-tight">
                Get it on{" "}
                <span className="block text-[0.8125rem] font-semibold">Google Play</span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      ),
    };
  });

  return (
    <div className="relative">
      <Tabs
        tabs={tabs}
        label="Trading platforms"
        onChange={(_, i) => {
          progress.current = i / (platforms.length - 1);
        }}
        panelClassName="lg:w-1/2"
      />
      <div className="relative mx-auto mt-6 h-[360px] max-w-md sm:h-[400px] lg:absolute lg:right-0 lg:top-[3.75rem] lg:mt-0 lg:h-[27rem] lg:w-1/2 lg:max-w-none">
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square h-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-fe-blue-50 via-white to-fe-green-50 ring-1 ring-fe-blue-100 sm:h-[88%]" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square h-[86%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-fe-blue-200/70 sm:h-full">
          <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fe-blue" />
          <span className="absolute bottom-[12%] left-[6%] size-2 rounded-full bg-fe-green" />
        </div>
        <PhoneVisual progress={progress} />
      </div>
    </div>
  );
}
