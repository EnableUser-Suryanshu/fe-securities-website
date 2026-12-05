import Image from "next/image";
import Link from "next/link";
import { linkName } from "@/lib/link-names";
import { cacheLife } from "next/cache";
import { AlertTriangle, Apple, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { BackToTop } from "@/components/motion/BackToTop";
import { OpenNoticesButton } from "@/components/layout/InvestorNotices";
import { services } from "@/lib/services";
import { company, contact, footerQuickLinks, links, registrations } from "@/lib/site";
import { telHref } from "@/lib/utils";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const columns = [
  {
    title: "Company",
    items: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Escalation matrix", href: "/contact#escalation" },
      { label: "Feedback", href: "/feedback" },
      { label: "News & publications", href: "/news" },
    ],
  },
  {
    title: "Products",
    items: [
      ...services.map((s) => ({ label: s.title, href: s.id === "pms" ? "/pms" : `/services/${s.id}` })),
      { label: "PMS fee calculator", href: "/pms/fee-calculator" },
    ],
  },
  {
    title: "Investors",
    items: [
      { label: "Investor information", href: "/investor-information" },
      { label: "Investor charter", href: "/investor-charter" },
      { label: "Investor complaints", href: "/investor-complaints" },
      { label: "Filing a complaint", href: "/grievance-redressal" },
      { label: "SEBI SCORES", href: "/sebi-scores" },
      { label: "Advisory for investors", href: "/advisory" },
      { label: "Notices", href: "/notices" },
      { label: "Links & downloads", href: "/links" },
    ],
  },
  {
    title: "Your account",
    items: [
      { label: "Open an account", href: "/open-account" },
      { label: "Start investing", href: "/start-investing" },
      { label: "KYC validation", href: "/kyc-validation" },
      { label: "Client bank accounts", href: "/client-bank-accounts" },
      { label: "Re-KYC", href: links.reKyc },
      { label: "Account closure", href: links.closure },
      { label: "Fund transfer", href: links.fundTransfer },
      { label: "Back office access", href: links.backOffice },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Disclosure", href: "/disclosure" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of use", href: "/terms-of-use" },
      { label: "Website policy", href: "/website-policy" },
    ],
  },
];


const regulators = [
  { label: "NSE", href: "https://www.nseindia.com/" },
  { label: "BSE", href: "https://www.bseindia.com/" },
  { label: "CDSL", href: "https://www.cdslindia.com/" },
  { label: "SEBI", href: "https://www.sebi.gov.in/" },
];

