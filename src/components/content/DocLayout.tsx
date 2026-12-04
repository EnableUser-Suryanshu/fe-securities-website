import type { ReactNode } from "react";
import { CalendarClock } from "lucide-react";
import type { DocContent } from "@/lib/content/types";
import { DocToc } from "./DocToc";
import { Linkify, SectionCard } from "./RichContent";

/** Long-form document: sticky contents with reading progress beside a single article card. */
export function DocLayout({ doc, id = "doc", aside, children }: { doc: DocContent; id?: string; aside?: ReactNode; children?: ReactNode }) {
  return (
    <div className="container-fe grid grid-cols-[minmax(0,1fr)] gap-6 py-12 sm:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
      <div className="min-w-0">
        <DocToc items={doc.sections.map((s) => ({ id: s.id, title: s.title }))} articleId={id} />
        {aside && <div className="mt-8 hidden lg:block">{aside}</div>}
      </div>
      <article id={id} className="card min-w-0 p-6 sm:p-9" data-reveal>
        {(doc.intro || doc.updated) && (
          <header className="mb-8 border-b border-line pb-7">
            {doc.updated && (
              <p className="eyebrow mb-4">
                <CalendarClock aria-hidden="true" className="size-3.5" /> Last updated: {doc.updated}
              </p>
            )}
            {doc.intro && (
              <p className="text-[0.95rem] leading-[1.8] text-ink">
                <Linkify text={doc.intro} />
              </p>
            )}
          </header>
        )}
        <div className="space-y-10">
          {doc.sections.map((s, i) => (
            <SectionCard key={s.id} section={s} index={i} />
          ))}
        </div>
        {children}
      </article>
    </div>
  );
}
