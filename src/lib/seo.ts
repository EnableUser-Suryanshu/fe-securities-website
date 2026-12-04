import { company, contact, registrations } from "./site";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fesecurities.in";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.legalName,
  alternateName: "FESPL",
  slogan: company.tagline,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/fe-logo-original.jpg`,
  foundingDate: String(company.founded),
  founder: [{ "@type": "Person", name: "Sanjay Kaul" }, { "@type": "Person", name: "Ajai Bahadur" }],
  email: contact.emails.official,
  telephone: "+91-11-23350670",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
    addressLocality: "New Delhi",
    postalCode: contact.address.pin,
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  identifier: registrations.map((r) => ({ "@type": "PropertyValue", name: r.label, value: r.value })),
  sameAs: ["https://apps.apple.com/in/app/fesecu/id6444787023", "https://play.google.com/store/apps/details?id=com.fesec.xts"],
};

export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
