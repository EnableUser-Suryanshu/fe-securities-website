"use client";

import { useEffect, useState } from "react";
import { Megaphone, Pause, Play, X } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Short forms of the official “Attention investors” notices; full text is in the footer. */
const messages = [
  { text: "Pay 20% upfront margin of the transaction value to trade in the cash market segment.", cta: "Read notices", href: "/notices" },
  { text: "KYC is a one-time exercise while dealing in securities markets.", cta: "Verify your KYC", href: "/kyc-validation" },
  { text: "Update your mobile number with your Depository Participant to receive CDSL alerts the same day.", cta: "Learn more", href: "/notices" },
  { text: "No need to issue cheques while subscribing to an IPO.", cta: "Apply for an IPO", href: "/services/ipo" },
  { text: "Open your demat and trading account online with e-KYC.", cta: "Open an account", href: links.openAccount },
];

const INTERVAL = 6000;

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (paused || hover || closed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % messages.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, hover, closed]);

  if (closed) return null;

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
