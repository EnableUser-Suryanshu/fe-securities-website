import type { MonthlyReport } from "@/lib/investor";
import { cn } from "@/lib/utils";
import { linkName } from "@/lib/link-names";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Calendar heatmap of published monthly complaint reports: one square per month,
 * filled where a report is published (click to open it). Squares pop in when scrolled into view.
 */
export function ReportCalendar({
  data,
  title,
  tone = "blue",
}: {
  data: { year: string; reports: MonthlyReport[] }[];
  title: string;
  tone?: "blue" | "green";
}) {
  const total = data.reduce((n, y) => n + y.reports.length, 0);
  const fill = tone === "blue" ? "bg-fe-blue hover:bg-ink" : "bg-fe-green hover:bg-ink";

  return (
    <figure className="min-w-0">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="font-semibold text-ink">{title}</span>
        <span className="num text-[0.875rem] text-muted">{total} monthly reports</span>
      </figcaption>
      <div className="mt-5 pb-2" data-pop-group>
        <div className="grid grid-cols-[2.75rem_repeat(12,minmax(0,1fr))] gap-1 sm:grid-cols-[3.25rem_repeat(12,minmax(0,1fr))] sm:gap-1.5">
          <span />
          {MONTHS.map((m) => (
            <span key={m} aria-hidden="true" className="text-center text-[0.6875rem] font-medium text-muted">
              {m[0]}
            </span>
          ))}
          {data.map((y) => (
            <div key={y.year} className="contents">
              <span className="num self-center text-[0.8125rem] font-medium text-ink">{y.year}</span>
              {MONTHS.map((m, mi) => {
                const r = y.reports.find((x) => x.label === m);
                return r ? (
                  <a
                    key={m}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-pop
                    data-cursor="Open"
                    title={`${FULL[mi]} ${y.year}`}
                    className={cn("aspect-square rounded-[4px] transition-[background-color,transform] duration-300 hover:scale-110", fill)}
                  >
                    <span className="sr-only">
                      {linkName(r.href) ?? `${FULL[mi]} ${y.year} report`} (opens in a new tab)
                    </span>
                  </a>
                ) : (
                  <span key={m} data-pop aria-hidden="true" className="aspect-square rounded-[4px] bg-mist-2" />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 flex items-center gap-4 text-[0.75rem] text-muted" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5">
          <span className={cn("size-2.5 rounded-[2px]", tone === "blue" ? "bg-fe-blue" : "bg-fe-green")} /> Report published
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-[2px] bg-mist-2" /> Not listed
        </span>
      </p>
    </figure>
  );
}
