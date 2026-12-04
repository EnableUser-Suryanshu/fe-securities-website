import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { ReportCalendar } from "@/components/investor/ReportCalendar";
import { SmartLink } from "@/components/ui/SmartLink";
import { pmsComplaints } from "@/lib/investor";

export const metadata: Metadata = {
  title: "PMS Investor Complaints (Annexure B)",
  description: "Annexure B: monthly investor complaint data for the Portfolio Management Services of FE Securities.",
  alternates: { canonical: "/pms/investor-complaints" },
};

const total = pmsComplaints.reduce((n, y) => n + y.reports.length, 0);

export default function PmsComplaintsPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="PMS investor complaints"
        title="Annexure B:"
        accent="Investor Complaints"
        intro={<p>Monthly data on investor complaints for our Portfolio Management Services. Choose a month to open the report.</p>}
        visual="calendar"
        facts={[
          { label: "Monthly reports", value: <span className="num">{total}</span> },
          { label: "First report", value: "March 2025" },
        ]}
      />
      <SubNav group="pms" label="PMS pages" labels={{ "/pms": "Overview" }} />
      <div className="container-fe grid grid-cols-[minmax(0,1fr)] gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Block id="calendar" title="Every report," accent="month by month">
          <div className="card p-5 sm:p-7">
            <ReportCalendar data={pmsComplaints} title="Portfolio management services (Annexure B)" tone="green" />
          </div>
        </Block>
        <Block id="all" title="All" accent="reports">
          <ol className="space-y-3">
            {[...pmsComplaints].reverse().map((y) => (
              <li key={y.year} className="card p-5" data-reveal>
                <p className="num text-[1.1rem] font-semibold">{y.year}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {y.reports.map((r) => (
                    <li key={r.href}>
                      <SmartLink
                        href={r.href}
                        className="inline-flex items-center gap-1 rounded-full bg-fe-green-50 px-3 py-1 text-[0.78rem] font-medium text-fe-green-dark transition-colors hover:bg-fe-green hover:text-white"
                      >
                        {r.label}
                        <span className="sr-only"> {y.year} PMS report</span>
                        <ArrowUpRight aria-hidden="true" className="size-3" />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Block>
      </div>
      <RelatedPages hrefs={["/pms", "/investor-complaints", "/grievance-redressal", "/sebi-scores"]} />
    </PageAnimations>
  );
}
