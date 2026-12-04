import { Fragment, type ReactNode } from "react";
import { ArrowUpRight, Info, TriangleAlert } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Block, Section } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const TOKEN = /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/[^\s)]+)/g;

/** Turns email addresses and URLs inside official text into links. */
export function Linkify({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{p}</Fragment>;
        const trimmed = p.replace(/[.,;]+$/, "");
        const rest = p.slice(trimmed.length);
        const href = trimmed.includes("@") && !trimmed.startsWith("http") ? `mailto:${trimmed}` : trimmed;
        return (
          <Fragment key={i}>
            <SmartLink href={href} className="link break-words">
              {trimmed}
            </SmartLink>
            {rest}
          </Fragment>
        );
      })}
    </>
  );
}

const listStyle = { decimal: "list-decimal", alpha: "list-[lower-alpha]", roman: "list-[lower-roman]" } as const;

export function RichBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Linkify text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="!mt-7 text-[1rem] font-semibold text-ink">{block.text}</h3>;
    case "ul":
      return (
        <ul className="space-y-2.5">
          {block.items.map((t) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-fe-blue" />
              <span>
                <Linkify text={t} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={cn("space-y-3 pl-6 marker:font-semibold marker:text-fe-blue", listStyle[block.style ?? "decimal"])}>
          {block.items.map((t) => (
            <li key={t} className="pl-1.5">
              <Linkify text={t} />
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote className="relative rounded-2xl border-l-4 border-fe-blue bg-sky px-5 py-4 text-ink">
          <Linkify text={block.text} />
        </blockquote>
      );
    case "note": {
      const warn = block.tone === "warn";
      const Icon = warn ? TriangleAlert : Info;
      return (
        <p className={cn("flex gap-3 rounded-2xl border px-4 py-3.5", warn ? "border-amber-200 bg-amber-50" : "border-fe-blue-100 bg-fe-blue-50/60")}>
          <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", warn ? "text-amber-600" : "text-fe-blue")} />
          <span className="text-ink">
            <Linkify text={block.text} />
          </span>
        </p>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-line" tabIndex={0} role="region" aria-label={block.caption ?? "Table"}>
          <table className="table-fe min-w-[32rem]">
            {block.caption && <caption className="sr-only">{block.caption}</caption>}
            {block.head.some(Boolean) && (
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((r) => (
                <tr key={r.join("|")}>
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="w-[34%]">
                        <Linkify text={c} />
                      </th>
                    ) : (
                      <td key={i}>
                        <Linkify text={c} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "links":
      return <LinkPills items={block.items} />;
  }
}

export function LinkPills({ items, className }: { items: readonly { label: string; href: string }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((l) => (
        <li key={l.label + l.href}>
          <SmartLink
            href={l.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-fe-blue-200 bg-white px-3.5 py-1.5 text-[0.8125rem] font-medium text-fe-blue transition-colors hover:bg-fe-blue hover:text-white"
          >
            {l.label}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

/** A numbered section card used by long documents. */
export function SectionCard({ section, index, children }: { section: Section; index?: number; children?: ReactNode }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28" data-doc-section>
      <div className="flex items-start gap-4">
        {index !== undefined && (
          <span
            aria-hidden="true"
            className="num mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-[0.8125rem] font-semibold text-fe-blue"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h2 id={`${section.id}-title`} className="text-[1.2rem] font-semibold leading-snug sm:text-[1.35rem]">
            {section.title}
          </h2>
          <div className="prose-doc mt-4 space-y-4 text-[0.9rem] leading-[1.8] text-body">
            {section.blocks.map((b, i) => (
              <RichBlock key={i} block={b} />
            ))}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
