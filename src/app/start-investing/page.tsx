import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { linkName } from "@/lib/link-names";
import { Apple, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { WaysToTrade } from "@/components/services/ServiceDetail";
import { PhoneVisual } from "@/components/three/LazyScenes";
import { ButtonLink } from "@/components/ui/Button";
import { contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start Investing",
  description: "Four ways to trade and invest with FE Securities: web based, mobile apps for Android and iOS, a Windows desktop terminal, or call and trade.",
  alternates: { canonical: "/start-investing" },
};

export default function StartInvestingPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Start investing"
        title="Start"
        accent="investing"
        intro={
          <p>
            We at FE Securities want you to have the power in your hands to decide how you want to trade or invest by giving you all the possible
            options that exist to choose from.
          </p>
        }
        visualNode={<PhoneVisual />}
        facts={[
          { label: "Web", value: "No install" },
          { label: "Mobile", value: "Android & iOS" },
          { label: "Desktop", value: "Windows" },
          { label: "Phone", value: "Call & trade" },
        ]}
      >
        <ButtonLink href={links.webTrade}>Log in to web trading</ButtonLink>
        <ButtonLink href="/open-account" variant="secondary" icon="arrow">
          Open an account
        </ButtonLink>
      </PageHeader>
      <SubNav group="accounts" label="Account pages" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <Block id="ways" title="Four ways to" accent="trade with us">
          <WaysToTrade />
        </Block>

        <section aria-labelledby="apps-title" className="grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white sm:p-9" data-reveal>
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-60 rounded-full border border-white/10" />
            <h2 id="apps-title" className="text-[1.5rem] font-light text-white sm:text-[1.8rem]">
              Trade on the <span className="font-semibold text-fe-blue-200">go</span>
            </h2>
            <p className="mt-2 max-w-md text-[0.875rem] leading-relaxed text-white/90">
              Whether you are an android user or an iOS user, we have an app for both platforms for placing your orders with us.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.iosApp} target="_blank" rel="noopener noreferrer"
              aria-label={`${linkName(links.iosApp)} (opens in a new tab)`} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink transition-transform hover:-translate-y-0.5">
                <Apple aria-hidden="true" className="size-5" />
                <span className="text-left text-[0.6875rem] leading-tight">
                  Download on the{" "}
                  <span className="block text-[0.9375rem] font-semibold">App Store</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={links.androidApp} target="_blank" rel="noopener noreferrer"
              aria-label={`${linkName(links.androidApp)} (opens in a new tab)`} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink transition-transform hover:-translate-y-0.5">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                  <path fill="#34A853" d="M3.6 1.8 13.4 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
                  <path fill="#FBBC04" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.8-.5.8-1.7 0-2.2l-3.9-2.4Z" />
                  <path fill="#4285F4" d="M3.6 1.8c.3-.2.8-.2 1.2 0l12 6.8-3.4 3.4L3.6 1.8Z" />
                  <path fill="#EA4335" d="M13.4 12l3.4 3.4-12 6.8c-.4.2-.9.2-1.2 0L13.4 12Z" />
                </svg>
                <span className="text-left text-[0.6875rem] leading-tight">
                  Get it on{" "}
                  <span className="block text-[0.9375rem] font-semibold">Google Play</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="card flex flex-col justify-center p-7 sm:p-9" data-reveal>
            <h2 className="text-[1.5rem] font-light sm:text-[1.8rem]">
              Or simply <span className="font-semibold text-fe-blue">call our desk</span>
            </h2>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-body">You can call our trading desk and place orders with them directly.</p>
            <ul className="num mt-5 grid grid-cols-2 gap-2">
              {[...contact.landlines, contact.mobile].map((n) => (
                <li key={n}>
                  <SmartLink href={`tel:${n.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 rounded-xl bg-sky px-3.5 py-2.5 text-[0.875rem] font-medium text-ink hover:bg-fe-blue hover:text-white">
                    <Phone aria-hidden="true" className="size-4" /> {n}
                  </SmartLink>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.78rem] text-muted">{contact.hours}</p>
          </div>
        </section>
      </div>

      <RelatedPages hrefs={["/open-account", "/services/equities", "/services/derivatives", "/services/ipo"]} />
    </PageAnimations>
  );
}
