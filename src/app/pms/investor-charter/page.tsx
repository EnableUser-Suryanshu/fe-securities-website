import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { DocumentCard } from "@/components/pms/DocumentCard";
import { ButtonLink } from "@/components/ui/Button";
import { PMS_REG_NO, pmsDocuments } from "@/lib/content/pms";

export const metadata: Metadata = {
  title: "PMS Investor Charter (Annexure A)",
  description: "Annexure A: Investor Charter in respect of Portfolio Management Services, FE Securities (SEBI Reg. No. INP000009269).",
  alternates: { canonical: "/pms/investor-charter" },
};

export default function PmsCharterPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="PMS investor charter"
        title="Annexure A:"
        accent="Investor Charter"
        intro={<p>The investor charter in respect of our Portfolio Management Services.</p>}
        visual="scale"
        facts={[{ label: "PMS Reg. No.", value: <span className="num">{PMS_REG_NO}</span> }]}
      >
        <ButtonLink href="/investor-charter" variant="secondary" icon="arrow">
          Broker & DP investor charter
        </ButtonLink>
      </PageHeader>
      <SubNav group="pms" label="PMS pages" labels={{ "/pms": "Overview" }} />
      <section aria-label="Document" className="container-fe py-12 sm:py-16">
        <div className="mx-auto max-w-md" data-reveal>
          <DocumentCard title={pmsDocuments.charter.title} href={pmsDocuments.charter.href} />
        </div>
      </section>
      <RelatedPages hrefs={["/pms", "/pms/investor-complaints", "/pms/disclosure-documents", "/investor-charter"]} title="More PMS pages" />
    </PageAnimations>
  );
}
