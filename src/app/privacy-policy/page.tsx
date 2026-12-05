import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { DocLayout } from "@/components/content/DocLayout";
import { RelatedPages } from "@/components/content/RelatedPages";
import { ButtonLink } from "@/components/ui/Button";
import { privacyPolicy } from "@/lib/content/legal";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FE Securities collects, uses, stores and safeguards your data in the FESECU app and related services, your rights, and how to request account deletion.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Privacy policy"
        title="Privacy"
        accent="policy"
        intro={<p>How we collect, use, store and safeguard your information when you use the FESECU app and our related services.</p>}
        visual="lock"
        facts={[
          { label: "Last updated", value: privacyPolicy.updated },
          { label: "Applies to", value: "FESECU app & services" },
          { label: "Account deletion", value: contact.emails.stopTrade },
        ]}
      >
        <ButtonLink href={`mailto:${contact.emails.official}`} variant="secondary">
          Email fes@fesecurities.in
        </ButtonLink>
      </PageHeader>
      <DocLayout doc={privacyPolicy} />
      <RelatedPages hrefs={["/terms-of-use", "/disclaimer", "/kyc-validation", "/contact"]} title="Related pages" />
    </PageAnimations>
  );
}
