import type { ReactNode } from "react";
import { AlertTriangle, ArrowUpRight, Check, Globe, Monitor, Phone, Smartphone } from "lucide-react";
import { PageHeader, type Fact } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Block } from "@/components/content/Blocks";
import { ServiceArt } from "@/components/home/ServiceArt";
import { ButtonLink } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Preset } from "@/components/three/voxels";
import { services } from "@/lib/services";
import { contact, links, optionsPrecautions } from "@/lib/site";
import { isFile } from "@/lib/utils";

/** The four ways to trade, worded as on the official equities, derivatives and start-investing pages. */
export const waysToTrade = [
  {
    key: "a",
    title: "Web Based",
    icon: Globe,
    text: "Trading/Investing via our website as the name suggests.",
    cta: { label: "Log in to web trading", href: links.webTrade },
  },
  {
    key: "b",
    title: "Mobile Based",
    icon: Smartphone,
    text: "Whether you are an android user or an Ios user, we have app for both platforms available to choose from for placing your orders with us. This is also a great option for anyone on the go.",
    ctas: [
      { label: "Android app", href: links.androidApp },
      { label: "iOS app", href: links.iosApp },
    ],
  },
  {
    key: "c",
    title: "Exe Based",
    icon: Monitor,
    text: "This facility is only available to those who use a machine with a windows operating system as exe files only run on Windows. You can download the exe application file and install it. For Mac users we suggest using either our web based or mobile based services.",
    cta: { label: "Download for Windows", href: links.exeTrade },
  },
  {
    key: "d",
    title: "Call & Trade",
    icon: Phone,
    text: `We even give you the option if you dont want to use any of the above, you want to go old school, we have got you covered. You can call our trading desk and place orders with them directly. Our contact numbers are Landline : 011-23350670/0672, 23317382/7385, mobile: ${contact.mobile}`,
    cta: { label: "Call 011-23350670", href: "tel:01123350670" },
  },
] as const;

export function WaysToTrade() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {waysToTrade.map((w) => (
        <li key={w.key} className="group card flex flex-col p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift" data-reveal>
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <w.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </span>
            <span className="num text-[0.8125rem] font-semibold text-muted">{w.key})</span>
          </div>
          <h3 className="mt-4 font-semibold">{w.title}</h3>
          <p className="mt-1.5 flex-1 text-[0.8125rem] leading-relaxed text-body">{w.text}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {("ctas" in w ? w.ctas : [w.cta]).map((c) => (
              <SmartLink key={c.href} href={c.href} className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-fe-blue hover:text-fe-blue-dark">
                {c.label}
                {(c.href.startsWith("http") || isFile(c.href)) && <ArrowUpRight aria-hidden="true" className="size-3.5" />}
              </SmartLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function OptionsPrecautions() {
  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7">
      <p className="flex items-center gap-2 font-semibold text-ink">
        <AlertTriangle aria-hidden="true" className="size-5 text-amber-600" /> Precautions for clients dealing in options
      </p>
      <p className="mt-1.5 text-[0.8125rem] text-body">{optionsPrecautions.intro}</p>
      <ol className="mt-4 grid gap-2.5 md:grid-cols-2">
        {optionsPrecautions.points.map((p, i) => (
          <li key={p} className="flex gap-2.5 rounded-xl bg-white/80 px-4 py-3 text-[0.8125rem] leading-relaxed text-body">
            <span className="font-semibold text-amber-700">{String.fromCharCode(97 + i)})</span>
            {p}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Detail page for one product or service: hero with its own 3D sculpture, the official description,
 * a self-drawing illustration, service-specific sections and related services.
 */
export function ServiceDetail({
  id,
  title,
  accent,
  visual,
  facts,
  children,
  related,
}: {
  id: string;
  title: string;
  accent: string;
  visual: Preset;
  facts?: Fact[];
  children?: ReactNode;
  related: string[];
}) {
  const s = services.find((x) => x.id === id)!;
  return (
    <PageAnimations>
      <PageHeader
        crumb={s.title}
        title={title}
        accent={accent}
        intro={<p>{s.short}</p>}
        visual={visual}
        facts={facts}
      >
        {s.links.slice(0, 2).map((l, i) => (
          <ButtonLink key={l.href + l.label} href={l.href === "#platforms" ? "/start-investing" : l.href} variant={i === 0 ? "primary" : "secondary"} icon={l.href.startsWith("http") || isFile(l.href) ? "auto" : "arrow"}>
            {l.label}
          </ButtonLink>
        ))}
      </PageHeader>
      <SubNav group="products" label="Products and services" />

      <div className="container-fe space-y-16 py-12 sm:py-16">
        <section aria-labelledby="overview-title" className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="card p-6 sm:p-8" data-reveal>
            <p className="text-[0.75rem] font-semibold uppercase tracking-wide text-fe-green-dark">{s.category}</p>
            <h2 id="overview-title" className="mt-1 text-[1.4rem] font-light sm:text-[1.7rem]">
              About <span className="font-semibold text-fe-blue">{s.title}</span>
            </h2>
            <div className="prose-fe mt-4 text-[0.9375rem] leading-[1.8] text-body">
              {s.body.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" data-pop-group>
              {s.highlights.map((h) => (
                <li key={h} data-pop className="flex items-center gap-1.5 rounded-full bg-fe-green-50 px-3 py-1.5 text-[0.8125rem] font-medium text-ink">
                  <Check aria-hidden="true" className="size-3.5 text-fe-green" strokeWidth={2.5} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-sky via-white to-fe-green-50 p-8 ring-1 ring-line" data-svg-draw>
            <ServiceArt id={s.id} className="h-auto w-full max-w-[16rem]" />
          </div>
        </section>

        {children}

        {s.links.length > 2 && (
          <Block id="more-links" title="Useful" accent="links">
            <ul className="flex flex-wrap gap-2">
              {s.links.map((l) => (
                <li key={l.href + l.label}>
                  <SmartLink
                    href={l.href === "#platforms" ? "/start-investing" : l.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-fe-blue-200 bg-white px-4 py-2 text-[0.8125rem] font-medium text-fe-blue transition-colors hover:bg-fe-blue hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>

      <RelatedPages hrefs={related} title="Related services" />
    </PageAnimations>
  );
}

