"use client";

import { useEffect, useRef } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { usePathname } from "next/navigation";
import { pagesIn, type PageGroup } from "@/lib/pages";
import { cn } from "@/lib/utils";
import { PageIcon } from "./PageIcon";

/** Pill navigation between pages of one section (e.g. PMS), with the current page highlighted. */
export function SubNav({ group, label, labels }: { group: PageGroup; label: string; labels?: Record<string, string> }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const items = pagesIn(group);

  useEffect(() => {
    const list = listRef.current;
    const cur = list?.querySelector<HTMLElement>("[aria-current='page']");
    if (list && cur && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: cur.offsetLeft - (list.clientWidth - cur.offsetWidth) / 2 });
    }
  }, [pathname]);

  return (
    <nav aria-label={label} className="sticky top-[4.5rem] z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <ul ref={listRef} className="no-scrollbar container-fe flex gap-1.5 overflow-x-auto py-2.5">
        {items.map((p) => {
          const active = pathname === p.href;
          return (
            <li key={p.href} className="shrink-0">
              <SmartLink
                href={p.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors",
                  active ? "bg-fe-blue text-white shadow-[0_8px_18px_-10px_rgba(27,120,179,0.9)]" : "text-body hover:bg-fe-blue-50 hover:text-fe-blue",
                )}
              >
                <PageIcon icon={p.icon} className="size-3.5" />
                {labels?.[p.href] ?? p.title}
              </SmartLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
