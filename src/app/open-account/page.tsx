import type { Metadata } from "next";
import { FileText, Globe2, Mail, MapPin, Phone, Video } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, CheckGrid, StepCards } from "@/components/content/Blocks";
import { ContactForm } from "@/components/contact/ContactForm";
import { Tabs } from "@/components/ui/Tabs";
import { AccordionItem } from "@/components/ui/Accordion";
import { RichBlock } from "@/components/content/RichContent";
import { acOpeningProcedure, procedureForAccountOpening } from "@/lib/content/account-procedure";
import { ButtonLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SmartLink } from "@/components/ui/SmartLink";
import { accountOpening } from "@/lib/services";
import { accountOpeningNote, contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open an Account",
  description:
    "Open a demat and trading account with FE Securities online (e-KYC and e-sign) or offline: documents required, income proof for F&O, In-Person Verification and charges.",
  alternates: { canonical: "/open-account" },
};

function DocGrid({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-pop-group>
      {items.map((d, i) => (
        <li key={d.title} data-pop className="card flex gap-3 p-4">
          <span className="num grid size-8 shrink-0 place-items-center rounded-xl bg-fe-blue-50 text-[0.75rem] font-semibold text-fe-blue">{i + 1}</span>
          <span>
            <span className="block text-[0.875rem] font-semibold text-ink">{d.title}</span>
            <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-body">{d.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function OpenAccountPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Open an account"
        title="Open a demat &"
        accent="trading account"
        intro={<p>Open your account online with e-KYC and e-sign, or send us the forms by courier. Here is everything you need.</p>}
        visual="idcard"
        facts={accountOpening.charges.map((c) => ({ label: c.label, value: c.value }))}
      >
        <ButtonLink href={links.openAccount}>Open an account</ButtonLink>
        <ButtonLink href={links.accountOpeningPdf} variant="secondary">
          Account opening procedure
        </ButtonLink>
      </PageHeader>
      <SubNav group="accounts" label="Account pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="ways" title="Two ways to" accent="open your account">
          <Tabs
            align="left"
            label="Ways to open an account"
            tabs={[
              {
                id: "online",
                label: "Online",
                icon: <Globe2 />,
                content: (
                  <div className="space-y-6">
                    <p className="rounded-2xl bg-fe-blue-50/70 px-5 py-4 text-[0.875rem] leading-relaxed text-ink ring-1 ring-fe-blue-100">{accountOpening.aadhaarRule}</p>
                    <StepCards
                      steps={[
                        { title: "Link PAN and Aadhaar", text: "Your mobile number must be linked to Aadhaar, and your PAN to Aadhaar (it can take up to 7 working days to update in IT records)." },
                        { title: "Keep your documents ready", text: accountOpeningNote },
                        {
                          title: "Complete e-KYC and e-sign",
                          text: (
                            <>
                              Visit ekyc.fesecurities.in (
                              <SmartLink href={links.openAccount} className="link">
                                Open an account
                              </SmartLink>
                              ), follow the on-screen instructions and complete the e-sign.
                            </>
                          ),
                        },
                      ]}
                    />
                    <h3 className="text-[1rem] font-semibold">Documents for online account opening</h3>
                    <DocGrid items={accountOpening.online} />
                  </div>
                ),
              },
              {
                id: "offline",
                label: "Offline",
                icon: <FileText />,
                content: (
                  <div className="space-y-6">
                    <StepCards steps={accountOpening.offlineSteps.map((t, i) => ({ title: ["Prepare", "Email for review", "Courier"][i], text: t }))} />
                    <h3 className="text-[1rem] font-semibold">Documents for offline account opening</h3>
                    <DocGrid items={accountOpening.offline} />
                    <div className="grid gap-3 md:grid-cols-2">
                      <p className="flex gap-3 rounded-2xl bg-sky px-5 py-4 text-[0.875rem] leading-relaxed text-ink">
                        <Video aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fe-blue" />
                        <span>
                          <span className="font-semibold">In-Person Verification (IPV). </span>
                          {accountOpening.ipv}
                        </span>
                      </p>
                      <div className="flex gap-3 rounded-2xl bg-sky px-5 py-4 text-[0.875rem] leading-relaxed text-ink">
                        <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fe-blue" />
                        <span className="min-w-0 flex-1">
                          <span className="font-semibold">Courier address</span>
                          <span className="mt-0.5 flex items-start justify-between gap-2">
                            <span>{accountOpening.courier}</span>
                            <CopyButton value={accountOpening.courier} label="courier address" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </Block>

        <Block id="charges" title="Account" accent="charges">
          <ul className="grid gap-3 md:grid-cols-3" data-pop-group>
            {accountOpening.charges.map((c, i) => (
              <li
                key={c.label}
                data-pop
                className={i === 0 ? "rounded-3xl bg-gradient-to-br from-fe-green to-fe-green-dark p-6 text-white" : "card p-6"}
              >
                <p className={i === 0 ? "text-[0.8125rem] text-white/90" : "text-[0.8125rem] text-muted"}>{c.label}</p>
                <p className="num mt-2 text-[1.8rem] font-semibold leading-tight">{c.value}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
            {accountOpening.chargesNote} All charges are listed in the{" "}
            <SmartLink href={links.tariffChartPdf} className="link">
              DP Tariff Chart
            </SmartLink>
            .
          </p>
        </Block>

        <Block id="income" title="Income proof for" accent="F&O trading" description="Any one of the following, if you want to trade in futures and options.">
          <CheckGrid items={accountOpening.incomeProof} cols={3} />
        </Block>

        <Block id="official-procedure" title="The procedure," accent="word for word" description="Both account-opening pages of our earlier website, as published, with the charges corrected to match the DP tariff chart (December 2026).">
          <div className="card px-6">
            <AccordionItem title="A/C Opening Procedure: Procedure for Opening Demat and Trading Account" name="procedure">
              <div className="space-y-3">
                {acOpeningProcedure.map((b, i) => (
                  <RichBlock key={i} block={b} />
                ))}
              </div>
            </AccordionItem>
            <AccordionItem title="Procedure for account opening" name="procedure">
              <div className="space-y-3">
                {procedureForAccountOpening.map((b, i) => (
                  <RichBlock key={i} block={b} />
                ))}
              </div>
            </AccordionItem>
          </div>
        </Block>

        <section id="enquiry" aria-labelledby="enquiry-title" className="grid scroll-mt-28 items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-8" data-reveal>
            <h2 id="enquiry-title" className="text-[1.6rem] font-light sm:text-[1.9rem]">
              Prefer a <span className="font-semibold text-fe-blue">call back?</span>
            </h2>
            <p className="mb-6 mt-2 text-[0.875rem] leading-relaxed text-body">Tell us what you would like to invest in and our account opening desk will get in touch.</p>
            <ContactForm mode="account" />
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-gradient-to-br from-fe-blue to-fe-blue-dark p-6 text-white" data-reveal>
              <p className="text-[0.8125rem] text-white/90">New account opening desk</p>
              <SmartLink href="tel:01123350670" className="num mt-1 flex items-center gap-2 text-[1.3rem] font-semibold">
                <Phone aria-hidden="true" className="size-5" /> 011-23350670
              </SmartLink>
              <SmartLink href={contact.mobileHref} className="num mt-1 flex items-center gap-2 text-[1.1rem] font-medium text-white/90">
                <Phone aria-hidden="true" className="size-4" /> {contact.mobile}
              </SmartLink>
              <SmartLink href={`mailto:${contact.emails.official}`} className="mt-3 flex items-center gap-2 text-[0.875rem] text-white/90 underline underline-offset-4">
                <Mail aria-hidden="true" className="size-4" /> {contact.emails.official}
              </SmartLink>
            </div>
            <div className="card p-6" data-reveal>
              <p className="font-semibold text-ink">Already a client?</p>
              <ul className="mt-3 space-y-2 text-[0.8125rem]">
                {[
                  { label: "Re-KYC", href: links.reKyc },
                  { label: "Account closure", href: links.closure },
                  { label: "KYC validation", href: "/kyc-validation" },
                  { label: "Links & downloads", href: "/links" },
                ].map((l) => (
                  <li key={l.label}>
                    <SmartLink href={l.href} className="link font-medium">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <RelatedPages hrefs={["/start-investing", "/kyc-validation", "/client-bank-accounts", "/links"]} />
    </PageAnimations>
  );
}
