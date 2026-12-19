import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { DocumentLibrary } from "@/components/investor/DocumentLibrary";
import { SmartLink } from "@/components/ui/SmartLink";
import { docByKey, docCategories, documents } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Links & Downloads",
  description: "Every form, policy, disclosure and regulator link from FE Securities in one searchable library: KRA and KYC forms, FATCA, DP forms, tariff chart and more.",
  alternates: { canonical: "/links" },
};

/** The “Download” groups exactly as on the official Links page. Entries are library items, by their fixed key. */
const downloads: { title: string; items: { label: string; docKey: string }[] }[] = [
  { title: "CVL KRA", items: [{ label: "Individual", docKey: "kraIndividual" }, { label: "Corporate & HUF", docKey: "kraNonIndividual" }] },
  { title: "Central KYC form", items: [{ label: "Individual", docKey: "ckycIndividual" }] },
  {
    title: "FATCA & CRS KYC (mandatory)",
    items: [
      { label: "FATCA Individual", docKey: "fatcaIndividual" },
      { label: "FATCA Company", docKey: "fatcaCompany" },
      { label: "FATCA HUF", docKey: "fatcaHuf" },
    ],
  },
  {
    title: "KYC registration form for DP",
    items: [
      { label: "FESPL DP account opening form", docKey: "dpAccountOpeningForm" },
      { label: "Nomination form", docKey: "nominationForm" },
      { label: "CDSL SMS alerts form", docKey: "smsAlertsForm" },
      { label: "SARAL AOF", docKey: "saralForm" },
      { label: "KYC Annexure 2.1 NRI", docKey: "kycAnnexureNri" },
      { label: "Aadhaar consent", docKey: "aadhaarConsent" },
    ],
  },
  {
    title: "KYC registration form for trading",
    items: [
      { label: "FESPL trading account open form", docKey: "tradingAccountOpeningForm" },
      { label: "KYC mandatory documents", docKey: "kycMandatoryDocuments" },
      { label: "Revalidation format FES 17-2-20", docKey: "revalidationFormat" },
      { label: "Change of DP and bank details", docKey: "changeOfDpBankDetails" },
      { label: "Trading account closure", docKey: "tradingAccountClosure" },
    ],
  },
  {
    title: "DP documents",
    items: [
      { label: "Rights and obligations of BO and DP", docKey: "rightsAndObligations" },
      { label: "DP tariff chart", docKey: "tariffChartPdf" },
      { label: "Monitoring of collateral at client level", docKey: "collateralMonitoring" },
    ],
  },
];

export default function LinksPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Links & downloads"
        title="Links &"
        accent="downloads"
        intro={<p>Every form, policy, disclosure and regulator link we publish, in one searchable library.</p>}
        visual="folder"
        facts={[
          { label: "Documents & links", value: <span className="num">{documents.length}</span> },
          { label: "Categories", value: <span className="num">{docCategories.length}</span> },
          { label: "Download groups", value: <span className="num">{downloads.length}</span> },
        ]}
      />
      <SubNav group="investors" label="Investor pages" />

      <div className="container-fe grid grid-cols-[minmax(0,1fr)] gap-12 py-12 sm:py-16 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <Block id="library" title="Search the" accent="library">
          <div className="card p-5 sm:p-7">
            <DocumentLibrary documents={documents} categories={docCategories} />
          </div>
        </Block>
        <Block id="download" title="Download" accent="forms">
          <div className="space-y-3">
            {downloads.map((g) => (
              <div key={g.title} className="card p-5" data-reveal>
                <h3 className="text-[0.9375rem] font-semibold">{g.title}</h3>
                <ul className="mt-3 grid gap-1.5">
                  {g.items.map((it) => {
                    const doc = docByKey(it.docKey);
                    if (!doc) return null;
                    return (
                      <li key={it.label}>
                        <div className="group relative flex items-center justify-between gap-3 rounded-xl bg-sky px-3.5 py-2.5 text-[0.8125rem] text-ink transition-colors [--stretch-radius:0.75rem] hover:bg-fe-blue hover:text-white">
                          <SmartLink href={doc.href} className="stretched-link">
                            {doc.title}
                          </SmartLink>
                          <span className="flex shrink-0 items-center gap-1.5 text-[0.6875rem] font-semibold uppercase text-muted group-hover:text-white/90">
                            {doc.type}
                            <Download aria-hidden="true" className="size-3.5" />
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Block>
      </div>

      <RelatedPages hrefs={["/open-account", "/kyc-validation", "/investor-charter", "/client-bank-accounts"]} />
    </PageAnimations>
  );
}
