import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { FeeCalculator } from "@/components/pms/FeeCalculator";
import { ButtonLink } from "@/components/ui/Button";
import { pmsDocuments } from "@/lib/content/pms";

export const metadata: Metadata = {
  title: "PMS Fee Calculator",
  description:
    "See how management fees, other expenses and transaction costs affect a portfolio over five years, using the fee calculator format published by FE Securities for its PMS.",
  alternates: { canonical: "/pms/fee-calculator" },
};

export default function FeeCalculatorPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="PMS fee calculator"
        title="PMS fee"
        accent="calculator"
        intro={
          <p>
            Change the assumptions and see how fees and expenses affect a portfolio over five years. The calculation follows the fee calculator
            published by FE Securities, row by row.
          </p>
        }
        visual="percent"
        facts={[
          { label: "Format", value: "Generic illustration" },
          { label: "Years", value: <span className="num">5</span> },
        ]}
      >
        <ButtonLink href={pmsDocuments.feeCalculator.href} variant="secondary">
          Excel version
        </ButtonLink>
      </PageHeader>
      <SubNav group="pms" label="PMS pages" labels={{ "/pms": "Overview" }} />
      <section aria-label="Fee calculator" className="container-fe py-12 sm:py-16">
        <FeeCalculator />
      </section>
      <RelatedPages hrefs={["/pms", "/pms/disclosure-documents", "/pms/investor-charter", "/contact"]} title="More PMS pages" />
    </PageAnimations>
  );
}
