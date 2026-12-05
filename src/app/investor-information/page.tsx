import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartColumn,
  FileText,
  IdCard,
  Landmark,
  Mail,
  MessageSquareWarning,
  Scale,
  ScrollText,
  Siren,
  Snowflake,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { ButtonLink } from "@/components/ui/Button";
import { AccordionItem } from "@/components/ui/Accordion";
import { SmartLink } from "@/components/ui/SmartLink";
import { linkName } from "@/lib/link-names";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { DocumentLibrary } from "@/components/investor/DocumentLibrary";
import { ReportCalendar } from "@/components/investor/ReportCalendar";
import {
  advisory,
  brokerComplaints,
  brokerTimelines,
  disclaimerText,
  disclosureText,
  docCategories,
  documents,
  dpDosDonts,
  dpResponsibilities,
  dpTimelines,
  investorRights,
  kraLinks,
  nicePlusSteps,
  notices,
  pmsComplaints,
} from "@/lib/investor";
import { attentionInvestors, bankAccounts, contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Investor Information",
  description:
    "Investor charters, monthly complaint data, grievance redressal, SEBI SCORES and ODR, advisories, notices, KYC validation, client bank accounts, policies, forms and disclosures for FE Securities clients.",
  alternates: { canonical: "/investor-information" },
};

const ruleList = "list-disc space-y-2 pl-5 marker:text-fe-blue-200";

