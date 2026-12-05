import { SmartLink } from "@/components/ui/SmartLink";
import { ArrowRight } from "lucide-react";
import { pageByHref } from "@/lib/pages";
import { PageIcon } from "./PageIcon";

/** “Keep exploring” cards linking to related pages. */
export function RelatedPages({ hrefs, title = "Keep exploring" }: { hrefs: string[]; title?: string }) {
  const items = hrefs.map(pageByHref).filter(Boolean) as NonNullable<ReturnType<typeof pageByHref>>[];
  return (
    <section aria-labelledby="related-title" className="container-fe pb-16 sm:pb-20">
      <div className="rounded-[1.75rem] bg-sky p-6 sm:p-8">
        <h2 id="related-title" className="text-center text-[1.4rem] font-light sm:text-[1.65rem]">
          {title.split(" ").slice(0, -1).join(" ")} <span className="font-semibold text-fe-blue">{title.split(" ").slice(-1)}</span>
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-pop-group>
          {items.map((p) => (
            <li key={p.href} data-pop>
              <div className="group relative flex h-full items-start gap-3 rounded-2xl bg-white p-4 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <PageIcon icon={p.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <SmartLink href={p.href} className="stretched-link flex items-center gap-1 text-[0.875rem] font-semibold text-ink group-hover:text-fe-blue">
                    {p.title}
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </SmartLink>
                  <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">{p.short}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
