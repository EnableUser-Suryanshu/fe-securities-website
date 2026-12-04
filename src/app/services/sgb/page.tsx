import type { Metadata } from "next";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { StepCards } from "@/components/content/Blocks";

export const metadata: Metadata = {
  title: "Sovereign Gold Bonds",
  description: "Apply for Sovereign Gold Bonds, government securities denominated in grams of gold, through FE Securities when a tranche is announced.",
  alternates: { canonical: "/services/sgb" },
};

export default function SgbPage() {
  return (
    <ServiceDetail
      id="sgb"
      title="Sovereign"
      accent="Gold Bonds"
      visual="gold"
      facts={[
        { label: "Issued by", value: "Government of India" },
        { label: "Denominated in", value: "Grams of gold" },
        { label: "When", value: "When a tranche opens" },
      ]}
      related={["/services/ipo", "/services/equities", "/open-account", "/services/depository"]}
    >
      <section aria-label="How SGB works">
        <StepCards
          steps={[
            { title: "A substitute for physical gold", text: "Sovereign Gold Bonds are government securities denominated in grams of gold.", meta: "What they are" },
            { title: "Tranche announced", text: "You can apply for an SGB tranche when it is announced by the Government.", meta: "When" },
            { title: "Apply through us", text: "Apply through FE Securities, and we will keep you posted when this happens.", meta: "How" },
          ]}
        />
      </section>
    </ServiceDetail>
  );
}