function Panel({ title, intro, href, children }: { title: string; intro?: React.ReactNode; href?: string; children: React.ReactNode }) {
  return (
    <div className="card p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-[1.25rem] font-semibold sm:text-[1.4rem]">{title}</h3>
        {href && (
          <SmartLink
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-fe-blue-50 px-3.5 py-1.5 text-[0.78rem] font-semibold text-fe-blue transition-colors hover:bg-fe-blue hover:text-white"
          >
            {linkName(href) ?? title} <ArrowRight aria-hidden="true" className="size-3.5" />
          </SmartLink>
        )}
      </div>
      {intro && <div className="mt-2 max-w-3xl text-[0.875rem] leading-relaxed text-body">{intro}</div>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function PortalLinks({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((p) => (
        <li key={p.label}>
          <SmartLink
            href={p.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-fe-blue-200 bg-white px-3.5 py-1.5 text-[0.8125rem] font-medium text-fe-blue transition-colors hover:bg-fe-blue hover:text-white"
          >
            {p.label}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

function TimelineTable({ label, head, rows }: { label: string; head: [string, string]; rows: readonly { activity: string; timeline: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label={label}>
      <table className="table-fe min-w-[520px]">
        <thead>
          <tr>
            <th scope="col">{head[0]}</th>
            <th scope="col">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.activity}>
              <th scope="row" className="!font-normal">
                {t.activity}
              </th>
              <td>{t.timeline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const quick = [
  {
    icon: Mail,
    title: "Raise a complaint",
    body: (
      <ul className="space-y-0.5">
        {contact.emails.complaints.map((c) => (
          <li key={c.email}>
            <SmartLink href={`mailto:${c.email}`} className="link inline-block break-all py-1 text-[0.78rem]">
              {c.email}
            </SmartLink>
          </li>
        ))}
      </ul>
    ),
  },
  { icon: Siren, title: "Escalation matrix", body: "Four levels, up to our CEO.", href: "/contact#escalation", cta: "Escalation matrix" },
  { icon: Landmark, title: "SEBI SCORES", body: "SEBI’s centralised complaints redress system.", href: links.scores, cta: "SEBI SCORES" },
  { icon: Scale, title: "SMART ODR", body: "Online conciliation and arbitration.", href: links.odr, cta: "SMART ODR portal" },
];

export default function InvestorInformationPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Investor information"
        title="Investor"
        accent="Information"
        intro={
          <p>
            Investor charters, complaint data, grievance procedures, advisories, policies, forms and disclosures, as published by FE
            Securities in line with SEBI and exchange requirements.
          </p>
        }
        visual="shield"
        facts={[
          { label: "Documents & links", value: <span className="num">{documents.length}</span> },
          { label: "Monthly reports", value: <span className="num">{brokerComplaints.reduce((n, y) => n + y.reports.length, 0)}</span> },
          { label: "PMS reports", value: <span className="num">{pmsComplaints.reduce((n, y) => n + y.reports.length, 0)}</span> },
          { label: "Escalation levels", value: <span className="num">4</span> },
        ]}
      >
        <ButtonLink href={links.scores} variant="secondary">
          SEBI SCORES
        </ButtonLink>
        <ButtonLink href={links.odr} variant="secondary">
          SMART ODR
        </ButtonLink>
      </PageHeader>

      {/* Quick help */}
      <section aria-label="Quick help" className="container-fe -mt-2">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quick.map((q) => (
            <li key={q.title} className="card flex gap-3.5 p-5" data-reveal>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-fe-blue-50 text-fe-blue">
                <q.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-ink">{q.title}</p>
                <div className="mt-0.5 text-[0.8125rem] leading-snug text-muted">{q.body}</div>
                {q.href && (
                  <SmartLink href={q.href} className="mt-2 inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-fe-blue hover:text-fe-blue-dark">
                    {q.cta}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </SmartLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Hub */}
      <section aria-labelledby="hub-title" className="py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading id="hub-title" title="Everything an investor" accent="needs to know" />
          <div className="mt-10">
            <Tabs
              variant="side"
              label="Investor information topics"
              tabs={[
                {
                  id: "documents",
                  label: "Documents & forms",
                  icon: <FileText />,
                  content: (
                    <Panel
                      title="Documents, policies and forms"
                      href="/links"
                      intro="Every policy, form and regulatory link from our website, in one searchable list. Documents open from fesecurities.in or the regulator’s site."
                    >
                      <DocumentLibrary documents={documents} categories={docCategories} />
                    </Panel>
                  ),
                },
                {
                  id: "complaints",
                  label: "Complaint data",
                  icon: <ChartColumn />,
                  content: (
                    <Panel
                      title="Investor complaints, monthly data"
                      href="/investor-complaints"
                      intro="Data on complaints received, resolved and pending is published every month. Each square is a month; select a filled square to open that report."
                    >
                      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 xl:grid-cols-2 xl:gap-8">
                        <ReportCalendar data={brokerComplaints} title="Stock broker and depository participant" tone="blue" />
                        <ReportCalendar data={pmsComplaints} title="Portfolio management services (Annexure B)" tone="green" />
                      </div>
                    </Panel>
                  ),
                },
                {
                  id: "grievance",
                  label: "Grievance redressal",
                  icon: <MessageSquareWarning />,
                  content: (
                    <Panel title="Grievance redressal" href="/grievance-redressal">
                      <ol className="grid gap-3 md:grid-cols-3">
                        {[
                          {
                            level: "1",
                            title: "FE Securities",
                            text: "Email the relevant complaint ID. We resolve complaints as soon as possible and in any case within 30 days, and keep in touch with you on your registered email and mobile number.",
                          },
                          {
                            level: "2",
                            title: "Stock exchange or depository",
                            text: "If you are not satisfied, approach NSE (NICE Plus), BSE (e-Complaint) or CDSL through their grievance mechanisms.",
                          },
                          {
                            level: "3",
                            title: "SEBI SCORES or SMART ODR",
                            text: "Lodge the complaint with SEBI on SCORES, or file it on the SMART ODR portal for online conciliation and arbitration.",
                          },
                        ].map((l) => (
                          <li key={l.level} className="relative rounded-2xl bg-sky p-5">
                            <span className="num grid size-9 place-items-center rounded-full bg-fe-blue text-[0.875rem] font-semibold text-white">{l.level}</span>
                            <p className="mt-3 text-[0.75rem] font-semibold text-fe-blue">Level {l.level}</p>
                            <p className="font-semibold text-ink">{l.title}</p>
                            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">{l.text}</p>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-6 grid gap-6 lg:grid-cols-2">
                        <div>
                          <h4 className="text-[0.9375rem] font-semibold text-ink">Complaint email IDs</h4>
                          <dl className="mt-2 divide-y divide-line rounded-xl border border-line text-[0.8125rem]">
                            {contact.emails.complaints.map((c) => (
                              <div key={c.email} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5">
                                <dt className="text-body">{c.label}</dt>
                                <dd>
                                  <SmartLink href={`mailto:${c.email}`} className="link">
                                    {c.email}
                                  </SmartLink>
                                </dd>
                              </div>
                            ))}
                          </dl>
                          <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                            Please quote your service ticket or complaint reference number when raising a complaint on SEBI SCORES or an
                            exchange portal.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-[0.9375rem] font-semibold text-ink">Filing a complaint on NSE NICE Plus</h4>
                          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[0.8125rem] leading-relaxed text-body marker:text-muted">
                            {nicePlusSteps.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ol>
                          <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                            Complaints registered with NSE are resolved within 15 days, failing which they are referred to the exchange’s
                            Investor Grievance Resolution Panel.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-line">
                        <AccordionItem title="SEBI SCORES" name="grievance">
                          <p>
                            SEBI has a centralised web-based complaints redress system called SCORES (SEBI Complaints Redress System).
                            Investors need to register on the SCORES portal to lodge complaints. Mandatory details: name, PAN, address,
                            mobile number and email ID.
                          </p>
                          <p className="mt-3">
                            Investors are advised to first take up their grievance with the intermediary directly. If it remains
                            unresolved, it can be escalated through SCORES.
                          </p>
                        </AccordionItem>
                        <AccordionItem title="BSE grievance" name="grievance">
                          <p>
                            Investors with a grievance against a trading member can register a complaint with BSE for transactions executed
                            on BSE, using the prescribed complaint form or at the nearest Regional Investor Service Centre, with supporting
                            documents, a valid email ID, mobile number and PAN. Complaints can also be lodged online through BSE’s
                            e-Complaint Registration.
                          </p>
                        </AccordionItem>
                        <AccordionItem title="SMART ODR: conciliation and arbitration" name="grievance">
                          <ul className={ruleList}>
                            <li>Approach the market participant first. If not satisfied, escalate on SEBI SCORES or file on SMART ODR.</li>
                            <li>The relevant MII reviews the matter and tries to resolve it within 21 days.</li>
                            <li>If it is not resolved amicably, it can be referred for conciliation (21 days, extendable by 10 days).</li>
                            <li>If conciliation fails, the investor may request arbitration (30 days, extendable by 30 days).</li>
                          </ul>
                        </AccordionItem>
                        <AccordionItem title="Complaint resolution timelines at stock exchanges" name="grievance">
                          <ul className={ruleList}>
                            <li>Additional information sought and complaint provisionally forwarded to the broker: C + 7 working days.</li>
                            <li>Registration and forwarding to the stock broker: C + 8 working days (T day).</li>
                            <li>Amicable resolution: T + 15 working days. Referral to the GRC: T + 16 working days.</li>
                            <li>Complete resolution after GRC: T + 30 working days (T + 45 if more information is needed).</li>
                          </ul>
                        </AccordionItem>
                      </div>

                      <div className="mt-6">
                        <PortalLinks
                          items={[
                            { label: "SEBI SCORES", href: links.scores },
                            { label: "SMART ODR", href: links.odr },
                            { label: "NSE NICE Plus", href: links.nseNicePlus },
                            { label: "BSE e-Complaint", href: links.bseComplaint },
                            { label: "CDSL grievances", href: links.cdslGrievance },
                          ]}
                        />
                      </div>
                    </Panel>
                  ),
                },
                {
                  id: "charter",
                  label: "Investor charter",
                  icon: <Scale />,
                  content: (
                    <Panel title="Investor charter" href="/investor-charter">
                      <div className="border-t border-line">
                        <AccordionItem title="Rights of investors" meta={`${investorRights.length} items`} defaultOpen name="charter">
                          <ul className="grid list-disc gap-x-10 gap-y-2 pl-5 marker:text-fe-blue-200 md:grid-cols-2">
                            {investorRights.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </AccordionItem>
                        <AccordionItem title="Stock broker activities and timelines" meta={`${brokerTimelines.length} items`} name="charter">
                          <TimelineTable label="Stock broker timelines" head={["Activity", "Expected timeline"]} rows={brokerTimelines} />
                        </AccordionItem>
                        <AccordionItem title="Depository participant service timelines" meta="CDSL DP ID 12046900" name="charter">
                          <TimelineTable
                            label="Depository participant timelines"
                            head={["Service", "Timeline after receipt of proper documents"]}
                            rows={dpTimelines}
                          />
                          <p className="mt-4">
                            The Consolidated Account Statement (CAS) is issued 10 days from the end of the month if there were transactions,
                            or half-yearly if there were none.
                          </p>
                        </AccordionItem>
                        <AccordionItem title="Responsibilities of investors (depository)" name="charter">
                          <ul className={ruleList}>
                            {dpResponsibilities.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </AccordionItem>
                        <AccordionItem title="Dos and don’ts for investors (depository)" meta={`${dpDosDonts.length} items`} name="charter">
                          <ol className="list-decimal space-y-2 pl-5 marker:text-muted">
                            {dpDosDonts.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ol>
                        </AccordionItem>
                        <AccordionItem title="Basic Services Demat Account (BSDA)" name="charter">
                          <p>
                            BSDA offers limited services for eligible individuals, to encourage wider financial inclusion. No Annual
                            Maintenance Charge (AMC) applies if holdings are worth up to Rs. 50,000. For holdings between Rs. 50,001 and Rs.
                            2,00,000, AMC of up to Rs. 100 may be charged. For debt securities there is no AMC up to Rs. 1,00,000, and a
                            maximum of Rs. 100 for holdings between Rs. 1,00,001 and Rs. 2,00,000.
                          </p>
                        </AccordionItem>
                      </div>
                      <p className="mt-5">
                        <SmartLink href={links.investorCharterPage} className="link text-[0.875rem] font-medium">
                          Investor charter
                        </SmartLink>
                      </p>
                    </Panel>
                  ),
                },
                {
                  id: "advisory",
                  aliases: ["notices"],
                  label: "Advisory & notices",
                  icon: <BookOpen />,
                  content: (
                    <Panel title="Advisory for investors" href="/advisory">
                      <ol className="grid gap-3 md:grid-cols-2">
                        {advisory.map((a, i) => (
                          <li key={a.slice(0, 30)} className="flex gap-3 rounded-xl bg-sky p-4 text-[0.8125rem] leading-relaxed text-body">
                            <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-semibold text-fe-blue">
                              {i + 1}
                            </span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ol>
                      <h4 className="mt-8 text-[1.0625rem] font-semibold text-ink">Notices</h4>
                      <dl className="mt-3 grid gap-3 md:grid-cols-2">
                        {notices.map((n) => (
                          <div key={n.title} className="rounded-xl border border-line p-4">
                            <dt className="text-[0.875rem] font-semibold text-ink">{n.title}</dt>
                            <dd className="mt-1 text-[0.8125rem] leading-relaxed text-body">{n.body}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-4 border-t border-line">
                        <AccordionItem title="All ‘Attention investors’ messages">
                          <ul className={ruleList}>
                            {attentionInvestors.map((t) => (
                              <li key={t.slice(0, 30)}>{t}</li>
                            ))}
                          </ul>
                        </AccordionItem>
                      </div>
                    </Panel>
                  ),
                },
                {
                  id: "kyc",
                  aliases: ["bank-accounts"],
                  label: "KYC & bank accounts",
                  icon: <IdCard />,
                  content: (
                    <Panel
                      title="Verifying KYC details registered with a KRA"
                      href="/kyc-validation"
                      intro="Under SEBI circular SEBI/HO/MIRSD/FATF/P/CIR/2023/0144 dated 11 August 2023, KYC Registration Agencies (KRAs) validate clients’ KYC details. Your email ID and mobile number registered with the KRA must be verified."
                    >
                      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                        <div className="space-y-3 text-[0.8125rem] leading-relaxed text-body">
                          <p className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-ink">
                            <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-600" />
                            Clients cannot trade on any exchange or manage open positions until they meet KYC requirements. Trading and demat
                            accounts stay deactivated until KRA details are updated and validated.
                          </p>
                          <p>
                            <span className="font-semibold text-ink">If your details are incorrect,</span> email{" "}
                            <SmartLink href={`mailto:${contact.emails.official}`} className="link">
                              {contact.emails.official}
                            </SmartLink>{" "}
                            a duly filled and signed KRA form with photo, and self-attested copies of your PAN and Aadhaar. We will update your
                            KRA record, after which you will receive an SMS and email to validate (check your spam folder). Records and trading
                            access are updated within 5 to 7 working days of validation.
                          </p>
                          <p>
                            <span className="font-semibold text-ink">To find your KRA,</span> visit cvlkra.com, open “KYC Inquiry”, enter your
                            PAN and the captcha, and check the KRA column. KYC status can be On Hold, Registered or Validated.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-[0.875rem] font-semibold text-ink">Validate your mobile and email with your KRA</h4>
                          <div className="mt-3">
                            <PortalLinks items={[{ label: "cvlkra.com (KYC inquiry)", href: "https://www.cvlkra.com/" }, ...kraLinks.map((k) => ({ label: k.name, href: k.href }))]} />
                          </div>
                        </div>
                      </div>

                      <div id="client-bank-accounts" className="mt-8 border-t border-line pt-6">
                        <h4 className="text-[1.0625rem] font-semibold text-ink">Client bank accounts</h4>
                        <p className="mt-1 max-w-3xl text-[0.8125rem] leading-relaxed text-body">
                          FE Securities Pvt. Ltd. can receive money from and pay money to investors only through designated client bank
                          accounts. These are also disclosed to the stock exchanges and shown on their websites under “Know / Locate your Stock
                          Broker”. Please use only the following accounts.
                        </p>
                        <div className="mt-4 grid gap-3 lg:grid-cols-2">
                          {bankAccounts.map((b) => (
                            <div key={b.accountNumber} className="rounded-2xl border border-line bg-gradient-to-br from-white to-sky p-5">
                              <p className="text-[0.75rem] text-muted">{b.purpose}</p>
                              <p className="mt-0.5 text-[1.0625rem] font-semibold text-ink">{b.bank}</p>
                              <dl className="mt-3 divide-y divide-line text-[0.8125rem]">
                                {[
                                  { k: "Account name", v: b.accountName },
                                  { k: "Account number", v: b.accountNumber },
                                  { k: "IFSC", v: b.ifsc },
                                  { k: "MICR", v: b.micr },
                                  { k: "UPI ID", v: b.upi },
                                ].map((row) => (
                                  <div key={row.k} className="flex items-center justify-between gap-4 py-2">
                                    <dt className="text-body">{row.k}</dt>
                                    <dd className="flex items-center gap-2">
                                      <span className="num text-right font-medium text-ink">{row.v}</span>
                                      {row.k !== "Account name" && <CopyButton value={row.v} label={`${b.bank} ${row.k}`} />}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Panel>
                  ),
                },
                {
                  id: "freezing",
                  aliases: ["evoting"],
                  label: "Freezing & e-voting",
                  icon: <Snowflake />,
                  content: (
                    <div className="grid gap-4 lg:grid-cols-2">
                      <Panel title="Voluntary freezing of your trading account">
                        <p className="-mt-3 text-[0.875rem] leading-relaxed text-body">
                          To freeze or unfreeze your trading account, email{" "}
                          <SmartLink href={`mailto:${contact.emails.stopTrade}`} className="link">
                            {contact.emails.stopTrade}
                          </SmartLink>{" "}
                          or send an SMS to{" "}
                          <a href="sms:+919910334461" className="link num">
                            9910334461
                          </a>
                          .
                        </p>
                        <div className="mt-5">
                          <PortalLinks
                            items={[
                              { label: "Policy for Voluntary Freezing of Clients’ Online Access", href: links.freezingPolicyPdf },
                              { label: "Request for Freezing", href: links.freezingRequestPdf },
                            ]}
                          />
                        </div>
                      </Panel>
                      <Panel title="e-Voting and collateral">
                        <p className="-mt-3 text-[0.875rem] leading-relaxed text-body">
                          Every eligible shareholder can vote on resolutions proposed by companies through the depositories’ e-voting
                          platforms.
                        </p>
                        <div className="mt-5">
                          <PortalLinks
                            items={[
                              { label: "CDSL e-Voting", href: links.cdslEvoting },
                              { label: "NSDL e-Voting", href: links.nsdlEvoting },
                              { label: "Check client collateral details (NSE)", href: links.clientCollateral },
                            ]}
                          />
                        </div>
                      </Panel>
                    </div>
                  ),
                },
                {
                  id: "disclaimer",
                  aliases: ["disclosure"],
                  label: "Disclaimer",
                  icon: <ScrollText />,
                  content: (
                    <Panel title="Disclaimer and disclosure" href="/disclaimer">
                      <div className="grid gap-8 text-[0.8125rem] leading-[1.75] text-body xl:grid-cols-2">
                        <div>
                          <h4 className="mb-2 font-semibold text-ink">Disclaimer</h4>
                          <div className="space-y-3">
                            {disclaimerText.map((p) => (
                              <p key={p.slice(0, 30)}>{p}</p>
                            ))}
                          </div>
                          <SmartLink href={links.disclaimerPage} className="link mt-3 inline-block font-medium">
                            Disclaimer
                          </SmartLink>
                        </div>
                        <div>
                          <h4 className="mb-2 font-semibold text-ink">Disclosure</h4>
                          <div className="space-y-3">
                            {disclosureText.map((p) => (
                              <p key={p.slice(0, 30)}>{p}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Panel>
                  ),
                },
              ]}
            />
          </div>
          <p className="mt-8 text-center text-[0.875rem] text-muted" data-reveal>
            Can’t find something?{" "}
            <SmartLink href="/contact" className="link font-medium">
              Contact us
            </SmartLink>{" "}
            or email{" "}
            <SmartLink href={`mailto:${contact.emails.official}`} className="link font-medium">
              {contact.emails.official}
            </SmartLink>
            .
          </p>
        </div>
      </section>
    </PageAnimations>
  );
}
