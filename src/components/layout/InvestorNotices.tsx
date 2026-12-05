"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, ShieldCheck, X } from "lucide-react";
import { getLenis } from "@/components/motion/SmoothScroll";
import { accountOpeningNote, attentionInvestors, optionsPrecautions, sebiInvestingSimple } from "@/lib/site";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "fe:open-notices";
const SEEN_KEY = "fe-notices-seen";

/** Opens the investor notices popup from anywhere on the site. */
export function OpenNoticesButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={cn("cursor-pointer", className)}>
      {children}
    </button>
  );
}

/**
 * “Attention investors”, options precautions and SEBI’s investor message in a modal dialog.
 * Opens once per browser session after the intro, and again whenever a visitor asks for it.
 * Uses the native <dialog> element, so focus stays inside, Escape closes it and focus returns afterwards.
 */
export function InvestorNoticesDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => {
    const d = ref.current;
    if (!d || d.open) return;
    d.showModal();
    getLenis()?.stop();
    // Shown once per session, even if the visitor navigates away without closing it.
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }, []);

  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      getLenis()?.start();
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
    };
    d.addEventListener("close", onClose);
    window.addEventListener(OPEN_EVENT, open);

    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN_KEY);
    } catch {}
    // Open on the visitor's first scroll or pointer interaction rather than on load, so a modal never
    // greets keyboard and screen-reader users before they reach "Skip to main content" (WCAG 2.4.1).
    let timer: number | undefined;
    const trigger = () => {
      detach();
      timer = window.setTimeout(open, 600);
    };
    const onScroll = () => {
      if (window.scrollY > 240) trigger();
    };
    const detach = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", trigger);
    };
    const arm = () => {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointerdown", trigger, { once: true });
    };
    if (!seen) {
      if (window.__feIntroDone) arm();
      else window.addEventListener("fe:intro-done", arm, { once: true });
    }

    return () => {
      d.removeEventListener("close", onClose);
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener("fe:intro-done", arm);
      detach();
      window.clearTimeout(timer);
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="notices-title"
      aria-describedby="notices-desc"
      // A click on the backdrop lands on the <dialog> element itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="notices-dialog m-auto w-[min(62rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border border-line bg-white p-0 text-body shadow-[0_40px_100px_-30px_rgba(15,28,43,0.55)] backdrop:bg-ink/55 backdrop:backdrop-blur-[3px]"
    >
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-line bg-gradient-to-r from-fe-blue-50 via-white to-fe-green-50 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3.5">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-fe-blue shadow-card ring-1 ring-line">
              <ShieldCheck className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <h2 id="notices-title" className="text-[1.125rem] font-semibold leading-tight sm:text-[1.3rem]">
                Important information for <span className="text-fe-blue">investors</span>
              </h2>
              <p id="notices-desc" className="mt-0.5 hidden text-[0.78rem] text-muted sm:block">
                Issued in the interest of investors, as required by the exchanges and depositories.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close investor notices"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-muted transition-colors hover:border-fe-blue hover:text-fe-blue"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </header>

        <div
          // Focusable so keyboard users can scroll the notices (WCAG 2.1.1).
          tabIndex={0}
          role="region"
          aria-label="Investor notices"
          className="min-h-0 flex-1 overflow-y-auto px-5 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fe-blue/50 sm:px-7 sm:py-6"
          data-lenis-prevent
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
            <section aria-labelledby="attention-investors">
              <h3 id="attention-investors" className="flex items-center gap-2 text-[0.9375rem] font-semibold">
                <AlertTriangle aria-hidden="true" className="size-4 text-amber-600" /> Attention investors
              </h3>
              <ul className="mt-3 space-y-2.5">
                {[...attentionInvestors, accountOpeningNote].map((t) => (
                  <li key={t.slice(0, 32)} className="flex gap-2.5 text-[0.8125rem] leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-fe-blue" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>

            <div className="space-y-5">
              <section aria-labelledby="options-precautions" className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
                <h3 id="options-precautions" className="text-[0.9375rem] font-semibold">
                  Precautions for clients dealing in options
                </h3>
                <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">{optionsPrecautions.intro}</p>
                <ol className="mt-2.5 space-y-2 text-[0.8125rem] leading-relaxed">
                  {optionsPrecautions.points.map((p, i) => (
                    <li key={p} className="flex gap-2">
                      <span className="font-semibold text-ink">{String.fromCharCode(97 + i)})</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="sebi-simple" className="rounded-2xl bg-sky p-4 sm:p-5">
                <h3 id="sebi-simple" className="text-[0.9375rem] font-semibold">
                  SEBI presents: <span className="text-fe-blue">Samajh Se Investing Simple</span>
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {sebiInvestingSimple.map((s, i) => (
                    <li key={s} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[0.8125rem] font-medium text-ink">
                      <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-fe-blue-50 text-[0.72rem] font-semibold text-fe-blue">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>

        <footer className="flex flex-col-reverse items-stretch gap-3 border-t border-line bg-mist px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <Link href="/advisory" onClick={close} className="text-center text-[0.8125rem] font-semibold text-fe-blue hover:text-fe-blue-dark sm:text-left">
            Advisory for investors and notices
          </Link>
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-fe-blue px-7 text-[0.875rem] font-medium text-white shadow-[0_8px_20px_-10px_rgba(27,120,179,0.7)] transition-colors hover:bg-fe-blue-dark"
          >
            I have read and understood
          </button>
        </footer>
      </div>
    </dialog>
  );
}
