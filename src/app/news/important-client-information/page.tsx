import type { Metadata } from "next";
import { BellRing, PenLine } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { RelatedPages } from "@/components/content/RelatedPages";
import { noticeBoard } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Important Client Information",
  description: "Attention investors: IFSC change after the Syndicate Bank amalgamation, margin by pledge, upfront margin, IPO payments and other client information.",
  alternates: { canonical: "/news/important-client-information" },
};

export default function ImportantClientInformationPage() {
  return (
    <PageAnimations>
      <PageHeader crumb="Important client information" title="Important client" accent="information" intro={<p>Published 23 October 2020.</p>} visual="bell" />
      <article className="container-fe py-12 sm:py-16">
        <div className="card mx-auto max-w-3xl p-6 sm:p-10">
          <h2 className="text-[1.2rem] font-semibold">Attention investors</h2>
          <ol className="mt-5 space-y-3">
            {noticeBoard.bulletins.map((b, i) => (
              <li key={b.slice(0, 30)} className="flex gap-3 rounded-2xl bg-sky px-4 py-3.5 text-[0.875rem] leading-relaxed text-ink" data-reveal>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-fe-blue">
                  <BellRing aria-hidden="true" className="size-3.5" />
                </span>
                <span>
                  <span className="sr-only">Notice {i + 1}: </span>
                  {b}
                </span>
              </li>
            ))}
          </ol>
          {noticeBoard.letters.map((l) => (
            <section key={l.title} className="mt-10 border-t border-line pt-8" data-reveal>
              <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-fe-green-dark">For attention of all clients</p>
              <h2 className="mt-1 text-[1.1rem] font-semibold">{l.title}</h2>
              <div className="mt-3 space-y-3 text-[0.875rem] leading-relaxed text-body">
                {l.body.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-muted">
                <PenLine aria-hidden="true" className="size-4 text-fe-blue" /> Regards, <span className="font-semibold text-ink">{l.signedBy}</span>
              </p>
            </section>
          ))}
        </div>
      </article>
      <RelatedPages hrefs={["/news", "/notices", "/advisory", "/client-bank-accounts"]} />
    </PageAnimations>
  );
}
