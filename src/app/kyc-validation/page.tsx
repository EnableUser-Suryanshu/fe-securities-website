import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { AlertTriangle, CircleDashed, CircleDot, CircleCheckBig, Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, StepCards } from "@/components/content/Blocks";
import { LinkPills } from "@/components/content/RichContent";
import { ButtonLink } from "@/components/ui/Button";
import { kraLinks, kycProcess } from "@/lib/investor";
import { contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "KYC Validation",
  description:
    "How to verify your KYC details (email and mobile number) registered with your KYC Registration Agency, as required by SEBI circular dated 11 August 2023.",
  alternates: { canonical: "/kyc-validation" },
};

const statusIcons = [CircleDashed, CircleDot, CircleCheckBig];
const statusTone = ["bg-amber-50 text-amber-700 ring-amber-200", "bg-fe-blue-50 text-fe-blue ring-fe-blue-100", "bg-fe-green-50 text-fe-green-dark ring-fe-green-100"];

export default function KycValidationPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="KYC validation"
        title="Verify your KYC with your"
        accent="KRA"
        intro={<p>{kycProcess.intro[0]}</p>}
        visual="idcard"
        facts={[
          { label: "SEBI circular", value: "11 August 2023" },
          { label: "KRAs", value: <span className="num">{kraLinks.length}</span> },
          { label: "Time to update", value: "5-7 working days" },
        ]}
      >
        <ButtonLink href={links.kycValidationPdf} variant="secondary">
          KYC validation process (PDF)
        </ButtonLink>
      </PageHeader>
      <SubNav group="accounts" label="Account pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-6 sm:p-7" data-reveal>
            <h2 className="text-[1.125rem] font-semibold">SEBI regulations on KYC validation</h2>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-body">{kycProcess.regulation}</p>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-body">{kycProcess.mandatory}</p>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">{kycProcess.intro[1]}</p>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7" data-reveal>
            <h2 className="flex items-center gap-2 text-[1.125rem] font-semibold">
              <AlertTriangle aria-hidden="true" className="size-5 text-amber-600" /> Impact of non-compliance
            </h2>
            <ul className="mt-3 space-y-3">
              {kycProcess.impact.map((t) => (
                <li key={t} className="flex gap-3 text-[0.875rem] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-amber-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Block id="update" title="How to update and validate your" accent="KRA details">
          <StepCards
            steps={[
              {
                title: "Updation process",
                meta: "If your details are incorrect",
                text: (
                  <>
                    {kycProcess.updation.text}
                    <ul className="mt-3 space-y-1.5">
                      {kycProcess.updation.documents.map((d) => (
                        <li key={d} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-fe-blue" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <SmartLink href={`mailto:${contact.emails.official}`} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-fe-blue">
                      <Mail aria-hidden="true" className="size-3.5" /> {contact.emails.official}
                    </SmartLink>
                  </>
                ),
              },
              { title: "Validation process", meta: "After we update", text: kycProcess.validation },
              { title: "If your email or mobile is incorrect", meta: "Then", text: kycProcess.incorrect.join(" ") },
            ]}
          />
        </Block>

        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Block id="find" title="Find" accent="your KRA">
            <ol className="space-y-2">
              {kycProcess.findKra.map((s, i) => (
                <li key={s} className="flex items-center gap-3 rounded-xl bg-sky px-4 py-3 text-[0.875rem] text-ink" data-reveal>
                  <span className="num grid size-7 shrink-0 place-items-center rounded-full bg-fe-blue text-[0.75rem] font-semibold text-white">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">{kycProcess.findKraAfter}</p>
          </Block>
          <Block id="status" title="Types of KYC" accent="status">
            <ul className="grid gap-3" data-pop-group>
              {kycProcess.statuses.map((s, i) => {
                const Icon = statusIcons[i];
                return (
                  <li key={s} data-pop className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-[0.9375rem] font-semibold ring-1 ${statusTone[i]}`}>
                    <Icon aria-hidden="true" className="size-5" />
                    {s}
                  </li>
                );
              })}
            </ul>
          </Block>
        </div>

        <Block id="kra-links" title="Validate your mobile and email with" accent="your KRA">
          <LinkPills items={[{ label: "cvlkra.com (KYC inquiry)", href: "https://www.cvlkra.com/" }, ...kraLinks.map((k) => ({ label: k.name, href: k.href }))]} />
        </Block>
      </div>

      <RelatedPages hrefs={["/open-account", "/links", "/client-bank-accounts", "/notices"]} />
    </PageAnimations>
  );
}
