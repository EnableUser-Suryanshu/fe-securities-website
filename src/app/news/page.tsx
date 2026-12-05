import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { RelatedPages } from "@/components/content/RelatedPages";
import { newsPosts } from "@/lib/investor";

export const metadata: Metadata = {
  title: "News & Publications",
  description: "Client information and exchange circulars published by FE Securities.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="News & publications"
        title="News &"
        accent="publications"
        intro={<p>Client information and exchange circulars published by FE Securities.</p>}
        visual="bell"
        facts={[{ label: "Publications", value: <span className="num">{newsPosts.length}</span> }]}
      />
      <section aria-label="Publications" className="container-fe py-12 sm:py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {newsPosts.map((p, i) => (
            <li key={p.slug} data-reveal>
              <SmartLink
                href={p.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className={i === 0 ? "relative h-40 bg-gradient-to-br from-fe-blue to-fe-blue-dark" : "relative h-40 bg-gradient-to-br from-fe-green to-fe-green-dark"}>
                  <div aria-hidden="true" className="absolute -right-10 -top-10 size-44 rounded-full border border-white/20" />
                  <div aria-hidden="true" className="absolute -right-2 -top-2 size-24 rounded-full border border-white/20" />
                  <Newspaper aria-hidden="true" className="absolute bottom-5 left-6 size-10 text-white/90 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.5} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-1.5 text-[0.75rem] font-medium text-muted">
                    <CalendarDays aria-hidden="true" className="size-3.5" /> {p.date}
                  </p>
                  <h2 className="mt-2 text-[1.2rem] font-semibold leading-snug group-hover:text-fe-blue">{p.title}</h2>
                  <p className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-body">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-fe-blue">
                    Read <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
      <RelatedPages hrefs={["/notices", "/advisory", "/investor-charter", "/contact"]} />
    </PageAnimations>
  );
}
