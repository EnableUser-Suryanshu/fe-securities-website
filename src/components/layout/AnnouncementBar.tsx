"use client";

import { useEffect, useState } from "react";
import { Megaphone, Pause, Play, X } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

export type Announcement = { text: string; cta: string; href: string };

/** `messages` are the short notices from the admin panel (see `announcements` in lib/investor). */
export function AnnouncementBar({ messages }: { messages: Announcement[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (paused || hover || closed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % messages.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, hover, closed, messages.length]);

  // With every announcement removed in the admin panel, the bar is not shown at all.
  if (closed || messages.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Investor announcements"
      className="announce relative z-[51] border-b border-fe-blue-100 bg-gradient-to-r from-fe-blue-50 via-white to-fe-green-50 text-[0.8125rem]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHover(false);
      }}
    >
      <div className="container-fe flex min-h-10 items-center gap-3 py-1.5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume rotating announcements" : "Pause rotating announcements"}
          className="hidden size-7 shrink-0 cursor-pointer place-items-center rounded-full text-fe-blue hover:bg-white sm:grid"
        >
          {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
        </button>

        <div className="relative min-w-0 flex-1 text-center">
          {messages.map((m, n) => (
            <p
              key={m.text}
              hidden={n !== i}
              className="animate-[panel-in_0.5s_ease_both] leading-snug text-ink"
            >
              <Megaphone aria-hidden="true" className="mr-1.5 inline size-3.5 -translate-y-px text-fe-green" />
              {m.text}{" "}
              <SmartLink href={m.href} className="whitespace-nowrap font-semibold text-fe-blue underline underline-offset-2 hover:text-fe-blue-dark">
                {m.cta}
              </SmartLink>
            </p>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-1 md:flex" role="group" aria-label="Choose announcement">
          {messages.map((m, n) => (
            <button
              key={m.text}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Announcement ${n + 1} of ${messages.length}`}
              aria-current={n === i ? "true" : undefined}
              className="grid size-5 cursor-pointer place-items-center"
            >
              <span className={cn("block h-1.5 rounded-full transition-all duration-300", n === i ? "w-4 bg-fe-blue" : "w-1.5 bg-fe-blue-200")} />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setClosed(true);
            try {
              sessionStorage.setItem("fe-bar-closed", "1");
            } catch {}
            document.documentElement.classList.add("bar-closed");
          }}
          aria-label="Close announcements"
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-white hover:text-ink"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