const grievance = [
  { label: "SEBI SCORES", href: links.scores },
  { label: "SMART ODR", href: links.odr },
  { label: "NSE NICE Plus", href: links.nseNicePlus },
  { label: "BSE e-Complaint", href: links.bseComplaint },
  { label: "CDSL grievances", href: links.cdslGrievance },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist text-[0.8125rem]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <PageAnimations>
        <div className="container-fe pt-14">
          <div className="grid gap-10 xl:grid-cols-[1.1fr_3fr]">
            <div>
              <Link href="/" className="inline-block" aria-label="FE Securities Pvt. Ltd., home">
                <Image
                  src="/brand/fe-logo-transparent.png"
                  alt="FE Securities Pvt. Ltd., Financial Market Specialists"
                  width={436}
                  height={284}
                  className="h-[4.5rem] w-auto"
                />
              </Link>
              <ul className="mt-5 space-y-2.5 leading-relaxed text-body">
                <li className="flex gap-2.5">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fe-blue" />
                  <address className="not-italic">{contact.address.full}</address>
                </li>
                <li className="flex gap-2.5">
                  <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fe-blue" />
                  <span className="num">
                    {contact.landlines.map((n, i) => (
                      <span key={n}>
                        {i > 0 && ", "}
                        <a href={telHref(n)} aria-label={`Call ${n}`} className="hover:text-fe-blue">
                          {n}
                        </a>
                      </span>
                    ))}
                    <br />
                    <a href={contact.mobileHref} aria-label={`Call ${contact.mobile}`} className="hover:text-fe-blue">
                      {contact.mobile}
                    </a>{" "}
                    (mobile &amp; WhatsApp)
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fe-blue" />
                  <a href={`mailto:${contact.emails.official}`} aria-label={`Email ${contact.emails.official}`} className="hover:text-fe-blue">
                    {contact.emails.official}
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={links.iosApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkName(links.iosApp)} (opens in a new tab)`}
                  className="flex items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-white hover:bg-fe-blue-dark"
                >
                  <Apple aria-hidden="true" className="size-4" />
                  <span className="text-[0.6875rem] font-medium">App Store</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={links.androidApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkName(links.androidApp)} (opens in a new tab)`}
                  className="flex items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-white hover:bg-fe-blue-dark"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                    <path fill="#34A853" d="M3.6 1.8 13.4 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
                    <path fill="#FBBC04" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.8-.5.8-1.7 0-2.2l-3.9-2.4Z" />
                    <path fill="#4285F4" d="M3.6 1.8c.3-.2.8-.2 1.2 0l12 6.8-3.4 3.4L3.6 1.8Z" />
                    <path fill="#EA4335" d="M13.4 12l3.4 3.4-12 6.8c-.4.2-.9.2-1.2 0L13.4 12Z" />
                  </svg>
                  <span className="text-[0.6875rem] font-medium">Google Play</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
              {columns.map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <h3 className="mb-3.5 text-[0.875rem] font-semibold text-ink">{col.title}</h3>
                  <ul className="space-y-2">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <SmartLink href={item.href} className="text-body transition-colors hover:text-fe-blue">
                          {item.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-6">
            <p className="font-semibold text-ink">Exchanges &amp; regulators</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {regulators.map((r) => (
                <li key={r.label}>
                  <SmartLink href={r.href} className="font-medium text-fe-blue hover:underline">
                    {r.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
            <p className="font-semibold text-ink">Investor grievances</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {grievance.map((r) => (
                <li key={r.label}>
                  <SmartLink href={r.href} className="font-medium text-fe-blue hover:underline">
                    {r.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links" className="mt-10">
            <h3 className="mb-3.5 text-[0.875rem] font-semibold text-ink">All quick links</h3>
            <ul className="columns-2 gap-6 lg:columns-4 lg:gap-8">
              {footerQuickLinks.map((l) => (
                <li key={l.label} className="mb-1.5 break-inside-avoid">
                  <SmartLink href={l.href} className="text-[0.78rem] text-muted transition-colors hover:text-fe-blue">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 border-t border-line pt-8">
            <h3 className="mb-3.5 text-[0.875rem] font-semibold text-ink">Registration details</h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-4">
              {registrations.map((r) => (
                <div key={r.label}>
                  <dt className="text-[0.75rem] text-muted">{r.label}</dt>
                  <dd className="num font-medium text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-muted">
              Member of the National Stock Exchange of India Ltd. (Capital Market and F&amp;O) and BSE Ltd. (Capital Market). Depository
              Participant with CDSL. Registered office: {contact.address.full}.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-600" />
              <div>
                <p className="text-[0.875rem] font-semibold text-ink">Attention investors</p>
                <p className="mt-0.5 text-[0.78rem] leading-relaxed text-body">
                  Investor awareness messages, precautions for clients dealing in options, and SEBI’s “Samajh Se Investing Simple”.
                </p>
              </div>
            </div>
            <OpenNoticesButton className="group inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-[0.8125rem] font-semibold text-fe-blue shadow-card ring-1 ring-amber-200 transition-colors hover:bg-fe-blue hover:text-white hover:ring-fe-blue">
              Read investor notices
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </OpenNoticesButton>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-line py-6 text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Copyright © <CopyrightYear /> {company.name} All rights reserved.
            </p>
            <div className="flex items-center justify-between gap-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li>
                  <SmartLink href="/disclaimer" className="hover:text-fe-blue">
                    Disclaimer
                  </SmartLink>
                </li>
                <li>
                  <SmartLink href={links.privacyPage} className="hover:text-fe-blue">
                    Privacy policy
                  </SmartLink>
                </li>
                <li>
                  <SmartLink href={links.termsPage} className="hover:text-fe-blue">
                    Terms of use
                  </SmartLink>
                </li>
                <li>
                  <SmartLink href={links.websitePolicyPage} className="hover:text-fe-blue">
                    Website policy
                  </SmartLink>
                </li>
              </ul>
              <BackToTop />
            </div>
          </div>
        </div>
      </PageAnimations>
    </footer>
  );
}
