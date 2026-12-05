import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, StepCards } from "@/components/content/Blocks";
import { LinkPills } from "@/components/content/RichContent";
import { CopyButton } from "@/components/ui/CopyButton";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { complaintProcedure } from "@/lib/investor";
import { contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Procedures for Filing a Complaint",
  description:
    "How to file a complaint against FE Securities as your depository or trading member, how to escalate to NSE NICE Plus, BSE, SEBI SCORES or SMART ODR, and the status of your complaint.",
  alternates: { canonical: "/grievance-redressal" },
};

export default function GrievanceRedressalPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Filing a complaint"
        title="Procedures for filing a"
        accent="complaint"
        intro={<p>{complaintProcedure.intro}</p>}
        visual="shield"
        facts={[
          { label: "Our resolution time", value: "Within 30 days" },
          { label: "NSE resolution", value: "Within 15 days" },
          { label: "Escalation levels", value: <span className="num">4</span> },
        ]}
      >
        <ButtonLink href="/contact#escalation" icon="arrow">
          Escalation matrix
        </ButtonLink>
        <ButtonLink href={links.scores} variant="secondary">
          SEBI SCORES
        </ButtonLink>
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="email-us" title="Step 1:" accent="write to us" description="Register your complaint by email on the ID for your exchange or depository.">
          <ul className="grid gap-3 md:grid-cols-3" data-pop-group>
            {contact.emails.complaints.map((c) => (
              <li key={c.email} data-pop className="card flex items-center justify-between gap-3 p-5">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-fe-blue-50 text-fe-blue">
                    <Mail aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold text-muted">{c.label}</span>
                    <SmartLink href={`mailto:${c.email}`} className="link break-all text-[0.8125rem] font-medium">
                      {c.email}
                    </SmartLink>
                  </span>
                </span>
                <CopyButton value={c.email} label={`${c.label} complaint email`} />
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-fe-green-50 px-5 py-4 text-[0.875rem] leading-relaxed text-ink" data-reveal>
            {complaintProcedure.status}
          </p>
        </Block>

        <Block id="exchanges" title="Step 2:" accent="raise it with the exchange" description={complaintProcedure.exchanges}>
          <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <div className="card p-6">
              <h3 className="text-[1rem] font-semibold">NSE NICE Plus</h3>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">{complaintProcedure.nicePlus}</p>
              <ol className="mt-5 space-y-2">
                {complaintProcedure.niceSteps.map((s, i) => (
                  <li key={s.text} className="flex items-center gap-3 rounded-xl bg-sky px-3.5 py-2.5 text-[0.8125rem] text-ink" data-reveal>
                    <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-fe-blue text-[0.72rem] font-semibold text-white">{i + 1}</span>
                    {"href" in s && s.href ? (
                      <SmartLink href={s.href} className="link">
                        {s.text}
                      </SmartLink>
                    ) : (
                      s.text
                    )}
                  </li>
                ))}
              </ol>
              <LinkPills className="mt-5" items={[{ label: "NSE NICE Plus", href: links.nseNicePlus }]} />
            </div>
            <div className="card p-6">
              <h3 className="text-[1rem] font-semibold">BSE grievance</h3>
              <div className="mt-1.5 space-y-3 text-[0.8125rem] leading-relaxed text-body">
                {complaintProcedure.bse.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <LinkPills className="mt-5" items={[{ label: "BSE e-Complaint registration", href: links.bseComplaint }]} />
            </div>
          </div>
        </Block>

        <Block id="regulators" title="Step 3:" accent="SEBI SCORES or SMART ODR">
          <StepCards
            cols={2}
            steps={[
              {
                title: "SEBI SCORES",
                text: (
                  <>
                    SEBI’s centralised web-based complaints redress system. Please quote your service ticket or complaint reference number.
                    <span className="mt-3 block">
                      <LinkPills items={[{ label: "SEBI SCORES", href: links.scores }, { label: "SEBI SCORES", href: "/sebi-scores" }]} />
                    </span>
                  </>
                ),
              },
              {
                title: "SMART ODR",
                text: (
                  <>
                    Online conciliation and arbitration if you are not satisfied with the resolution provided.
                    <span className="mt-3 block">
                      <LinkPills items={[{ label: "SMART ODR portal", href: links.odr }, { label: "CDSL grievances", href: links.cdslGrievance }]} />
                    </span>
                  </>
                ),
              },
            ]}
          />
        </Block>
      </div>

      <RelatedPages hrefs={["/sebi-scores", "/investor-complaints", "/investor-charter", "/contact"]} />
    </PageAnimations>
  );
}
