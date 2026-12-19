import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { Building2, Check, Eye, Mail, Phone, Target } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { Tilt } from "@/components/motion/Tilt";
import { MilestoneExplorer } from "@/components/about/MilestoneExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { authorisedPersons, contact, empanelments, keyPeople, links, memberships, registrations, team, whyUs } from "@/lib/site";
import { telHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "FE Securities Pvt. Ltd. was established in 1995 in New Delhi by Sh. Sanjay Kaul and Sh. Ajai Bahadur. Our history, leadership, memberships and regulatory details.",
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    year: "1995",
    title: "Founded in New Delhi",
    text: "31 May 1995: formation of FE Securities Pvt. Ltd. by Sh. Sanjay Kaul and Sh. Ajai Bahadur. 8 August 1995: NSE Capital Markets licence.",
  },
  { year: "2005", title: "BSE Capital Market", text: "22 September 2005: BSE Capital Markets licence." },
  { year: "2006", title: "NSE Futures & Options", text: "29 March 2006: NSE F&O (SCM) licence." },
  {
    year: "2016",
    title: "Depository participant with CDSL",
    text: "30 June 2016: DP licence with CDSL, SEBI registration IN-DP-273-2016 (DP ID 12046900).",
  },
  { year: "2022", title: "Expanding our services", text: "1 April 2022: decision to expand our services and offerings." },
  {
    year: "Today",
    title: "Portfolio management",
    text: "FE Securities is registered with SEBI as a portfolio manager, Registration No. INP000009269.",
  },
];

const mission = [
  "To provide high quality and dependable service through innovation, capacity enhancement and use of technology.",
  "To establish and maintain a relationship of trust and ethics with the investors.",
  "To observe the highest standard of compliances and transparency.",
  "To always keep ‘protection of investors’ interest’ as goal while providing service.",
  "To ensure confidentiality of information shared by investors unless such information is required to be provided in furtherance of discharging legal obligations, or investors have provided specific consent to share it.",
];

