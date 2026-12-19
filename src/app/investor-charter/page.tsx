import type { Metadata } from "next";
import { SmartLink } from "@/components/ui/SmartLink";
import { Landmark, Mail, Phone, Vault } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block, CheckGrid, DaysGrid, DoDontTable, NumberedGrid, StepCards, TimelineList, VisionMission } from "@/components/content/Blocks";
import { LinkPills } from "@/components/content/RichContent";
import { AccordionItem } from "@/components/ui/Accordion";
import { Tabs } from "@/components/ui/Tabs";
import { ButtonLink } from "@/components/ui/Button";
import {
  brokerDosDonts,
  brokerGrievanceLevels,
  brokerMission,
  brokerServices,
  brokerVision,
  defaultInfo,
  defaultSteps,
  dpBusiness,
  dpCharterLinks,
  dpGrievanceMechanism,
  dpMission,
  dpSpecialServices,
  dpTermination,
  dpVision,
  dpServiceDetails,
  dpInvestorRights,
  depositoryComplaintProcess,
  exchangeComplaintTimelines,
} from "@/lib/content/charter";
import { brokerTimelines, docByKey, dpDosDonts, dpResponsibilities, dpTimelines, investorRights } from "@/lib/investor";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Investor Charter",
  description:
    "Investor Charter of FE Securities for stock brokers and for the CDSL depository participant: vision, mission, services, rights of investors, timelines, dos and don’ts and grievance redressal.",
  alternates: { canonical: "/investor-charter" },
};

