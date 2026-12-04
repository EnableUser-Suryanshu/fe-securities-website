"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ListTree } from "lucide-react";
import { getLenis } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/utils";

/**
 * “On this page” navigation for long documents: highlights the section being read,
 * slides an indicator to it, and shows reading progress as a ring.
 */
export function DocToc({ items, articleId }: { items: { id: string; title: string }[]; articleId: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const article = document.getElementById(articleId);
    const onScroll = () => {
      if (!article) return;
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.25) / Math.max(total, 1))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items, articleId]);

  useEffect(() => {
    const li = listRef.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`);
    if (li && barRef.current) {
      barRef.current.style.transform = `translateY(${li.offsetTop}px)`;
      barRef.current.style.height = `${li.offsetHeight}px`;
    }
  }, [active]);

  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -100 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(history.state, "", `#${id}`);
  };

  const C = 2 * Math.PI * 15;
  const list = (
    <ol ref={listRef} className="relative space-y-0.5 border-l border-line">
      <span
        ref={barRef}
        aria-hidden="true"
        className="absolute -left-px top-0 w-0.5 rounded-full bg-fe-blue transition-[transform,height] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]"
      />
      {items.map((i) => (
        <li key={i.id} data-toc={i.id}>
          <a
            href={`#${i.id}`}
            onClick={go(i.id)}
            aria-current={active === i.id ? "location" : undefined}
            className={cn(
              "block py-1.5 pl-4 text-[0.8125rem] leading-snug transition-colors",
              active === i.id ? "font-medium text-fe-blue" : "text-muted hover:text-ink",
            )}
          >
            {i.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Desktop: sticky list with reading progress */}
      <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
        <div className="mb-4 flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="size-9 -rotate-90" aria-hidden="true">
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-line)" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="var(--color-fe-blue)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-200"
            />
          </svg>
          <div>
            <p className="text-[0.8125rem] font-semibold text-ink">On this page</p>
            <p className="num text-[0.72rem] text-muted">{Math.round(progress * 100)}% read</p>
          </div>
        </div>
        {list}
      </nav>

      {/* Mobile: collapsible */}
      <details className="group rounded-2xl border border-line bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[0.875rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <ListTree aria-hidden="true" className="size-4 text-fe-blue" /> On this page
          </span>
          <ChevronDown aria-hidden="true" className="size-4 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-4 pb-4">{list}</div>
      </details>
    </>
  );
}
