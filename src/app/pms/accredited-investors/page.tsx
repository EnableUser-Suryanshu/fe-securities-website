import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { DocumentCard } from "@/components/pms/DocumentCard";
import { PMS_REG_NO, pmsDocuments } from "@/lib/content/pms";

export const metadata: Metadata = {
  title: "Accredited Investors (Annexure D)",
  description: "Annexure D: Accredited Investor Framework for the Portfolio Management Services of FE Securities.",
  alternates: { canonical: "/pms/accredited-investors" },
};

export default function PmsAccreditedPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Accredited investors"
        title="Annexure D:"
        accent="Accredited Investors"
        intro={<p>The accredited investor framework for our Portfolio Management Services.</p>}
        visual="check"
        facts={[{ label: "PMS Reg. No.", value: <span className="num">{PMS_REG_NO}</span> }]}
      />
      <SubNav group="pms" label="PMS pages" labels={{ "/pms": "Overview" }} />
      <section aria-label="Document" className="container-fe py-12 sm:py-16">
        <div className="mx-auto max-w-md" data-reveal>
          <DocumentCard title={pmsDocuments.accredited.title} href={pmsDocuments.accredited.href} />
        </div>
      </section>
      <RelatedPages hrefs={["/pms", "/pms/disclosure-documents", "/pms/fee-calculator", "/pms/investor-charter"]} title="More PMS pages" />
    </PageAnimations>
  );
}
