import type { ReactNode } from "react";
import { Check, Eye, Target, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Linkify } from "./RichContent";
import { cn } from "@/lib/utils";

/** A titled block inside a long page (left-aligned heading, optional description). */
export function Block({
  id,
  title,
  accent,
  description,
  children,
  className,
}: {
  id: string;
  title: string;
  accent?: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-32", className)}>
      <SectionHeading id={`${id}-title`} align="left" size="sm" title={title} accent={accent} description={description} />
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Vision (colour card) beside a numbered mission list. */
export function VisionMission({ vision, mission, tone = "green" }: { vision: string; mission: readonly string[]; tone?: "green" | "blue" }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl p-7 text-white sm:p-8",
          tone === "green" ? "bg-gradient-to-br from-fe-green to-fe-green-dark" : "bg-gradient-to-br from-fe-blue to-fe-blue-dark",
        )}
        data-reveal
      >
        <span className="grid size-11 place-items-center rounded-2xl bg-white/15">
          <Eye aria-hidden="true" className="size-5" />
        </span>
        <h3 className="mt-4 text-[0.8125rem] font-semibold uppercase tracking-wide text-white/90">Vision</h3>
        <p className="mt-2 text-[1.15rem] font-light leading-snug sm:text-[1.3rem]">{vision}</p>
        <svg viewBox="0 0 223 156" aria-hidden="true" className="absolute -bottom-6 -right-6 h-24 w-auto opacity-10">
          <path d="M0 0H111V30H38V66H96V95H38V156H0Z" fill="#fff" />
          <path d="M111 0H223V30H148V62H207V95H148V126H223V156H111Z" fill="#fff" />
        </svg>
      </div>
      <div className="card p-7 sm:p-8" data-reveal>
        <span className="grid size-11 place-items-center rounded-2xl bg-fe-blue-50 text-fe-blue">
          <Target aria-hidden="true" className="size-5" />
        </span>
        <h3 className="mt-4 text-[0.8125rem] font-semibold uppercase tracking-wide text-muted">Mission</h3>
        <ol className="mt-3 space-y-2.5">
          {mission.map((m, i) => (
            <li key={m} className="flex gap-3 text-[0.875rem] leading-relaxed text-body">
              <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-fe-blue-50 text-[0.72rem] font-semibold text-fe-blue">
                {i + 1}
              </span>
              {m}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Numbered cards in a grid; pops in when scrolled into view. */
export function NumberedGrid({ items, cols = 3, tone = "blue" }: { items: readonly string[]; cols?: 2 | 3; tone?: "blue" | "green" }) {
  return (
    <ol className={cn("grid gap-3 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")} data-pop-group>
      {items.map((t, i) => (
        <li
          key={t}
          data-pop
          className="group flex gap-3 rounded-2xl border border-line bg-white p-4 text-[0.8125rem] leading-relaxed text-body transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-lift"
        >
          <span
            className={cn(
              "num grid size-7 shrink-0 place-items-center rounded-full text-[0.72rem] font-semibold transition-colors duration-300",
              tone === "green"
                ? "bg-fe-green-50 text-fe-green-dark group-hover:bg-fe-green group-hover:text-white"
                : "bg-fe-blue-50 text-fe-blue group-hover:bg-fe-blue group-hover:text-white",
            )}
          >
            {i + 1}
          </span>
          <span>
            <Linkify text={t} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Check-mark list in a grid. */
export function CheckGrid({ items, cols = 2 }: { items: readonly string[]; cols?: 2 | 3 }) {
  return (
    <ul className={cn("grid gap-2.5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")} data-pop-group>
      {items.map((t) => (
        <li key={t} data-pop className="flex items-start gap-2.5 rounded-xl bg-sky px-3.5 py-3 text-[0.8125rem] leading-relaxed text-ink">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fe-green" strokeWidth={2.5} />
          <span>
            <Linkify text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Activities with expected timelines, on a rail that draws itself while scrolling. */
export function TimelineList({ items, label }: { items: readonly { activity: string; timeline: string }[]; label: string }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute bottom-4 left-[0.95rem] top-4 w-px bg-line-strong">
        <div data-draw-y className="h-full w-px origin-top bg-gradient-to-b from-fe-blue to-fe-green" />
      </div>
      <ol aria-label={label} className="space-y-2.5">
        {items.map((t, i) => (
          <li key={t.activity} className="relative grid gap-2 pl-11 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-center sm:gap-5" data-reveal>
            <span className="num absolute left-0 top-2.5 grid size-8 place-items-center rounded-full border-2 border-white bg-fe-blue text-[0.72rem] font-semibold text-white shadow-card sm:top-1/2 sm:-translate-y-1/2">
              {i + 1}
            </span>
            <span className="rounded-2xl bg-white px-4 py-3 text-[0.8125rem] font-medium leading-relaxed text-ink ring-1 ring-line">{t.activity}</span>
            <span className="rounded-2xl bg-fe-green-50 px-4 py-3 text-[0.8125rem] leading-relaxed text-fe-green-dark">{t.timeline}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two-column Do / Don’t comparison. */
export function DoDontTable({ rows }: { rows: readonly { dos: string; donts: string }[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <div className="grid grid-cols-2 border-b border-line text-[0.8125rem] font-semibold">
        <p className="flex items-center gap-2 bg-fe-green-50 px-5 py-3 text-fe-green-dark">
          <Check aria-hidden="true" className="size-4" strokeWidth={2.5} /> Do
        </p>
        <p className="flex items-center gap-2 bg-red-50 px-5 py-3 text-red-700">
          <X aria-hidden="true" className="size-4" strokeWidth={2.5} /> Don’t
        </p>
      </div>
      <ol>
        {rows.map((r, i) => (
          <li key={i} className="grid grid-cols-1 border-b border-line last:border-0 sm:grid-cols-2" data-reveal>
            <p className="flex gap-3 px-5 py-3.5 text-[0.8125rem] leading-relaxed text-body">
              <span className="num shrink-0 font-semibold text-fe-green-dark">{i + 1}.</span>
              <span>
                <span className="sr-only">Do: </span>
                {r.dos}
              </span>
            </p>
            <p className="flex gap-3 border-t border-dashed border-line px-5 py-3.5 text-[0.8125rem] leading-relaxed text-body sm:border-l sm:border-t-0 sm:border-solid">
              <span className="num shrink-0 font-semibold text-red-600">{i + 1}.</span>
              <span>
                <span className="sr-only">Don’t: </span>
                {r.donts}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Connected steps (levels, stages). */
export function StepCards({ steps, cols = 3 }: { steps: readonly { title: string; text: ReactNode; meta?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ol className={cn("relative grid gap-3", cols === 2 && "md:grid-cols-2", cols === 3 && "md:grid-cols-3", cols === 4 && "md:grid-cols-2 xl:grid-cols-4")}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-2xl bg-sky p-5" data-reveal>
          <div className="flex items-center gap-3">
            <span className="num grid size-9 place-items-center rounded-full bg-fe-blue text-[0.875rem] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(27,120,179,0.9)]">
              {i + 1}
            </span>
            {s.meta && <span className="text-[0.75rem] font-semibold text-fe-blue">{s.meta}</span>}
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-fe-blue-200 to-transparent md:block" />
            )}
          </div>
          <p className="mt-3 font-semibold text-ink">{s.title}</p>
          <div className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">{s.text}</div>
        </li>
      ))}
    </ol>
  );
}

/** Big-number “days” cards for service timelines. */
export function DaysGrid({ items }: { items: readonly { activity: string; timeline: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-pop-group>
      {items.map((t) => {
        const m = t.timeline.match(/^(\d+)\s+days?$/i);
        return (
          <li key={t.activity} data-pop className={cn("rounded-2xl border border-line bg-white p-5", !m && "sm:col-span-2")}>
            {m ? (
              <p className="num text-[2.4rem] font-light leading-none text-fe-blue">
                <span data-counter={m[1]}>{m[1]}</span>
                <span className="ml-1 text-[0.9rem] font-medium text-muted">days</span>
              </p>
            ) : (
              <p className="text-[0.8125rem] leading-relaxed text-ink">{t.timeline}</p>
            )}
            <p className="mt-2 text-[0.8125rem] font-medium leading-snug text-ink">{t.activity}</p>
          </li>
        );
      })}
    </ul>
  );
}
