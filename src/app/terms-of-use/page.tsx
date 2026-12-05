import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { DocLayout } from "@/components/content/DocLayout";
import { RelatedPages } from "@/components/content/RelatedPages";
import { LinkPills } from "@/components/content/RichContent";
import { ButtonLink } from "@/components/ui/Button";
import { termsOfUse } from "@/lib/content/legal";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms and conditions that apply to your account with FE Securities Pvt. Ltd. and to the use of this website.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Terms of use"
        title="Terms of"
        accent="use"
        intro={<p>The terms and conditions that apply to your account with FE Securities Pvt. Ltd. and to your use of this website.</p>}
        visual="doc"
        facts={[
          { label: "Stock broker", value: <span className="num">INZ000240438</span> },
          { label: "Exchanges", value: "NSE & BSE" },
          { label: "Sections", value: <span className="num">{termsOfUse.sections.length}</span> },
        ]}
      >
        <ButtonLink href={links.termsPolicyPdf} variant="secondary">
          Terms and Conditions Policy (PDF)
        </ButtonLink>
      </PageHeader>
      <DocLayout
        doc={termsOfUse}
        aside={
          <div className="rounded-2xl bg-sky p-4">
            <p className="text-[0.8125rem] font-semibold text-ink">Related documents</p>
            <LinkPills
              className="mt-3"
              items={[
                { label: "Terms and Conditions Policy", href: links.termsPolicyPdf },
                { label: "Risk disclosures on derivatives", href: links.riskDerivativesPdf },
              ]}
            />
          </div>
        }
      />
      <RelatedPages hrefs={["/privacy-policy", "/disclaimer", "/website-policy", "/investor-charter"]} title="Related policies" />
    </PageAnimations>
  );
}
