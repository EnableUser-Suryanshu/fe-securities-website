import type { Metadata } from "next";
import { AlertTriangle, BadgeIndianRupee, BellRing, ClipboardCheck, HandCoins, MailWarning, ShieldAlert, Smartphone, Wallet } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Linkify } from "@/components/content/RichContent";
import { OpenNoticesButton } from "@/components/layout/InvestorNotices";
import { advisory } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Advisory for Investors",
  description: "Eight points of advice from the exchanges for every investor: guaranteed returns, idle funds, account settlement, margin pledges, contact details and more.",
  alternates: { canonical: "/advisory" },
};

const icons = [BadgeIndianRupee, Wallet, ClipboardCheck, HandCoins, Smartphone, MailWarning, BellRing, ShieldAlert];
const heads = [
  "Beware of guaranteed returns",
  "Do not keep funds idle",
  "Check your settlement frequency",
  "Securities as margin: pledge only",
  "Keep contact details updated",
  "Never ignore exchange alerts",
  "Compare weekly balances",
  "Pay only a registered broker",
];

export default function AdvisoryPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Advisory for investors"
        title="Advisory for"
        accent="investors"
        intro={<p>Attention investors! Eight points of advice that every client of a stock broker should know.</p>}
        visual="alert"
        facts={[
          { label: "Points of advice", value: <span className="num">{advisory.length}</span> },
          { label: "Applies to", value: "All clients" },
        ]}
      >
        <OpenNoticesButton className="inline-flex min-h-11 items-center gap-2 rounded-full border border-fe-blue/60 bg-white px-6 text-[0.875rem] font-medium text-fe-blue transition-colors hover:bg-fe-blue-50">
          <AlertTriangle aria-hidden="true" className="size-4" /> Read the investor notices
        </OpenNoticesButton>
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <section aria-label="Advisory" className="container-fe py-12 sm:py-16">
        <ol className="grid gap-4 md:grid-cols-2">
          {advisory.map((a, i) => {
            const Icon = icons[i];
            return (
              <li
                key={a.slice(0, 30)}
                className="group card relative overflow-hidden p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7"
                data-reveal
              >
                {/* Decorative watermark drawn as generated content, so it is not treated as page text. */}
                <span
                  aria-hidden="true"
                  data-n={String(i + 1).padStart(2, "0")}
                  className="num pointer-events-none absolute -right-2 -top-6 text-[6rem] font-bold leading-none text-fe-blue/[0.06] before:content-[attr(data-n)]"
                />
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-[1.0625rem] font-semibold leading-snug">
                    <span className="num mr-1.5 text-fe-blue">{i + 1}.</span>
                    {heads[i]}
                  </h2>
                </div>
                <p className="relative mt-4 text-[0.875rem] leading-[1.75] text-body">
                  <Linkify text={a} />
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <RelatedPages hrefs={["/notices", "/investor-charter", "/grievance-redressal", "/client-bank-accounts"]} />
    </PageAnimations>
  );
}
