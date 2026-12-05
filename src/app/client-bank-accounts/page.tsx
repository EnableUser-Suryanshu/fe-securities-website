import type { Metadata } from "next";
import Image from "next/image";
import { Landmark, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { SubNav } from "@/components/content/SubNav";
import { RelatedPages } from "@/components/content/RelatedPages";
import { Tilt } from "@/components/motion/Tilt";
import { CopyButton } from "@/components/ui/CopyButton";
import { ButtonLink } from "@/components/ui/Button";
import { bankAccounts, links } from "@/lib/site";
import { clientBankIntro } from "@/lib/investor";

export const metadata: Metadata = {
  title: "Client Bank Accounts",
  description: "The designated client bank accounts of FE Securities for trading and for Portfolio Management Services. Please use only these accounts.",
  alternates: { canonical: "/client-bank-accounts" },
};

export default function ClientBankAccountsPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Client bank accounts"
        title="Client bank"
        accent="accounts"
        intro={<p>FE Securities can receive money from and pay money to investors only through these designated client bank accounts.</p>}
        visual="bank"
        facts={[
          { label: "Trading account dealings", value: "HDFC Bank" },
          { label: "PMS dealings", value: "State Bank of India" },
        ]}
      >
        <ButtonLink href={links.fundTransfer}>Fund transfer</ButtonLink>
      </PageHeader>
      <SubNav group="accounts" label="Account pages" />

      <section aria-label="Bank accounts" className="container-fe py-12 sm:py-16">
        <p className="mx-auto max-w-3xl rounded-3xl bg-sky px-6 py-5 text-center text-[0.875rem] leading-relaxed text-ink" data-reveal>
          <ShieldCheck aria-hidden="true" className="mx-auto mb-2 size-6 text-fe-green" />
          {clientBankIntro.trading}
        </p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {bankAccounts.map((b, i) => (
            <li key={b.accountNumber} data-reveal>
              <Tilt max={5} className="relative h-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-fe-blue via-[#1f6fa8] to-fe-blue-dark p-7 text-white shadow-[0_30px_60px_-30px_rgba(20,93,140,0.8)]">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/15" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 size-32 rounded-full border border-white/15" />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-white/15">
                      <Landmark aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[0.75rem] text-white/90">{b.purpose}</span>
                      <span className="block text-[1.2rem] font-semibold">{b.bank}</span>
                    </span>
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[0.72rem] font-medium">{i === 0 ? "Trading" : "PMS"}</span>
                </div>
                <p className="relative mt-6 text-[0.75rem] uppercase tracking-wide text-white/90">Name of bank account</p>
                <p className="relative text-[0.9375rem] font-medium">{b.accountName}</p>
                <dl className="relative mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { k: "Account number", v: b.accountNumber },
                    { k: "IFSC code", v: b.ifsc },
                    { k: "MICR no.", v: b.micr },
                  ].map((row) => (
                    <div key={row.k} className="rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
                      <dt className="text-[0.72rem] text-white/90">{row.k}</dt>
                      <dd className="mt-1 flex items-center justify-between gap-2">
                        <span className="num font-semibold tracking-wide">{row.v}</span>
                        <CopyButton value={row.v} label={`${b.bank} ${row.k}`} tone="dark" />
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="relative mt-4 flex items-center gap-4 rounded-2xl bg-white/10 p-3 backdrop-blur">
                  <Image
                    src={b.qr}
                    alt={`UPI QR code for ${b.accountName}, UPI ID ${b.upi}`}
                    width={800}
                    height={900}
                    className="size-24 shrink-0 rounded-xl bg-white object-contain p-1.5 sm:size-28"
                  />
                  <div className="min-w-0">
                    <p className="text-[0.72rem] text-white/90">Pay by UPI: scan the code or use the UPI ID</p>
                    <p className="mt-1 flex items-center gap-2">
                      <span className="break-all font-semibold">{b.upi}</span>
                      <CopyButton value={b.upi} label={`${b.bank} UPI ID`} tone="dark" />
                    </p>
                  </div>
                </div>
                {i === 1 && <p className="relative mt-4 text-[0.78rem] leading-relaxed text-white/90">{clientBankIntro.pms}</p>}
              </Tilt>
            </li>
          ))}
        </ul>
      </section>

      <RelatedPages hrefs={["/advisory", "/pms", "/open-account", "/notices"]} />
    </PageAnimations>
  );
}
