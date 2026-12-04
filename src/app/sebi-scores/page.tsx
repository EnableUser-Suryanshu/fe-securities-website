import type { Metadata } from "next";
import { Check, IdCard, Mail, MapPin, Phone, User } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, StepCards } from "@/components/content/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { scoresInfo } from "@/lib/investor";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "SEBI SCORES",
  description: "Filing complaints on SCORES, SEBI’s centralised web-based complaints redress system: registration, mandatory details and benefits.",
  alternates: { canonical: "/sebi-scores" },
};

const icons = [User, IdCard, MapPin, Phone, Mail];

export default function SebiScoresPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="SEBI SCORES"
        title="Filing complaints on"
        accent="SCORES"
        intro={<p>{scoresInfo.intro}</p>}
        visual="check"
        facts={[
          { label: "Run by", value: "SEBI" },
          { label: "Registration", value: "Required" },
          { label: "Details needed", value: <span className="num">5</span> },
        ]}
      >
        <ButtonLink href={links.scores}>Go to SEBI SCORES</ButtonLink>
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="how" title="Disclosure regarding filing complaints on SCORES –" accent="Easy & Quick">
          <StepCards
            steps={[
              { title: "Approach us first", text: scoresInfo.advice },
              { title: "Register on SCORES", text: scoresInfo.registration },
              { title: "Lodge your complaint", text: "Investors can lodge their complaints online through the SCORES portal." },
            ]}
          />
        </Block>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Block id="details" title="Mandatory" accent="details">
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" data-pop-group>
              {scoresInfo.mandatory.map((m, i) => {
                const Icon = icons[i];
                return (
                  <li key={m} data-pop className="card flex items-center gap-3 p-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-fe-blue-50 text-fe-blue">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.875rem] font-medium text-ink">{m}</span>
                  </li>
                );
              })}
            </ul>
          </Block>
          <Block id="benefits" title="Benefits of" accent="SCORES">
            <ul className="space-y-3">
              {scoresInfo.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-fe-green to-fe-green-dark px-5 py-4 text-[0.9375rem] font-medium text-white" data-reveal>
                  <Check aria-hidden="true" className="size-5" strokeWidth={2.5} />
                  {b}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      <RelatedPages hrefs={["/grievance-redressal", "/investor-complaints", "/investor-charter", "/advisory"]} />
    </PageAnimations>
  );
}
