"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/utils";

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Extra URL hashes that should open this tab (e.g. old section anchors). */
  aliases?: string[];
  content: ReactNode;
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
 * - Without JavaScript every panel is shown one after another (see globals.css).
 * - URL hashes matching a tab id or alias open that tab, so links like
 *   /investor-information#advisory keep working.
 */
export function Tabs({
  tabs,
  label,
  variant = "pills",
  className,
  listClassName,
  panelClassName,
  onChange,
  align = "center",
}: {
  tabs: TabItem[];
  label: string;
  variant?: "pills" | "side";
  className?: string;
  listClassName?: string;
  panelClassName?: string;
  onChange?: (id: string, index: number) => void;
  align?: "center" | "left";
}) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  const select = useCallback((i: number) => {
    setActive(i);
    onChangeRef.current?.(tabs[i].id, i);
    // Newly shown panels change the page height: re-measure scroll-driven effects.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [tabs]);

  // Keep the active tab visible in a horizontally scrolling tab row, and move the pill thumb.
  useIsoLayoutEffect(() => {
    const btn = btnRefs.current[active];
    const list = listRef.current;
    if (!btn || !list) return;
    const place = () => {
      if (thumbRef.current) {
        thumbRef.current.style.width = `${btn.offsetWidth}px`;
        thumbRef.current.style.height = `${btn.offsetHeight}px`;
        thumbRef.current.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
        thumbRef.current.style.opacity = "1";
      }
    };
    place();
    if (list.scrollWidth > list.clientWidth) {
      const left = btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
      list.scrollTo({ left, behavior: "smooth" });
    }
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  // Open the tab named in the URL hash (on load, on hashchange and on same-page link clicks).
  useEffect(() => {
    const indexFor = (hash: string) => {
      const h = decodeURIComponent(hash.replace(/^#/, ""));
      if (!h) return -1;
      return tabs.findIndex((t) => t.id === h || t.aliases?.includes(h));
    };
    const open = (hash: string, scroll: boolean) => {
      const i = indexFor(hash);
      if (i < 0) return;
      select(i);
      if (scroll && rootRef.current) {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(rootRef.current, { offset: -110 });
        else rootRef.current.scrollIntoView({ block: "start" });
      }
    };
    open(window.location.hash, false);
    // The browser's own jump to the hash can be lost while the page hydrates; make sure the tabs end up in view.
    const settle = window.setTimeout(() => {
      const top = rootRef.current?.getBoundingClientRect().top ?? 0;
      if (indexFor(window.location.hash) >= 0 && (top < 0 || top > window.innerHeight * 0.5)) open(window.location.hash, true);
    }, 150);
    const onHash = () => open(window.location.hash, true);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname) return;
      if (indexFor(url.hash) >= 0) window.setTimeout(() => open(url.hash, true), 0);
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [tabs, select]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = tabs.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    btnRefs.current[next]?.focus();
  };

  const side = variant === "side";

  return (
    <div
      ref={rootRef}
      className={cn("relative", side && "grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10", className)}
    >
      {/* Scroll targets for old section anchors */}
      {tabs.flatMap((t) => [t.id, ...(t.aliases ?? [])]).map((h) => (
        <span key={h} id={h} aria-hidden="true" className="pointer-events-none absolute -top-28 left-0 h-px w-px" />
      ))}

      <div className={cn(!side && (align === "center" ? "flex justify-center" : "flex"), side && "min-w-0")}>
        <div
          ref={listRef}
          role="tablist"
          aria-label={label}
          aria-orientation={side ? "vertical" : "horizontal"}
          className={cn(
            "no-scrollbar relative flex max-w-full gap-2 overflow-x-auto",
            side
              ? "rounded-2xl border border-line bg-white p-2 lg:flex-col lg:overflow-visible lg:p-2.5"
              : "rounded-full border border-line bg-white p-1.5 shadow-card",
            listClassName,
          )}
        >
          {!side && (
            <span
              ref={thumbRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-fe-blue opacity-0 shadow-[0_8px_18px_-10px_rgba(27,120,179,0.9)] transition-[transform,width,height] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]"
            />
          )}
          {tabs.map((t, i) => {
            const selected = i === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                id={`${uid}-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${uid}-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={onKeyDown}
                className={cn(
                  "relative z-[1] flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left text-[0.875rem] font-medium transition-colors duration-300",
                  side
                    ? cn(
                        "rounded-xl px-3.5 py-2.5 lg:w-full lg:whitespace-normal",
                        selected ? "bg-fe-blue text-white shadow-[0_8px_18px_-10px_rgba(27,120,179,0.9)]" : "text-body hover:bg-mist hover:text-ink",
                      )
                    : cn("rounded-full px-4 py-2 sm:px-5", selected ? "text-white" : "text-body hover:text-fe-blue"),
                )}
              >
                {t.icon && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid shrink-0 place-items-center transition-colors [&_svg]:size-[1.1rem]",
                      side && cn("size-8 rounded-lg", selected ? "bg-white/15 text-white" : "bg-fe-blue-50 text-fe-blue"),
                    )}
                  >
                    {t.icon}
                  </span>
                )}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={cn("min-w-0", !side && "mt-8 sm:mt-10")}>
        {tabs.map((t, i) => (
          <div
            key={t.id}
            id={`${uid}-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-${t.id}`}
            tabIndex={0}
            data-tabpanel
            data-state={i === active ? "active" : "inactive"}
            className={cn("outline-none focus-visible:ring-2 focus-visible:ring-fe-blue/40 rounded-2xl", panelClassName)}
          >
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
