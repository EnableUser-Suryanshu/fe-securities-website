import type { Metadata } from "next";
import { BellRing, PenLine } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { noticeBoard } from "@/lib/investor";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notices",
  description: "Important client information from FE Securities: margin, pledges, KYC, IPO payments, fund transfers and back-office access.",
  alternates: { canonical: "/notices" },
};

export default function NoticesPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Notices"
        title="Important client"
        accent="information"
        intro={<p>Notices for all our clients, as published by FE Securities.</p>}
        visual="bell"
        facts={[
          { label: "Notices", value: <span className="num">{noticeBoard.bulletins.length}</span> },
          { label: "Letters to clients", value: <span className="num">{noticeBoard.letters.length}</span> },
        ]}
      >
        <ButtonLink href={links.backOffice}>Back office access</ButtonLink>
        <ButtonLink href="/news" variant="secondary" icon="arrow">
          News & publications
        </ButtonLink>
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="attention" title="Attention" accent="investors">
          <ul className="columns-1 gap-4 md:columns-2 xl:columns-3">
            {noticeBoard.bulletins.map((b, i) => (
              <li key={b.slice(0, 30)} className="card mb-4 break-inside-avoid p-5" data-reveal>
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-full bg-fe-blue-50 text-fe-blue">
                    <BellRing aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="num text-[0.75rem] font-semibold text-muted">Notice {i + 1}</span>
                </div>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink">{b}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="letters" title="For the attention of" accent="all clients">
          <div className="grid gap-4 lg:grid-cols-2">
            {noticeBoard.letters.map((l) => (
              <article key={l.title} className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-white to-sky p-7" data-reveal>
                <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-fe-green-dark">For attention of all clients</p>
                <h3 className="mt-2 text-[1.125rem] font-semibold">{l.title}</h3>
                <div className="mt-3 space-y-3 text-[0.875rem] leading-relaxed text-body">
                  {l.body.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
                <p className="mt-5 flex items-center gap-2 text-[0.8125rem] text-muted">
                  <PenLine aria-hidden="true" className="size-4 text-fe-blue" /> Regards, <span className="font-semibold text-ink">{l.signedBy}</span>
                </p>
              </article>
            ))}
          </div>
        </Block>
      </div>

      <RelatedPages hrefs={["/advisory", "/news", "/kyc-validation", "/client-bank-accounts"]} />
    </PageAnimations>
  );
}
