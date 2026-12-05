import { pages } from "@/lib/pages";
import { brokerComplaints, documents, pmsComplaints } from "@/lib/investor";
import { pmsDocuments } from "@/lib/content/pms";
import { contact, links } from "@/lib/site";
import { telHref } from "@/lib/utils";

/**
 * One accessible name per destination (WCAG 3.2.4 Consistent Identification).
 *
 * Every link to the same URL must be announced with the same name on every page. SmartLink applies
 * the canonical name automatically (as an aria-label) whenever a link's visible words appear, in order,
 * inside it, which keeps WCAG 2.5.3 Label in Name intact. Visible text that is not part of the canonical
 * name should be reworded rather than overridden, and card links should wrap only their title (see the
 * `stretched-link` class) so descriptions stay outside the link.
 */

const explicit: Record<string, string> = {
  "/": "FE Securities Pvt. Ltd., home",
  "/contact#escalation": "Escalation matrix",

  // Accounts and trading
  [links.openAccount]: "Open an account",
  [links.reKyc]: "Re-KYC",
  [links.closure]: "Account closure",
  [links.fundTransfer]: "Fund transfer",
  [links.backOffice]: "Back office access",
  [links.webTrade]: "Log in to web trading",
  [links.iosApp]: "iOS app: Download on the App Store",
  [links.androidApp]: "Android app: Get it on Google Play",
  [links.exeTrade]: "Exe Based: Download for Windows",
  [links.accountOpeningPdf]: "Account opening procedure",

  // Contact
  "tel:01123350670": "Call 011-23350670",
  [contact.mobileHref]: `Call ${contact.mobile}`,
  [`mailto:${contact.emails.official}`]: `Email ${contact.emails.official}`,

  // Regulators and grievance portals
  [links.scores]: "SEBI SCORES 2.0",
  [links.odr]: "SMART ODR portal",
  [links.nseNicePlus]: "NSE NICE Plus",
  [links.bseComplaint]: "BSE e-Complaint registration",
  [links.cdslGrievance]: "CDSL grievances",
  "https://api.whatsapp.com/send?phone=919910334461&text=hi": `WhatsApp us on ${contact.mobile}`,
  "https://maps.app.goo.gl/jgBvV32zJV5QKyNk8": "Open in Google Maps",
  "/documents/2025/06/Fee-Calculator.xlsx": "Download the Excel calculator",
  "https://www.bseindia.com/": "BSE Ltd.",
};

function build(): Map<string, string> {
  const m = new Map<string, string>();
  for (const p of pages) m.set(p.href, p.title);
  for (const d of documents) if (!m.has(d.href)) m.set(d.href, d.title);
  for (const y of brokerComplaints) for (const r of y.reports) m.set(r.href, `${r.label} ${y.year} report`);
  for (const y of pmsComplaints) for (const r of y.reports) m.set(r.href, `${r.label} ${y.year} PMS report`);
  for (const d of pmsDocuments.disclosure) if (!m.has(d.href)) m.set(d.href, d.title);
  for (const n of contact.landlines) m.set(telHref(n), `Call ${n}`);
  for (const [href, name] of Object.entries(explicit)) m.set(href, name);
  return m;
}

const names = build();

/** The canonical accessible name for a destination, if one is defined. */
export function linkName(href: string): string | undefined {
  return names.get(href);
}
