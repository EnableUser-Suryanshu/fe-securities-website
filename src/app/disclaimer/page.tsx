import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { DocLayout } from "@/components/content/DocLayout";
import { RelatedPages } from "@/components/content/RelatedPages";
import { disclaimer } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for the FE Securities Pvt. Ltd. website and its contents.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Disclaimer"
        title="Disclaimer"
        intro={<p>Please read this before relying on any information on this website. It applies to every visitor and every customer.</p>}
        visual="alert"
      />
      <DocLayout doc={disclaimer} />
      <RelatedPages hrefs={["/disclosure", "/terms-of-use", "/privacy-policy", "/website-policy"]} title="Related policies" />
    </PageAnimations>
  );
}
