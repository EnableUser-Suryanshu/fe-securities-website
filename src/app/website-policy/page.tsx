import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { DocLayout } from "@/components/content/DocLayout";
import { RelatedPages } from "@/components/content/RelatedPages";
import { websitePolicy } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: "Website Policy",
  description: "Website disclosures required by the stock exchange for FE Securities Pvt. Ltd.",
  alternates: { canonical: "/website-policy" },
};

export default function WebsitePolicyPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Website policy"
        title="Website"
        accent="policy"
        intro={<p>Disclosures the stock exchange requires on a member’s website, as published by FE Securities.</p>}
        visual="doc"
      />
      <DocLayout doc={websitePolicy} />
      <RelatedPages hrefs={["/disclaimer", "/disclosure", "/terms-of-use", "/grievance-redressal"]} title="Related policies" />
    </PageAnimations>
  );
}
