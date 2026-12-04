import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { DocLayout } from "@/components/content/DocLayout";
import { RelatedPages } from "@/components/content/RelatedPages";
import { disclosure } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: "Disclosure",
  description: "Disclosure of positions and potential conflicts of interest, and FE Securities’ declaration for proprietary trading.",
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Disclosure"
        title="Disclosure"
        intro={<p>Our disclosure of positions and potential conflicts of interest, and our declaration for proprietary trading.</p>}
        visual="doc"
      />
      <DocLayout doc={disclosure} />
      <RelatedPages hrefs={["/disclaimer", "/terms-of-use", "/investor-charter", "/advisory"]} title="Related pages" />
    </PageAnimations>
  );
}
