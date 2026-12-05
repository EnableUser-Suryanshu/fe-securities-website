"use client";

import { useDeferredValue, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRight, FileText, Search, X } from "lucide-react";
import type { DocCategory, InvestorDoc } from "@/lib/investor";
import { cn } from "@/lib/utils";
import { SmartLink } from "@/components/ui/SmartLink";

gsap.registerPlugin(Flip);

export function DocumentLibrary({ documents, categories }: { documents: InvestorDoc[]; categories: DocCategory[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DocCategory | "All">("All");
  const deferred = useDeferredValue(query);
  const searchId = useId();
  const resultsId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  // Record where every row is before the list changes, so rows can glide to their new places.
  const capture = () => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flipState.current = Flip.getState(list.children);
  };

  const filtered = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return documents.filter(
      (d) => (category === "All" || d.category === category) && (!q || `${d.title} ${d.category} ${d.type}`.toLowerCase().includes(q)),
    );
  }, [documents, deferred, category]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const state = flipState.current;
    if (!list || !state) return;
    flipState.current = null;
    Flip.from(state, {
      targets: list.children,
      duration: 0.55,
      ease: "power3.inOut",
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.012, ease: "power2.out" }),
    });
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: documents.length };
    for (const d of documents) c[d.category] = (c[d.category] ?? 0) + 1;
    return c;
  }, [documents]);

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor={searchId} className="mb-1.5 block text-[0.8125rem] font-medium text-ink">
          Search {documents.length} documents
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-4 size-4 text-muted" />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => {
            capture();
            setQuery(e.target.value);
          }}
          placeholder="e.g. KYC, PMLA, closure"
          aria-controls={resultsId}
          className="h-11 w-full rounded-full border border-line-strong bg-white pl-11 pr-11 text-[0.875rem] text-ink placeholder:text-muted focus:border-fe-blue focus:outline-none focus:ring-4 focus:ring-fe-blue/15"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              capture();
              setQuery("");
            }}
            className="absolute bottom-1.5 right-1.5 grid size-8 cursor-pointer place-items-center rounded-full text-muted hover:bg-mist hover:text-ink"
            aria-label="Clear search"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      <div role="group" aria-label="Filter by category" className="mt-4 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => {
              capture();
              setCategory(c);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors",
              category === c ? "border-fe-blue bg-fe-blue text-white" : "border-line bg-white text-body hover:border-fe-blue/50 hover:text-fe-blue",
            )}
          >
            {c} <span className={cn("num", category === c ? "text-white/90" : "text-muted")}>({counts[c] ?? 0})</span>
          </button>
        ))}
      </div>

      <p id={resultsId} role="status" aria-live="polite" className="mt-4 text-[0.78rem] text-muted">
        Showing {filtered.length} of {documents.length}
      </p>

      {filtered.length > 0 ? (
        <div
          className="mt-2 max-h-[25rem] overflow-y-auto rounded-2xl border border-line bg-white"
          data-lenis-prevent
          tabIndex={0}
          role="region"
          aria-label="Documents list"
        >
        <ul ref={listRef} className="divide-y divide-line">
          {filtered.map((d) => (
            <li
              key={d.href + d.title}
              data-flip-id={d.href + d.title}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-3 px-4 py-3 transition-colors [--stretch-offset:-3px] [--stretch-radius:0] hover:bg-sky sm:grid-cols-[auto_1fr_11rem_4.5rem]"
            >
              <FileText aria-hidden="true" className="size-4 text-fe-blue" strokeWidth={1.75} />
              <SmartLink href={d.href} data-cursor="Open" className="stretched-link text-[0.875rem] text-ink group-hover:text-fe-blue">
                {d.title}
              </SmartLink>
              <span className="hidden text-[0.75rem] text-muted sm:block">{d.category}</span>
              <span className="inline-flex items-center justify-end gap-1 rounded-full bg-mist px-2 py-0.5 text-[0.6875rem] font-semibold uppercase text-muted group-hover:bg-white group-hover:text-fe-blue">
                {d.type}
                <ArrowUpRight aria-hidden="true" className="size-3" />
              </span>
            </li>
          ))}
        </ul>
        </div>
      ) : (
        <p className="mt-2 rounded-2xl border border-dashed border-fe-blue-200 p-6 text-center text-[0.875rem] text-muted">
          Nothing matches “{query}”. Try another word or category.
        </p>
      )}
    </div>
  );
}
