import type { Metadata } from "next";
import { ArrowRight, ChartCandlestick, FileText, MessageCircle, Microscope, Phone, RefreshCw, UsersRound } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { PlatformTabs } from "@/components/home/PlatformTabs";
import { MilestoneStrip } from "@/components/home/MilestoneStrip";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { MotionToggle } from "@/components/motion/MotionToggle";
import { Magnetic } from "@/components/motion/Magnetic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { AccordionItem } from "@/components/ui/Accordion";
import { IconTile } from "@/components/ui/ServiceIcon";
import { SmartLink } from "@/components/ui/SmartLink";
import { accountOpening, services } from "@/lib/services";
import { company, contact, links, whyUs } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "FE Securities | Stock Broker, Depository Participant & PMS in New Delhi since 1995" },
  alternates: { canonical: "/" },
};

const features = [
  { icon: UsersRound, title: "Experienced management", text: whyUs[0] },
  { icon: Microscope, title: "Research-led", text: whyUs[2] },
  { icon: ChartCandlestick, title: "Professional tools", text: whyUs[4] },
];

const stats = [
  { value: 1995, from: 1960, prefix: "", label: "Established in New Delhi" },
  { value: 0, from: 0, prefix: "Rs. ", label: "Account opening charges" },
  { value: 3, from: 0, prefix: "", label: "Exchange segments: NSE CM, NSE F&O, BSE CM" },
];

const milestones = [
  { year: "1995", title: "Founded in New Delhi", text: "By Sh. Sanjay Kaul and Sh. Ajai Bahadur" },
  { year: "1995", title: "NSE Capital Market", text: "Member since 8 August 1995" },
  { year: "2005", title: "BSE Capital Market", text: "Member since 22 September 2005" },
  { year: "2006", title: "NSE Futures & Options", text: "Member since 29 March 2006" },
  { year: "2016", title: "CDSL depository participant", text: "IN-DP-273-2016, DP ID 12046900" },
  { year: "2022", title: "Expanding our services", text: "Decision to expand our services and offerings" },
  { year: "PMS", title: "SEBI registered portfolio manager", text: "Registration No. INP000009269" },
];

