import type { Metadata } from "next";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { Block, DaysGrid } from "@/components/content/Blocks";
import { LinkPills } from "@/components/content/RichContent";
import { docByKey, dpTimelines } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Depository Services",
  description: "CDSL depository participant services from FE Securities: dematerialisation, record keeping and more. DP ID 12046900.",
  alternates: { canonical: "/services/depository" },
};

/** DP forms from the Links & downloads library, by their fixed keys. One removed in the admin panel is left out. */
const dpForms = ["dpAccountOpeningForm", "nominationForm", "smsAlertsForm", "rightsAndObligations", "tariffChartPdf"]
  .map(docByKey)
  .filter((d) => d !== undefined)
  .map((d) => ({ label: d.title, href: d.href }));

export default function DepositoryPage() {
  return (
    <ServiceDetail
      id="depository"
      title="Depository"
      accent="Services"
      visual="vault"
      facts={[
        { label: "Depository", value: "CDSL" },
        { label: "DP ID", value: <span className="num">12046900</span> },
        { label: "SEBI registration", value: <span className="num">IN-DP-273-2016</span> },
      ]}
      related={["/investor-charter", "/services/equities", "/links", "/open-account"]}
    >
      <Block id="timelines" title="Service" accent="timelines" description="Expected timelines for processing by the DP after receipt of proper documents.">
        <DaysGrid items={dpTimelines} />
      </Block>
      <Block id="documents" title="DP" accent="documents">
        <LinkPills
          items={[{ label: "DP Investor Charter", href: "/investor-charter#depository-participant" }, ...dpForms]}
        />
      </Block>
    </ServiceDetail>
  );
}