function Table({ label, children, minWidth = "min-w-[640px]" }: { label: string; children: React.ReactNode; minWidth?: string }) {
  return (
    <div className="card overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
      <table className={`table-fe ${minWidth}`}>{children}</table>
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="About us"
        title="About"
        accent="FE Securities"
        intro={
          <p>
            Established in 1995 in New Delhi by Sh. Sanjay Kaul and Sh. Ajai Bahadur. A stock broker on NSE and BSE, a depository
            participant with CDSL and a SEBI registered portfolio manager.
          </p>
        }
        visual="fe"
        facts={[
          { label: "Established", value: "1995, New Delhi" },
          { label: "Exchanges", value: "NSE & BSE" },
          { label: "Depository", value: "CDSL" },
          { label: "PMS Reg. No.", value: <span className="num">INP000009269</span> },
        ]}
      >
        <ButtonLink href="#milestones" icon="arrow">
          Our journey
        </ButtonLink>
        <ButtonLink href="#regulatory" variant="secondary">
          Regulatory details
        </ButtonLink>
      </PageHeader>

      {/* Milestones */}
      <section id="milestones" aria-labelledby="milestones-title" className="scroll-mt-24 bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="milestones-title"
            title="Built block by block"
            accent="since 1995"
            description="Pick a year and watch the blocks rebuild it."
          />
          <div className="mt-10" data-reveal>
            <MilestoneExplorer items={timeline} />
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section aria-labelledby="vision-title" className="py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading id="vision-title" title="Vision &" accent="mission" />
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fe-green to-fe-green-dark p-7 text-white sm:p-9" data-reveal>
              <span className="grid size-12 place-items-center rounded-2xl bg-white/15">
                <Eye aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-[0.875rem] font-semibold uppercase tracking-wide text-white/90">Our vision</h3>
              <p className="mt-2 text-[1.25rem] font-light leading-snug sm:text-[1.45rem]">
                To follow the highest standards of ethics and compliances while facilitating the trading by clients in securities in a fair
                and transparent manner, so as to contribute in creation of wealth for investors.
              </p>
            </div>
            <div className="card p-7 sm:p-9" data-reveal>
              <span className="grid size-12 place-items-center rounded-2xl bg-fe-blue-50 text-fe-blue">
                <Target aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-[0.875rem] font-semibold uppercase tracking-wide text-muted">Our mission</h3>
              <ol className="mt-3 space-y-3">
                {mission.map((m, i) => (
                  <li key={m} className="flex gap-3 text-[0.875rem] leading-relaxed text-body">
                    <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-fe-blue-50 text-[0.75rem] font-semibold text-fe-blue">
                      {i + 1}
                    </span>
                    {m}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[0.75rem] text-muted">As stated in our Investor Charter for stock brokers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="people-title" className="bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading id="people-title" title="Meet the" accent="team" />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {team.map((p) => (
              <li key={p.name} data-reveal>
                <Tilt max={5} className="card flex h-full flex-col p-6">
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue to-fe-green text-lg font-semibold text-white"
                    >
                      {p.initials}
                    </span>
                    <div>
                      <h3 className="text-[1.0625rem] font-semibold">{p.name}</h3>
                      <p className="text-[0.8125rem] font-medium text-fe-blue">{p.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-[0.875rem] leading-relaxed text-body">{p.bio}</p>
                  {p.phone && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4 text-[0.8125rem]">
                    <SmartLink href={telHref(p.phone)} className="num inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-ink hover:text-fe-blue">
                      <Phone aria-hidden="true" className="size-3.5 text-fe-blue" /> {p.phone}
                    </SmartLink>
                    <SmartLink href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-ink hover:text-fe-blue">
                      <Mail aria-hidden="true" className="size-3.5 text-fe-blue" /> {p.email}
                    </SmartLink>
                  </div>
                  )}
                </Tilt>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why us + empanelments */}
      <section id="why-us" aria-labelledby="why-title" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading id="why-title" title="Why" accent="FE Securities?" />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w, i) => (
              <li key={w} className="group card flex gap-3.5 p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift" data-reveal>
                <span className="num grid size-8 shrink-0 place-items-center rounded-full bg-fe-green-50 text-[0.8125rem] font-semibold text-fe-green-dark transition-colors duration-300 group-hover:bg-fe-green group-hover:text-white">
                  {i + 1}
                </span>
                <span className="text-[0.875rem] leading-relaxed text-body">{w}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-fe-blue-200 bg-sky px-6 py-5 sm:flex-row sm:justify-center" data-reveal>
            <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-ink">
              <Building2 aria-hidden="true" className="size-4 text-fe-blue" /> We are empanelled with
            </p>
            <ul className="flex flex-wrap justify-center gap-2">
              {empanelments.map((e) => (
                <li key={e} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink">
                  <Check aria-hidden="true" className="size-3.5 text-fe-green" strokeWidth={2.5} />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Regulatory */}
      <section id="regulatory" aria-labelledby="reg-title" className="scroll-mt-24 bg-sky py-16 sm:py-20">
        <div className="container-fe">
          <SectionHeading
            id="reg-title"
            title="Registration &"
            accent="membership details"
            description="Basic details of the SB such as registration number, registered address of Head Office and branches if any."
          />
          <div className="mt-10">
            <Tabs
              label="Regulatory details"
              tabs={[
                {
                  id: "reg-broker",
                  label: "Broker & DP",
                  content: (
                    <Table label="Stock broker and depository details" minWidth="min-w-[720px]">
                      <thead>
                        <tr>
                          <th scope="col">Stock broker / depository</th>
                          <th scope="col">Registration no.</th>
                          <th scope="col">Registered address</th>
                          <th scope="col">Branch</th>
                          <th scope="col">Contact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { type: "Stock broker, NSE & BSE", reg: "INZ000240438" },
                          { type: "Depository participant, CDSL", reg: "IN-DP-273-2016" },
                        ].map((r) => (
                          <tr key={r.reg}>
                            <th scope="row">
                              FE Securities Pvt. Ltd.
                              <span className="block text-[0.75rem] font-normal text-muted">{r.type}</span>
                            </th>
                            <td className="num font-medium text-ink">{r.reg}</td>
                            <td>{contact.address.full}</td>
                            <td>No</td>
                            <td className="num">
                              011 23350670
                              <br />
                              011 23350672
                              <br />
                              {contact.mobileDigits}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ),
                },
                {
                  id: "reg-memberships",
                  label: "Memberships",
                  content: (
                    <ul className="grid gap-4 sm:grid-cols-3">
                      {memberships.map((m) => (
                        <li key={m.exchange + m.segment} className="card p-5">
                          <p className="text-[0.8125rem] font-semibold text-fe-blue">{m.exchange}</p>
                          <p className="mt-1 text-[1.0625rem] font-semibold text-ink">{m.segment}</p>
                          <p className="num mt-3 text-[0.8125rem] text-muted">Member since {m.date}</p>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "reg-ids",
                  label: "Identification numbers",
                  content: (
                    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {registrations.map((r) => (
                        <div key={r.label} className="card px-5 py-4">
                          <dt className="text-[0.75rem] text-muted">{r.label}</dt>
                          <dd className="num mt-1 font-semibold text-ink">{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ),
                },
                {
                  id: "reg-kmp",
                  label: "Key personnel",
                  content: (
                    <Table label="Key managerial personnel, including the compliance officer">
                      <caption className="pb-3 text-left text-[0.875rem] font-semibold text-ink">Names and contact details of all Key Managerial Personnel including the Compliance Officer</caption>
                      <thead>
                        <tr>
                          <th scope="col">Name</th>
                          <th scope="col">Designation</th>
                          <th scope="col">Landline / mobile</th>
                          <th scope="col">Email</th>
                        </tr>
                      </thead>
                      <tbody>
                        {keyPeople.map((p) => (
                          <tr key={p.name}>
                            <th scope="row">{p.name}</th>
                            <td>{p.role === "Designated Director & CEO" ? "Designated Director" : p.role}</td>
                            <td className="num">{p.phone.replace(/-/g, "")}</td>
                            <td>
                              <SmartLink href={`mailto:${p.email}`} className="link">
                                {p.email}
                              </SmartLink>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ),
                },
                {
                  id: "reg-ap",
                  label: "Authorised persons",
                  content: (
                    <>
                      <Table label="Details of authorised persons" minWidth="min-w-[820px]">
                        <caption className="pb-3 text-left text-[0.875rem] font-semibold text-ink">Details of Authorized Persons: List of Authorised Persons (AP)</caption>
                        <thead>
                          <tr>
                            <th scope="col">Authorised person</th>
                            <th scope="col">AP code (exchange-wise)</th>
                            <th scope="col">Status</th>
                            <th scope="col">Registered address</th>
                            <th scope="col">Terminal allotted / no.</th>
                          </tr>
                        </thead>
                        <tbody>
                          {authorisedPersons.map((a) => (
                            <tr key={a.code}>
                              <th scope="row">{a.name}</th>
                              <td>
                                <span className="num text-ink">{a.code}</span>
                                <span className="block text-[0.75rem] text-muted">{a.segment}</span>
                              </td>
                              <td className="text-fe-green-dark">{a.status}</td>
                              <td>{a.address}</td>
                              <td className="num">{a.terminals}</td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                      <p className="mt-4 text-[0.875rem] text-body">
                        List of Authorised Persons (AP) Cancelled by Members on Account of Disciplinary Reasons:{" "}
                        <span className="font-semibold text-ink">NA</span>
                      </p>
                    </>
                  ),
                },
              ]}
            />
            <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.875rem]" data-reveal>
              <SmartLink href="/investor-information" className="link font-medium">
                Investor information
              </SmartLink>
              <SmartLink href={links.investorCharterPage} className="link font-medium">
                Investor charter
              </SmartLink>
            </p>
          </div>
        </div>
      </section>
    </PageAnimations>
  );
}
