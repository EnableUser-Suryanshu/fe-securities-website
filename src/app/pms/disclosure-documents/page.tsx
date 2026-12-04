import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { DocumentCard } from "@/components/pms/DocumentCard";
import { PMS_REG_NO, pmsDocuments } from "@/lib/content/pms";

export const metadata: Metadata = {
  title: "PMS Disclosure Documents",
  description: "Disclosure documents for the Portfolio Management Services of FE Securities (SEBI Reg. No. INP000009269).",
  alternates: { canonical: "/pms/disclosure-documents" },
};

export default function PmsDisclosurePage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="PMS disclosure documents"
        title="Disclosure"
        accent="documents"
        intro={<p>Disclosure documents for our Portfolio Management Services. Please read them before you invest.</p>}
        visual="doc"
        facts={[
          { label: "PMS Reg. No.", value: <span className="num">{PMS_REG_NO}</span> },
          { label: "Documents", value: <span className="num">{pmsDocuments.disclosure.length}</span> },
        ]}
      />
      <SubNav group="pms" label="PMS pages" labels={{ "/pms": "Overview" }} />
      <section aria-label="Documents" className="container-fe py-12 sm:py-16">
        <ul className="grid gap-5 md:grid-cols-3">
          {pmsDocuments.disclosure.map((d) => (
            <li key={d.href} data-reveal>
              <DocumentCard title={d.title} note={d.note} href={d.href} />
            </li>
          ))}
        </ul>
      </section>
      <RelatedPages hrefs={["/pms", "/pms/investor-charter", "/pms/fee-calculator", "/pms/accredited-investors"]} title="More PMS pages" />
    </PageAnimations>
  );
}
