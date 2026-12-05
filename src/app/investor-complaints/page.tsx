import type { Metadata } from "next";
import { linkName } from "@/lib/link-names";
import { ArrowUpRight, FileDown } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { ReportCalendar } from "@/components/investor/ReportCalendar";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { brokerComplaints } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Investor Complaints",
  description: "Monthly data on investor complaints received, resolved and pending at FE Securities, published every month since December 2023.",
  alternates: { canonical: "/investor-complaints" },
};

const total = brokerComplaints.reduce((n, y) => n + y.reports.length, 0);
const latestYear = brokerComplaints[brokerComplaints.length - 1];
const latest = latestYear.reports[latestYear.reports.length - 1];

export default function InvestorComplaintsPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Investor complaints"
        title="Investor"
        accent="complaints"
        intro={<p>Data on complaints received, resolved and pending is published every month. Choose a month to open the report.</p>}
        visual="calendar"
        facts={[
          { label: "Monthly reports", value: <span className="num">{total}</span> },
          { label: "First report", value: "December 2023" },
          { label: "Latest report", value: `${latest.label} ${latestYear.year}` },
        ]}
      >
        <ButtonLink href={latest.href}>{linkName(latest.href) ?? "Latest report"}</ButtonLink>
        <ButtonLink href="/pms/investor-complaints" variant="secondary" icon="arrow">
          Investor complaints (Annexure B)
        </ButtonLink>
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <div className="container-fe grid grid-cols-[minmax(0,1fr)] gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Block id="calendar" title="Every report," accent="month by month" description="Each square is a month; filled squares have a published report.">
          <div className="card p-5 sm:p-7">
            <ReportCalendar data={brokerComplaints} title="Stock broker and depository participant" tone="blue" />
          </div>
        </Block>
        <Block id="all-reports" title="All" accent="reports">
          <ol className="space-y-3">
            {[...brokerComplaints].reverse().map((y) => (
              <li key={y.year} className="card p-5" data-reveal>
                <p className="num text-[1.1rem] font-semibold text-ink">{y.year}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {y.reports.map((r) => (
                    <li key={r.href}>
                      <SmartLink
                        href={r.href}
                        className="inline-flex items-center gap-1 rounded-full bg-fe-blue-50 px-3 py-1 text-[0.78rem] font-medium text-fe-blue-dark transition-colors hover:bg-fe-blue hover:text-white"
                      >
                        {r.label}
                        <span className="sr-only"> {y.year} report</span>
                        <ArrowUpRight aria-hidden="true" className="size-3" />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted">
            <FileDown aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" /> Reports open from fesecurities.in as PDF (a few months
            are published as Word documents).
          </p>
        </Block>
      </div>

      <RelatedPages hrefs={["/grievance-redressal", "/sebi-scores", "/investor-charter", "/pms/investor-complaints"]} />
    </PageAnimations>
  );
}