const faqs = [
  {
    q: "How do I open a demat and trading account with FE Securities?",
    a: (
      <>
        Visit ekyc.fesecurities.in (
        <SmartLink href={links.openAccount} className="link">
          Open an account
        </SmartLink>
        ), fill in the e-KYC form and complete the e-sign process. Keep scanned .jpg copies of your PAN card, cancelled cheque,
        signature and Aadhaar ready. Your mobile number must be linked to Aadhaar, and your PAN must be linked with Aadhaar.
      </>
    ),
  },
  {
    q: "What are the account opening charges?",
    a: (
      <>
        {accountOpening.charges.map((c) => `${c.label}: ${c.value}`).join(". ")}. {accountOpening.chargesNote}
      </>
    ),
  },
  {
    q: "Which exchanges and segments can I trade on?",
    a: "We are members of the National Stock Exchange (Capital Market since 1995, Futures & Options since 2006) and BSE (Capital Market since 2005), and a depository participant with CDSL.",
  },
  {
    q: "What do I need to start trading in F&O?",
    a: "Income proof is required to activate F&O, for example a 6-month bank statement, salary slip, ITR acknowledgment, Form 16, net worth certificate or demat holdings statement.",
  },
  {
    q: "How can I place orders?",
    a: "On the web platform, the FESECU app for iPhone, the Android app, the Windows desktop terminal, or by calling our trading desk on 011-23350670.",
  },
  {
    q: "How do I raise a complaint?",
    a: (
      <>
        Email {contact.emails.complaints.map((c) => c.email).join(", ")} for NSE, BSE and CDSL related matters. If you are not
        satisfied, use our{" "}
        <SmartLink href="/contact#escalation" className="link">
          escalation matrix
        </SmartLink>
        , the exchange or depository, SEBI SCORES or SMART ODR. See{" "}
        <SmartLink href="/grievance-redressal" className="link">
          Filing a complaint
        </SmartLink>
        .
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <PageAnimations>
      <HomeHero />

      {/* Ways to trade */}
      <section aria-labelledby="platforms-title" className="py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="platforms-title"
            title="Five ways to"
            accent="trade with us"
            description="We want you to have the power in your hands to decide how you trade or invest, by giving you all the options that exist to choose from."
          />
          <div className="mt-10">
            <PlatformTabs />
          </div>
        </div>
      </section>

      {/* About (as on the official home page) */}
      <section aria-labelledby="about-title" className="container-fe pb-16 sm:pb-20">
        <div className="grid items-center gap-6 rounded-[1.75rem] border border-line bg-white p-7 shadow-card sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-12" data-reveal>
          <figure className="relative">
            <span aria-hidden="true" className="absolute -left-2 -top-6 text-[5rem] font-bold leading-none text-fe-blue/15">“</span>
            <blockquote className="relative text-[1.3rem] font-light leading-snug text-ink sm:text-[1.55rem]">‘{company.quote.text}’</blockquote>
            <figcaption className="mt-3 text-[0.875rem] font-medium text-fe-blue">– Warren Buffet</figcaption>
          </figure>
          <div>
            <h2 id="about-title" className="text-[1.6rem] font-light sm:text-[2rem]">
              About <span className="font-semibold text-fe-blue">us</span>
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-body">{company.description}</p>
            <SmartLink href="/about" className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-fe-blue hover:text-fe-blue-dark">
              About us <ArrowRight aria-hidden="true" className="size-4" />
            </SmartLink>
          </div>
        </div>
      </section>

      {/* Why us: bento */}
      <section aria-labelledby="why-title" className="bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="why-title"
            title="Why"
            accent="choose us?"
            description="Stock broking services to a host of High Net Worth Individuals, Corporates and Institutions since 1995."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((col) => {
              const f = features[col];
              const s = stats[col];
              const featureCard = (
                <div
                  key="f"
                  className="group card flex flex-1 flex-col items-center justify-center p-7 text-center transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift"
                  data-reveal
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <f.icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 text-[1.125rem] font-semibold text-fe-blue">{f.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-body">{f.text}</p>
                </div>
              );
              const statCard = (
                <div key="s" className="card flex flex-col items-center justify-center px-6 py-7 text-center" data-reveal>
                  <p className="num text-[2.6rem] font-light leading-none text-fe-blue sm:text-[3.2rem]">
                    {s.prefix && <span className="mr-1 align-top text-[1.25rem] font-normal">{s.prefix.trim()}</span>}
                    <span data-counter={s.value} data-counter-from={s.from}>
                      {s.value}
                    </span>
                  </p>
                  <p className="mt-2 text-[0.8125rem] text-muted">{s.label}</p>
                </div>
              );
              return (
                <div key={col} className="flex flex-col gap-4">
                  {col === 1 ? [statCard, featureCard] : [featureCard, statCard]}
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center" data-reveal>
            <SmartLink href="/about#why-us" className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-fe-blue hover:text-fe-blue-dark">
              See all nine reasons <ArrowRight aria-hidden="true" className="size-4" />
            </SmartLink>
          </p>
        </div>
      </section>

      {/* Products */}
      <section aria-labelledby="products-title" className="py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="products-title"
            accent="Products & services"
            accentFirst
            title="for every investor"
            description="We at FE Securities offer you a wide array of financial products and services to choose from. We continue to explore the financial markets locally and globally to keep an eye out for best practices as well as services that we can incorporate into our system."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id} data-reveal>
                <div className="group card relative flex h-full flex-col p-4 transition-[transform,box-shadow,border-color] duration-500 [--stretch-radius:1.125rem] hover:-translate-y-1 hover:border-fe-blue-200 hover:shadow-lift sm:p-5">
                  <IconTile icon={s.icon} className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                  <SmartLink
                    href={s.id === "pms" ? "/pms" : `/services/${s.id}`}
                    className="stretched-link mt-4 text-[0.875rem] font-semibold leading-snug text-ink sm:text-[0.9375rem]"
                  >
                    {s.title}
                  </SmartLink>
                  <span className="mt-1.5 flex-1 text-[0.78rem] leading-relaxed text-muted sm:text-[0.8125rem]">{s.short}</span>
                  <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-fe-blue">
                    Know more
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Account opening banner */}
      <section aria-labelledby="open-title" className="container-fe">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-fe-blue via-[#1f6fa8] to-fe-blue-dark px-6 py-10 text-white sm:px-12 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 size-52 rounded-full border border-white/15" />
          <svg viewBox="0 0 223 156" aria-hidden="true" className="pointer-events-none absolute -bottom-10 right-[30%] h-48 w-auto opacity-[0.08]" data-parallax="0.3">
            <path d="M0 0H111V30H38V66H96V95H38V156H0Z" fill="#fff" />
            <path d="M111 0H223V30H148V62H207V95H148V126H223V156H111Z" fill="#fff" />
          </svg>
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 id="open-title" className="text-[1.85rem] font-light leading-tight text-white sm:text-[2.4rem]">
                Open your demat &amp; trading account <span className="font-semibold">online</span>
              </h2>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-white/90">
                Keep a scanned copy of your PAN card, cancelled cheque, signature and Aadhaar ready in .jpg format, then complete e-KYC and
                e-sign.
              </p>
              <ul className="mt-7 flex flex-wrap gap-3">
                {[
                  { label: "Open an account", href: links.openAccount, icon: ArrowRight },
                  { label: "Account opening procedure", href: links.accountOpeningPdf, icon: FileText },
                  { label: "Re-KYC", href: links.reKyc, icon: RefreshCw },
                ].map((b) => (
                  <li key={b.label}>
                    <SmartLink
                      href={b.href}
                      className="group flex min-h-11 items-center gap-3 rounded-xl bg-white px-4 text-[0.875rem] font-medium text-fe-blue-dark shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {b.label}
                      <b.icon aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white/95 p-5 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur" data-reveal>
              <p className="text-[0.8125rem] font-semibold text-muted">Account charges</p>
              <dl className="mt-2 divide-y divide-line">
                {accountOpening.charges.map((c) => (
                  <div key={c.label} className="flex items-center justify-between gap-4 py-2.5 text-[0.875rem]">
                    <dt className="text-body">{c.label}</dt>
                    <dd className="whitespace-nowrap font-semibold text-ink">{c.value}</dd>
                  </div>
                ))}
              </dl>
              <SmartLink href="/open-account" className="mt-2 inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-fe-blue">
                Open an account <ArrowRight aria-hidden="true" className="size-3.5" />
              </SmartLink>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section aria-labelledby="milestones-title" className="py-16 sm:py-20" data-motion-scope>
        <div className="container-fe">
          <SectionHeading
            id="milestones-title"
            title="Milestones since"
            accent="1995"
            description="From NSE membership in 1995 to depository and portfolio management services today."
          />
        </div>
        <div className="mt-10">
          <MilestoneStrip items={milestones} />
        </div>
        <div className="container-fe mt-4 flex justify-center">
          <MotionToggle label="milestones" />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-fe grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <SectionHeading id="faq-title" align="left" title="Commonly asked" accent="questions" />
            <div className="card mt-8 p-6" data-reveal>
              <p className="font-semibold text-ink">Still have a question?</p>
              <p className="mt-1 text-[0.875rem] text-muted">{contact.hours}</p>
              <div className="mt-5 grid gap-2.5">
                <Magnetic>
                  <ButtonLink href={contact.mobileHref} icon="none" className="w-full">
                    <Phone aria-hidden="true" className="size-4" /> Call {contact.mobile}
                  </ButtonLink>
                </Magnetic>
                <ButtonLink href={contact.whatsapp} variant="secondary" icon="none" className="w-full">
                  <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp us
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="border-t border-line" data-reveal>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} title={f.q} index={i + 1} name="home-faq" defaultOpen={i === 0}>
                {f.a}
              </AccordionItem>
            ))}
            <p className="mt-5 text-[0.875rem] text-body">
              Charters and grievances:{" "}
              <SmartLink href="/investor-information" className="inline-flex items-center gap-1.5 font-semibold text-fe-blue hover:text-fe-blue-dark">
                Investor Information <ArrowRight aria-hidden="true" className="size-4" />
              </SmartLink>
            </p>
          </div>
        </div>
      </section>
    </PageAnimations>
  );
}