function BrokerCharter() {
  return (
    <div className="space-y-16">
      <Block id="broker-vision" title="Vision &" accent="mission">
        <VisionMission vision={brokerVision} mission={brokerMission} />
      </Block>
      <Block id="broker-services" title="Services provided to investors by" accent="stockbrokers include">
        <CheckGrid items={brokerServices} cols={3} />
      </Block>
      <Block id="broker-rights" title="Rights of" accent="investors" description={`${investorRights.length} rights every client of a stock broker has.`}>
        <NumberedGrid items={investorRights} />
      </Block>
      <Block id="broker-timelines" title="Various activities of Stock Brokers with" accent="timelines">
        <TimelineList items={brokerTimelines} label="Stock broker activities and expected timelines" />
      </Block>
      <Block id="broker-dos" title="DOs and DON’Ts for" accent="Investors">
        <DoDontTable rows={brokerDosDonts} />
      </Block>
      <Block id="broker-grievance" title="Grievance redressal" accent="mechanism">
        <StepCards
          steps={brokerGrievanceLevels.map((l) => ({
            title: l.level,
            text: l.level === "Level 3" ? (
              <>
                {l.text}
                <span className="mt-3 block">
                  <LinkPills items={[{ label: "SEBI SCORES", href: links.scores }]} />
                </span>
              </>
            ) : (
              l.text
            ),
          }))}
        />
        <div className="mt-8">
          <h3 className="text-[1rem] font-semibold">Timelines for complaint resolution process at Stock Exchanges against stock brokers</h3>
          <div className="mt-4">
            <TimelineList items={exchangeComplaintTimelines} label="Complaint resolution timelines at stock exchanges" />
          </div>
        </div>
      </Block>
      <Block id="broker-default" title="Handling of Investor’s claims / complaints in case of default of a Trading Member /" accent="Clearing Member (TM/CM)">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-[0.9375rem] font-semibold">Steps the stock exchange takes for investors</h3>
            <ol className="mt-3 space-y-2.5">
              {defaultSteps.map((s, i) => (
                <li key={s} className="flex gap-3 text-[0.8125rem] leading-relaxed text-body">
                  <span className="num grid size-6 shrink-0 place-items-center rounded-full bg-fe-blue-50 text-[0.72rem] font-semibold text-fe-blue">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="card p-6">
            <h3 className="text-[0.9375rem] font-semibold">Information available on the stock exchange website</h3>
            <ul className="mt-3 space-y-2.5">
              {defaultInfo.map((s) => (
                <li key={s} className="flex gap-3 text-[0.8125rem] leading-relaxed text-body">
                  <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-fe-green" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>
    </div>
  );
}

function DpCharter() {
  return (
    <div className="space-y-16">
      <Block id="dp-vision" title="Vision &" accent="mission" description="Investor Charter of Depository Participant, CDSL DP ID 12046900.">
        <VisionMission vision={dpVision} mission={dpMission} tone="blue" />
      </Block>
      <Block id="dp-business" title="Details of business transacted by the Depository and" accent="Depository Participant (DP)">
        <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-fe-blue-50 text-fe-blue">
            <Vault aria-hidden="true" className="size-6" strokeWidth={1.75} />
          </span>
          <p className="text-[0.875rem] leading-relaxed text-body">{dpBusiness}</p>
        </div>
      </Block>
      <Block
        id="dp-basic"
        title="Description of services provided by the Depository through Depository Participants (DP) to investors: (1)"
        accent="Basic Services"
        description="Expected Timelines for processing by the DP after receipt of proper documents."
      >
        <DaysGrid items={dpTimelines} />
      </Block>
      <Block id="dp-special" title="Depositories provide special services like pledge, hypothecation, internet based services etc. in addition to their" accent="core services">
        <ul className="grid gap-3 lg:grid-cols-3">
          {dpSpecialServices.map((s) => (
            <li key={s.title} className="card flex flex-col p-6" data-reveal>
              <h3 className="text-[0.9375rem] font-semibold">{s.title}</h3>
              <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-body">{s.text}</p>
              {s.links.length > 0 && <LinkPills className="mt-4" items={s.links} />}
            </li>
          ))}
        </ul>
      </Block>
      <Block id="dp-service-details" title="Depository services" accent="explained">
        <div className="card px-6">
          {dpServiceDetails.map((d, i) => (
            <AccordionItem key={d.title} title={d.title} index={i + 1} name="dp-services">
              <p>{d.text}</p>
            </AccordionItem>
          ))}
        </div>
      </Block>
      <Block id="dp-rights" title="Rights of a demat" accent="account holder">
        <NumberedGrid items={dpInvestorRights} tone="green" />
      </Block>
      <Block id="dp-grievance" title="Grievance redressal" accent="mechanism">
        <div className="card px-6">
          {dpGrievanceMechanism.map((g, i) => (
            <AccordionItem key={g.title} title={g.title} index={i + 1} name="dp-grievance" defaultOpen={i === 0}>
              <ul className="space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-fe-blue" />
                    {p}
                  </li>
                ))}
              </ul>
              {g.links.length > 0 && <LinkPills className="mt-4" items={g.links} />}
            </AccordionItem>
          ))}
        </div>
      </Block>
      <Block id="dp-complaint-process" title="Complaint resolution process at" accent="depositories">
        <StepCards cols={4} steps={depositoryComplaintProcess.steps.slice(0, 4).map((s) => ({ title: s.title, text: s.text }))} />
        <p className="mt-3 rounded-2xl bg-sky px-5 py-3.5 text-[0.8125rem] text-ink">
          <span className="font-semibold">{depositoryComplaintProcess.steps[4].title}: </span>
          {depositoryComplaintProcess.steps[4].text}
        </p>
        <ol className="mt-6 grid gap-3 md:grid-cols-3">
          {depositoryComplaintProcess.simple.map((t, i) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-fe-blue to-fe-blue-dark px-5 py-4 text-[0.875rem] font-medium text-white" data-reveal>
              <span className="num grid size-7 shrink-0 place-items-center rounded-full bg-white/20 text-[0.75rem] font-semibold">{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          {depositoryComplaintProcess.helplines.map((h) => (
            <div key={h.name} className="card p-5">
              <p className="text-[0.75rem] font-semibold uppercase tracking-wide text-muted">{h.name} investor helpline</p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {h.phones.map((ph) => (
                  <SmartLink key={ph} href={`tel:${ph.replace(/\s/g, "")}`} className="num inline-flex items-center gap-1.5 font-semibold text-ink hover:text-fe-blue">
                    <Phone aria-hidden="true" className="size-4 text-fe-blue" /> {ph}
                  </SmartLink>
                ))}
              </p>
              <SmartLink href={`mailto:${h.email}`} className="mt-1.5 inline-flex items-center gap-1.5 text-[0.8125rem] text-fe-blue hover:underline">
                <Mail aria-hidden="true" className="size-4" /> {h.email}
              </SmartLink>
            </div>
          ))}
          <a
            href={depositoryComplaintProcess.image}
            target="_blank"
            rel="noopener noreferrer"
            className="group card flex items-center gap-3 p-3 transition-shadow hover:shadow-lift"
          >
            <Image src={depositoryComplaintProcess.image} alt="" width={680} height={531} className="h-20 w-auto rounded-lg ring-1 ring-line" />
            <span className="text-[0.8125rem] font-semibold text-fe-blue">
              Original chart<span className="sr-only">: complaint resolution process at depositories (opens in a new tab)</span>
            </span>
          </a>
        </div>
      </Block>
      <Block id="dp-termination" title="Guidance pertaining to special circumstances related to market activities: Termination of the" accent="Depository Participant">
        <div className="grid gap-3 rounded-3xl border border-amber-200 bg-amber-50/70 p-6 md:grid-cols-2">
          <p className="text-[0.8125rem] leading-relaxed text-body">
            <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-wide text-amber-700">Special circumstance</span>
            {dpTermination.circumstance}
          </p>
          <p className="text-[0.8125rem] leading-relaxed text-ink">
            <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-wide text-fe-green-dark">Your right</span>
            {dpTermination.timeline}
          </p>
        </div>
      </Block>
      <Block id="dp-responsibilities" title="Your" accent="responsibilities">
        <div className="card px-6">
          <AccordionItem title="Responsibilities of investors" meta={`${dpResponsibilities.length} items`} name="dp-more">
            <NumberedGrid items={dpResponsibilities} cols={2} />
          </AccordionItem>
          <AccordionItem title="Dos and don’ts for investors" meta={`${dpDosDonts.length} items`} name="dp-more">
            <NumberedGrid items={dpDosDonts} cols={2} tone="green" />
          </AccordionItem>
        </div>
      </Block>
      <Block id="dp-links" title="Further" accent="reading">
        <LinkPills items={dpCharterLinks} />
      </Block>
    </div>
  );
}

/** The broker charter PDF from the Links & downloads library, so a replacement uploaded there is linked here too. */
const brokerCharterPdf = docByKey("brokerCharterPdf");

export default function InvestorCharterPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Investor charter"
        title="Investor"
        accent="Charter"
        intro={<p>What you can expect from us as your stock broker and depository participant: our services, your rights, the timelines we work to, and how grievances are resolved.</p>}
        visual="scale"
        facts={[
          { label: "Stock broker", value: <span className="num">INZ000240438</span> },
          { label: "CDSL DP ID", value: <span className="num">12046900</span> },
          { label: "Rights of investors", value: <span className="num">{investorRights.length}</span> },
          { label: "Grievance levels", value: <span className="num">3</span> },
        ]}
      >
        <ButtonLink href="/grievance-redressal" icon="arrow">
          Filing a complaint
        </ButtonLink>
        {brokerCharterPdf && (
          <ButtonLink href={brokerCharterPdf.href} variant="secondary">
            {brokerCharterPdf.title}
          </ButtonLink>
        )}
      </PageHeader>
      <SubNav group="investors" label="Investor pages" />

      <section aria-label="Investor charter" className="container-fe py-12 sm:py-16">
        <Tabs
          label="Choose a charter"
          tabs={[
            { id: "stock-brokers", label: "Stock brokers", icon: <Landmark />, content: <BrokerCharter /> },
            { id: "depository-participant", label: "Depository participant", icon: <Vault />, aliases: ["dp"], content: <DpCharter /> },
          ]}
        />
      </section>

      <RelatedPages hrefs={["/grievance-redressal", "/investor-complaints", "/sebi-scores", "/advisory"]} />
    </PageAnimations>
  );
}
