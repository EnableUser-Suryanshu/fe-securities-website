import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, ArrowUpRight, Check, FileText, Globe, Landmark, LogOut, Monitor, Phone, RefreshCw, Smartphone, Apple, UserPlus, Wallet } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { ServiceArt } from "@/components/home/ServiceArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { IconTile, ServiceIcon } from "@/components/ui/ServiceIcon";
import { Tabs } from "@/components/ui/Tabs";
import { accountOpening, pmsExplainer, services, type Service } from "@/lib/services";
import { accountOpeningNote, contact, links, optionsPrecautions, platforms } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Equities on NSE and BSE, NSE F&O, IPO applications, Sovereign Gold Bonds, SEBI registered PMS and CDSL depository services from FE Securities.",
  alternates: { canonical: "/services" },
};

const PLATFORM_ICONS = { web: Globe, ios: Apple, android: Smartphone, exe: Monitor, call: Phone } as const;

const accountServices = [
  { title: "Open an account", text: "Online account opening with e-KYC and e-sign.", href: links.openAccount, icon: UserPlus },
  { title: "Re-KYC", text: "Update or re-verify your KYC details online.", href: links.reKyc, icon: RefreshCw },
  { title: "Account closure", text: "Request closure of your account online.", href: links.closure, icon: LogOut },
  { title: "Fund transfer", text: "Transfer funds to your trading account.", href: links.fundTransfer, icon: Wallet },
  { title: "Back office access", text: "Financial statements, scrip reports and demat holdings.", href: links.backOffice, icon: Landmark },
];

