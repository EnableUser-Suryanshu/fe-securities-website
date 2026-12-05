import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { ArrowRight, Landmark, Sparkles, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, StepCards } from "@/components/content/Blocks";
import { PageIcon } from "@/components/content/PageIcon";
import { ButtonLink } from "@/components/ui/Button";
import { pagesIn } from "@/lib/pages";
import { PMS_REG_NO, pmsAtFes, pmsHowItWorks, pmsIntro, pmsWhoFor, pmsDocuments } from "@/lib/content/pms";

export const metadata: Metadata = {
  title: "Portfolio Management Services (PMS)",
  description:
    "FE Securities is a SEBI registered Portfolio Management Services provider, Registration No. INP000009269, offering discretionary portfolio management primarily in listed Indian equities.",
  alternates: { canonical: "/pms" },
};

export default function PmsPage() {
  const sub = pagesIn("pms").filter((p) => p.href !== "/pms");
  return (
    <PageAnimations>
      <PageHeader
        crumb="Portfolio Management Services"
        title="Portfolio Management"
        accent="Services"
        intro={<p>{pmsIntro}</p>}
        visual="briefcase"
        facts={[
          { label: "SEBI Reg. No.", value: <span className="num">{PMS_REG_NO}</span> },
          { label: "Type", value: "Discretionary" },
          { label: "Investing in", value: "Listed Indian equities" },
        ]}
      >
        <ButtonLink href={pmsDocuments.disclosure[0].href}>PMS Disclosure Documents</ButtonLink>
        <ButtonLink href="/pms/fee-calculator" variant="secondary" icon="arrow">
          Fee calculator
        </ButtonLink>
      </PageHeader>
      <SubNav group="pms" label="PMS pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="how" title="How portfolio management" accent="works">
          <StepCards steps={pmsHowItWorks.map((h) => ({ title: h.title, text: h.text }))} />
          <p className="mt-4 flex items-start gap-3 rounded-2xl bg-fe-green-50 px-5 py-4 text-[0.875rem] leading-relaxed text-ink" data-reveal>
            <UsersRound aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fe-green" />
            <span>
              <span className="font-semibold">Who it’s for: </span>
              {pmsWhoFor}
            </span>
          </p>
        </Block>

        <section aria-labelledby="at-fes-title" className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-fe-blue via-[#1f6fa8] to-fe-blue-dark p-7 text-white sm:p-10" data-reveal>
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 size-44 rounded-full border border-white/15" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[0.75rem] font-medium">
                <Sparkles aria-hidden="true" className="size-3.5" /> Rolling out soon
              </p>
              <h2 id="at-fes-title" className="mt-4 text-[1.7rem] font-light leading-tight text-white sm:text-[2.2rem]">
                PMS at <span className="font-semibold">FE Securities</span>
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-white/85">{pmsAtFes}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <p className="flex items-center gap-2 text-[0.8125rem] text-white/90">
                <Landmark aria-hidden="true" className="size-4" /> SEBI registration
              </p>
              <p className="num mt-1 text-[1.6rem] font-semibold tracking-wide">{PMS_REG_NO}</p>
              <p className="mt-3 text-[0.8125rem] text-white/90">Bank account for PMS dealings: State Bank of India</p>
              <SmartLink href="/client-bank-accounts" className="mt-2 inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-white underline underline-offset-4">
                Client bank accounts <ArrowRight aria-hidden="true" className="size-3.5" />
              </SmartLink>
            </div>
          </div>
        </section>

        <Block id="documents" title="PMS documents &" accent="tools">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" data-pop-group>
            {sub.map((p) => (
              <li key={p.href} data-pop>
                <div className="group card relative flex h-full flex-col p-5 transition-[transform,box-shadow] duration-500 [--stretch-radius:1.125rem] hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <PageIcon icon={p.icon} className="size-5" />
                  </span>
                  <SmartLink href={p.href} className="stretched-link mt-4 text-[0.875rem] font-semibold leading-snug text-ink group-hover:text-fe-blue">
                    {p.title}
                  </SmartLink>
                  <span className="mt-1 flex-1 text-[0.78rem] leading-snug text-muted">{p.short}</span>
                  <ArrowRight aria-hidden="true" className="mt-3 size-4 text-fe-blue transition-transform group-hover:translate-x-1" />
                </div>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      <RelatedPages hrefs={["/services", "/client-bank-accounts", "/investor-charter", "/contact"]} />
    </PageAnimations>
  );
}
