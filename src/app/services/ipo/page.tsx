import type { Metadata } from "next";
import { BadgeIndianRupee, Landmark, Smartphone } from "lucide-react";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { Block } from "@/components/content/Blocks";

export const metadata: Metadata = {
  title: "IPO Applications",
  description: "Apply for Initial Public Offers through FE Securities: retail applications via UPI, HNI applications via ASBA.",
  alternates: { canonical: "/services/ipo" },
};

const routes = [
  { icon: Smartphone, title: "Retail investors", text: "Retail investors pay using their UPI." },
  { icon: Landmark, title: "HNI investors", text: "HNI investors use the ASBA route via their bank accounts." },
  {
    icon: BadgeIndianRupee,
    title: "No cheques needed",
    text: "Just write the bank account number and sign in the application form to authorise your bank to make payment in case of allotment. No worries for refund as the money remains in investor’s account.",
  },
];

export default function IpoPage() {
  return (
    <ServiceDetail
      id="ipo"
      title="Apply for"
      accent="IPOs"
      visual="rocket"
      facts={[
        { label: "Retail", value: "Pay by UPI" },
        { label: "HNI", value: "ASBA via your bank" },
        { label: "Applications", value: "Online IPO tool" },
      ]}
      related={["/services/sgb", "/services/equities", "/open-account", "/start-investing"]}
    >
      <Block id="how" title="How you" accent="pay">
        <ul className="grid gap-4 md:grid-cols-3">
          {routes.map((r) => (
            <li key={r.title} className="group card p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift" data-reveal>
              <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <r.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-semibold">{r.title}</h3>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-body">{r.text}</p>
            </li>
          ))}
        </ul>
      </Block>
    </ServiceDetail>
  );
}
