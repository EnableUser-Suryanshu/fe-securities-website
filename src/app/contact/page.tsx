import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert, Snowflake } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { OfficeStatus } from "@/components/motion/Clock";
import { CopyButton } from "@/components/ui/CopyButton";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { contact, escalationMatrix, links } from "@/lib/site";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    `Contact FE Securities Pvt. Ltd., 814 Arunachal Building, 19 Barakhamba Road, New Delhi 110001. Phone 011-23350670, mobile ${contact.mobile}, WhatsApp ${contact.whatsappDisplay}, email fes@fesecurities.in.`,
  alternates: { canonical: "/contact" },
};

function Card({ icon: Icon, title, children }: { icon: typeof Phone; title: string; children: React.ReactNode }) {
  return (
    <li className="group card flex flex-col p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift" data-reveal>
      <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <h2 className="mt-4 text-[1rem] font-semibold">{title}</h2>
      <div className="mt-1.5 flex-1 text-[0.8125rem] leading-relaxed text-body">{children}</div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Contact us"
        title="Contact"
        accent="us"
        intro={
          <p>
            Our office is on Barakhamba Road in central New Delhi. You can visit, call, WhatsApp or write to us. We are open Monday to
            Friday, 9:00 AM to 6:00 PM.
          </p>
        }
        visual="pin"
        facts={[
          { label: "Right now", value: <OfficeStatus /> },
          { label: "Office hours", value: "Mon – Fri, 9 AM – 6 PM" },
          { label: "Call & trade", value: <SmartLink href="tel:01123350670" className="num inline-flex min-h-6 items-center whitespace-nowrap hover:text-fe-blue">011-23350670</SmartLink> },
        ]}
      >
        <ButtonLink href="#inquiry" icon="arrow">
          Send a message
        </ButtonLink>
        <ButtonLink href={contact.whatsapp} variant="secondary">
          WhatsApp us
        </ButtonLink>
      </PageHeader>

      {/* Ways to reach us */}
      <section aria-label="Ways to reach us" className="container-fe pt-4">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon={MapPin} title="Visit us">
            <address className="not-italic">
              FE Securities Pvt. Ltd.
              <br />
              {contact.address.line1}, {contact.address.line2}
              <br />
              {contact.address.city} {contact.address.pin}
            </address>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block font-medium">
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Card>
          <Card icon={Phone} title="Call & trade">
            <ul className="num space-y-0.5">
              {contact.landlines.map((n) => (
                <li key={n}>
                  <SmartLink href={telHref(n)} className="inline-flex min-h-6 items-center whitespace-nowrap hover:text-fe-blue">
                    {n}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Card>
          <Card icon={MessageCircle} title="Mobile & WhatsApp">
            <span className="flex items-center justify-between gap-2">
              <SmartLink href={contact.mobileHref} className="num font-medium text-ink hover:text-fe-blue">
                {contact.mobile}
              </SmartLink>
              <CopyButton value={contact.mobileHref.replace("tel:", "")} label="mobile number" />
            </span>
            <SmartLink href={contact.whatsapp} className="link num mt-2 inline-block font-medium">
              WhatsApp us on {contact.whatsappDisplay}
            </SmartLink>
          </Card>
          <Card icon={Mail} title="Email">
            <span className="block text-[0.75rem] text-muted">Official queries</span>
            <span className="flex items-center justify-between gap-2">
              <SmartLink href={`mailto:${contact.emails.official}`} className="link">
                {contact.emails.official}
              </SmartLink>
              <CopyButton value={contact.emails.official} label="official email address" />
            </span>
            <span className="mt-2 block text-[0.75rem] text-muted">General queries</span>
            <span className="flex items-center justify-between gap-2">
              <SmartLink href={`mailto:${contact.emails.general}`} className="link">
                {contact.emails.general}
              </SmartLink>
              <CopyButton value={contact.emails.general} label="general email address" />
            </span>
          </Card>
        </ul>
      </section>

      {/* Form + map */}
      <section aria-labelledby="inquiry-title" className="py-16 sm:py-20">
        <div className="container-fe grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div id="inquiry" className="card scroll-mt-28 p-6 sm:p-8" data-reveal>
            <h2 id="inquiry-title" className="text-[1.6rem] font-light sm:text-[1.9rem]">
              Send us a <span className="font-semibold text-fe-blue">message</span>
            </h2>
            <p className="mb-6 mt-2 text-[0.875rem] leading-relaxed text-body">
              For account-specific requests, please write from your registered email ID. We will never ask for your password or OTP.
            </p>
            <ContactForm />
          </div>

          <div className="grid gap-4">
            <div className="h-72 overflow-hidden rounded-[1.125rem] border border-line sm:h-80" data-reveal>
              <MapEmbed embedUrl={contact.mapsEmbed} mapsUrl={contact.mapsUrl} address={contact.address.full} />
            </div>
            <div className="card p-5" data-reveal>
              <p className="flex items-center gap-2 font-semibold text-ink">
                <ShieldAlert aria-hidden="true" className="size-4 text-fe-blue" /> Complaints
              </p>
              <ul className="mt-2 space-y-1 text-[0.8125rem]">
                {contact.emails.complaints.map((c) => (
                  <li key={c.email} className="flex flex-wrap justify-between gap-x-3">
                    <SmartLink href={`mailto:${c.email}`} className="link">
                      {c.email}
                    </SmartLink>
                    <span className="text-muted">{c.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card p-5" data-reveal>
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <Snowflake aria-hidden="true" className="size-4 text-fe-blue" /> Freeze your account
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">
                  Email{" "}
                  <SmartLink href={`mailto:${contact.emails.stopTrade}`} className="link">
                    {contact.emails.stopTrade}
                  </SmartLink>{" "}
                  or SMS{" "}
                  <a href="sms:+919910334461" className="link num">
                    9910334461
                  </a>{" "}
                  to freeze or unfreeze your trading account.
                </p>
              </div>
              <div className="card p-5" data-reveal>
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <Clock aria-hidden="true" className="size-4 text-fe-blue" /> Office hours
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">Monday to Friday, 9:00 AM to 6:00 PM</p>
                <p className="mt-1 text-[0.8125rem]">
                  <OfficeStatus />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Escalation */}
      <section id="escalation" aria-labelledby="esc-title" className="scroll-mt-24 bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="esc-title"
            title="Escalation"
            accent="matrix"
            description="If your query is not resolved, you can escalate it in the order below. All contacts are based at 814 Arunachal Building, 19 Barakhamba Road, New Delhi 110001 and are available Monday to Friday, 9:00 AM to 6:00 PM."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {escalationMatrix.map((e, i) => (
              <li key={e.email} className="card relative flex flex-col p-5" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-fe-blue-50 px-3 py-1 text-[0.75rem] font-semibold text-fe-blue">{e.level}</span>
                  <span aria-hidden="true" className="flex h-6 items-end gap-[3px]">
                    {[0, 1, 2, 3].map((b) => (
                      <span key={b} className={`w-[5px] rounded-[2px] ${b <= i ? "bg-fe-blue" : "bg-line"}`} style={{ height: `${(b + 1) * 25}%` }} />
                    ))}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.0625rem] font-semibold">{e.name}</h3>
                <p className="mt-0.5 flex-1 text-[0.8125rem] text-muted">{e.title}</p>
                <div className="mt-4 space-y-1 border-t border-line pt-3 text-[0.8125rem]">
                  <SmartLink href={telHref(e.phone)} className="num flex items-center gap-2 text-ink hover:text-fe-blue">
                    <Phone aria-hidden="true" className="size-3.5 text-fe-blue" /> {e.phone}
                  </SmartLink>
                  <SmartLink href={`mailto:${e.email}`} className="flex items-center gap-2 break-all text-ink hover:text-fe-blue">
                    <Mail aria-hidden="true" className="size-3.5 shrink-0 text-fe-blue" /> {e.email}
                  </SmartLink>
                </div>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-8 max-w-3xl text-center" data-reveal>
            <p className="text-[0.875rem] leading-relaxed text-body">
              If you do not receive a response, or the complaint is not addressed to your satisfaction, you may lodge a complaint with SEBI,
              the exchange or the depository. Please quote your service ticket or complaint reference number.
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {[
                { label: "SEBI SCORES", href: links.scores },
                { label: "NSE NICE Plus", href: links.nseNicePlus },
                { label: "BSE e-Complaint", href: links.bseComplaint },
                { label: "CDSL grievances", href: links.cdslGrievance },
                { label: "SMART ODR", href: links.odr },
              ].map((p) => (
                <li key={p.label}>
                  <SmartLink
                    href={p.href}
                    className="inline-flex items-center rounded-full border border-fe-blue-200 bg-white px-3.5 py-1.5 text-[0.8125rem] font-medium text-fe-blue transition-colors hover:bg-fe-blue hover:text-white"
                  >
                    {p.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageAnimations>
  );
}