function ServicePanel({ s }: { s: Service }) {
  return (
    <article className="card overflow-hidden">
      <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div>
          <div className="flex items-center gap-4">
            <IconTile icon={s.icon} size="lg" />
            <div>
              <p className="text-[0.75rem] font-semibold uppercase tracking-wide text-fe-green-dark">{s.category}</p>
              <h3 className="text-[1.375rem] font-semibold leading-tight sm:text-[1.6rem]">{s.title}</h3>
            </div>
          </div>
          <div className="prose-fe mt-5 text-[0.9375rem] leading-[1.75] text-body">
            {s.body.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" data-pop-group>
            {s.highlights.map((h) => (
              <li key={h} data-pop className="flex items-center gap-1.5 rounded-full bg-fe-green-50 px-3 py-1.5 text-[0.8125rem] font-medium text-ink">
                <Check aria-hidden="true" className="size-3.5 shrink-0 text-fe-green" strokeWidth={2.5} />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={s.id === "pms" ? "/pms" : `/services/${s.id}`} icon="arrow">
              {s.title}
            </ButtonLink>
            {s.links.map((l, i) =>
              i === 0 ? (
                <ButtonLink key={l.href + l.label} href={l.href === "#platforms" ? "/start-investing" : l.href} variant="secondary" icon={l.href.startsWith("#") ? "arrow" : "auto"}>
                  {l.label}
                </ButtonLink>
              ) : (
                <SmartLink key={l.href + l.label} href={l.href} className="link text-[0.875rem] font-medium">
                  {l.label}
                </SmartLink>
              ),
            )}
          </div>
        </div>
        <div className="hidden items-center justify-center rounded-2xl bg-gradient-to-br from-sky to-fe-green-50/60 p-6 sm:flex xl:self-stretch" data-svg-draw>
          <ServiceArt id={s.id} className="h-auto w-full max-w-[12rem]" />
        </div>
      </div>

      {s.id === "derivatives" && (
        <div className="border-t border-amber-200 bg-amber-50 px-6 py-5 sm:px-8">
          <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-ink">
            <AlertTriangle aria-hidden="true" className="size-4 text-amber-600" /> Precautions for clients dealing in options
          </p>
          <p className="mt-1 text-[0.8125rem] text-body">{optionsPrecautions.intro}</p>
          <ol className="mt-2 grid gap-x-8 gap-y-1 text-[0.8125rem] leading-relaxed text-body md:grid-cols-2">
            {optionsPrecautions.points.map((p, i) => (
              <li key={p}>
                {String.fromCharCode(97 + i)}) {p}
              </li>
            ))}
          </ol>
        </div>
      )}

      {s.id === "pms" && (
        <div className="border-t border-line bg-mist px-6 py-6 sm:px-8">
          <h4 className="text-[0.9375rem] font-semibold text-ink">What is portfolio management?</h4>
          <dl className="mt-3 grid gap-3 md:grid-cols-2">
            {[...pmsExplainer, { title: "Who it is for", text: "PMS is often suitable for high-net-worth individuals (HNIs) or institutional investors who seek professional management." }].map((e) => (
              <div key={e.title} className="rounded-xl bg-white p-4">
                <dt className="text-[0.8125rem] font-semibold text-ink">{e.title}</dt>
                <dd className="mt-1 text-[0.8125rem] leading-relaxed text-body">{e.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </article>
  );
}

export default function ServicesPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Products & services"
        title="Products"
        accent="& Services"
        intro={
          <p>
            We at FE Securities offer you a wide array of financial products and services to choose from. We continue to explore the financial markets locally and globally to keep an eye out for best practices as well as services that we can incorporate into our system.
          </p>
        }
        visual="candles"
        facts={[
          { label: "Exchanges", value: "NSE and BSE" },
          { label: "Segments", value: "Cash, equity F&O" },
          { label: "Depository", value: "CDSL" },
          { label: "PMS", value: <span className="num">INP000009269</span> },
        ]}
      >
        <ButtonLink href={links.openAccount} icon="none">
          Open an account
        </ButtonLink>
        <ButtonLink href="#platforms" variant="secondary" icon="arrow">
          Trading platforms
        </ButtonLink>
      </PageHeader>

      {/* Service explorer */}
      <section aria-labelledby="explore-title" className="py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="explore-title"
            title="Choose a"
            accent="product"
            description="Six products and services, from your first equity trade to discretionary portfolio management."
          />
          <div className="mt-10">
            <Tabs
              variant="side"
              label="Products and services"
              tabs={services.map((s) => ({
                id: s.id,
                label: s.title,
                icon: <ServiceIcon icon={s.icon} />,
                content: <ServicePanel s={s} />,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section id="platforms" aria-labelledby="platforms-title" className="scroll-mt-24 bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="platforms-title"
            title="Trading"
            accent="platforms"
            description="We want you to have the power in your hands to decide how you trade or invest, by giving you all the options that exist to choose from."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {platforms.map((p) => {
              const Icon = PLATFORM_ICONS[p.id];
              return (
                <li key={p.id} data-reveal>
                  <div className="group card relative flex h-full flex-col p-5 transition-[transform,box-shadow] duration-500 [--stretch-radius:1.125rem] hover:-translate-y-1 hover:shadow-lift">
                    <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                    </span>
                    <span className="mt-4 font-semibold text-ink">{p.name}</span>
                    <span className="mt-1 flex-1 text-[0.8125rem] leading-relaxed text-muted">{p.description}</span>
                    <SmartLink href={p.href} className="stretched-link num mt-4 inline-flex items-center gap-1 self-start text-[0.8125rem] font-semibold text-fe-blue">
                      {p.cta}
                      <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-[0.8125rem] text-muted" data-reveal>
            Call &amp; trade desk: landline <span className="num">{contact.landlineDisplay}</span>, mobile{" "}
            <span className="num">{contact.mobile}</span>.
          </p>
        </div>
      </section>

      {/* Account opening */}
      <section id="open-account" aria-labelledby="open-title" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="open-title"
            title="Opening a demat &"
            accent="trading account"
            description="The procedure for opening a demat and trading account, as published by FE Securities."
          />
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <Tabs
              align="left"
              label="Account opening procedure"
              tabs={[
                {
                  id: "documents-online",
                  label: "Documents",
                  content: (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {accountOpening.online.map((d, i) => (
                        <li key={d.title} className="card flex gap-3 p-4">
                          <span className="num grid size-7 shrink-0 place-items-center rounded-full bg-fe-blue-50 text-[0.75rem] font-semibold text-fe-blue">
                            {i + 1}
                          </span>
                          <span>
                            <span className="block text-[0.875rem] font-semibold text-ink">{d.title}</span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-body">{d.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "income-proof",
                  label: "F&O income proof",
                  content: (
                    <div className="card p-5 sm:p-6">
                      <p className="text-[0.875rem] font-semibold text-ink">Income proof for F&amp;O trading (any one)</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {accountOpening.incomeProof.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-[0.8125rem] leading-relaxed text-body">
                            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fe-green" strokeWidth={2.5} />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                },
                {
                  id: "please-note",
                  label: "Please note",
                  content: (
                    <div className="card p-5 sm:p-6">
                      <ul className="space-y-2.5 text-[0.8125rem] leading-relaxed text-body">
                        {[...accountOpening.notes, accountOpeningNote].map((n) => (
                          <li key={n} className="flex items-start gap-2">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-fe-blue" />
                            {n}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 border-t border-line pt-4 text-[0.78rem] leading-relaxed text-muted">
                        Courier address: FE Securities Pvt. Ltd., 814 Arunachal Building, 19 Barakhamba Road, New Delhi 110001. Support:{" "}
                        <span className="num">011-23350670 / {contact.mobileDigits}</span>.
                      </p>
                    </div>
                  ),
                },
              ]}
            />
            <aside className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fe-blue to-fe-blue-dark p-6 text-white sm:p-7 lg:mt-[4.25rem]" data-reveal>
              <h3 className="text-[1.125rem] font-semibold text-white">Charges</h3>
              <dl className="mt-3 divide-y divide-white/15">
                {accountOpening.charges.map((c) => (
                  <div key={c.label} className="flex items-center justify-between gap-4 py-3 text-[0.875rem]">
                    <dt className="text-white/90">{c.label}</dt>
                    <dd className="whitespace-nowrap font-semibold">{c.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <ButtonLink href={links.openAccount} variant="white" icon="none">
                  Open an account
                </ButtonLink>
                <SmartLink
                  href={links.accountOpeningPdf}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-5 text-[0.875rem] font-medium text-white hover:bg-white/10"
                >
                  <FileText aria-hidden="true" className="size-4" /> Account opening procedure
                </SmartLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Account services */}
      <section id="account-services" aria-labelledby="acct-title" className="scroll-mt-24 pb-16 sm:pb-20">
        <div className="container-fe">
          <div className="rounded-3xl bg-sky p-6 sm:p-8">
            <h2 id="acct-title" className="text-center text-[1.5rem] font-light text-ink sm:text-[1.75rem]">
              For existing <span className="font-semibold text-fe-blue">clients</span>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {accountServices.map((a) => (
                <li key={a.title}>
                  <div className="group relative flex h-full items-start gap-3 rounded-2xl bg-white p-4 transition-shadow hover:shadow-lift">
                    <a.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fe-blue" strokeWidth={1.75} />
                    <span>
                      <SmartLink href={a.href} className="stretched-link flex items-center gap-1 text-[0.875rem] font-semibold text-ink group-hover:text-fe-blue">
                        {a.title}
                        <ArrowRight aria-hidden="true" className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </SmartLink>
                      <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">{a.text}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageAnimations>
  );
}
