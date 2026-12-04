import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Native <details> accordion: keyboard and screen-reader accessible, works without JavaScript. */
export function AccordionItem({
  title,
  children,
  defaultOpen,
  meta,
  className,
  id,
  index,
  name,
}: {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  meta?: ReactNode;
  className?: string;
  id?: string;
  /** Shows a number before the title (FAQ style). */
  index?: number;
  /** Items sharing a name behave as an exclusive group (one open at a time). */
  name?: string;
}) {
  return (
    <details id={id} name={name} open={defaultOpen} className={cn("group border-b border-line", className)}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left [&::-webkit-details-marker]:hidden">
        <span className="flex items-baseline gap-3 text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-fe-blue sm:text-base">
          {index !== undefined && <span className="num shrink-0 text-[0.875rem] text-muted">{index}.</span>}
          {title}
        </span>
        <span className="flex shrink-0 items-center gap-4">
          {meta && <span className="hidden text-[0.8125rem] text-muted sm:inline">{meta}</span>}
          <span className="grid size-8 place-items-center rounded-full bg-fe-blue-50 text-fe-blue transition-colors duration-300 group-open:bg-fe-blue group-open:text-white">
            <Plus aria-hidden="true" className="size-4 transition-transform duration-300 group-open:rotate-45" />
          </span>
        </span>
      </summary>
      <div className={cn("pb-5 text-[0.9rem] leading-relaxed text-body", index !== undefined && "sm:pl-7")}>{children}</div>
    </details>
  );
}
