import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { RelatedPages } from "@/components/content/RelatedPages";
import { marginCollectionPoints } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Revised Guidelines on Margin Collection",
  description: "Attention investors: revised guidelines on margin collection, NSE Circular Ref. No. 53/2020, NSE/INSP/45565 dated 02/09/2020.",
  alternates: { canonical: "/news/margin-collection-guidelines" },
};

export default function MarginCollectionPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Margin collection guidelines"
        title="Revised guidelines on"
        accent="margin collection"
        intro={<p>Attention investors. NSE Circular Ref. No. 53/2020, NSE/INSP/45565 dated 02/09/2020.</p>}
        visual="alert"
      />
      <article className="container-fe py-12 sm:py-16">
        <ol className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {marginCollectionPoints.map((p, i) => (
            <li key={p.slice(0, 30)} className={`card relative overflow-hidden p-6 ${i === marginCollectionPoints.length - 1 ? "md:col-span-2" : ""}`} data-reveal>
              <span
                aria-hidden="true"
                data-n={i + 1}
                className="num pointer-events-none absolute -right-1 -top-5 text-[5rem] font-bold leading-none text-fe-blue/[0.07] before:content-[attr(data-n)]"
              />
              <span className="num grid size-8 place-items-center rounded-full bg-fe-blue text-[0.8125rem] font-semibold text-white">{i + 1}</span>
              <p className="relative mt-3 text-[0.9rem] leading-relaxed text-ink">{p}</p>
            </li>
          ))}
        </ol>
      </article>
      <RelatedPages hrefs={["/news", "/notices", "/advisory", "/services/derivatives"]} />
    </PageAnimations>
  );
}
