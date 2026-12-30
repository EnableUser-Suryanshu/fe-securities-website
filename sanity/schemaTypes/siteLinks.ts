import { LinkIcon } from "@sanity/icons/Link";
import { defineField, defineType } from "sanity";
import { SearchableDocumentInput } from "../components/search";
import { linkValidator } from "./shared";

/**
 * Addresses of the trading, account and partner portals that buttons across the site point to.
 * Documents, policies and regulator links live in “Links & downloads” instead, so no address is
 * stored twice.
 */
const fields: { name: string; title: string; description: string; fieldset: string }[] = [
  // Account opening & KYC
  { name: "openAccount", title: "Open an account (e-KYC)", description: "“Open an account” buttons across the site.", fieldset: "account" },
  { name: "reKyc", title: "Re-KYC", description: "Open account page and footer.", fieldset: "account" },
  { name: "closure", title: "Account closure", description: "Open account page.", fieldset: "account" },

  // Trading platforms and client portals
  { name: "webTrade", title: "Web trading login", description: "Trading platform cards, navigation menu and home page.", fieldset: "trading" },
  { name: "iosApp", title: "iOS app (App Store)", description: "App Store badges.", fieldset: "trading" },
  { name: "androidApp", title: "Android app (Google Play)", description: "Google Play badges.", fieldset: "trading" },
  { name: "exeTrade", title: "Windows trading terminal download", description: "“Download for Windows” on the trading platform cards.", fieldset: "trading" },
  { name: "backOffice", title: "Back office login", description: "Navigation menu, footer and services pages.", fieldset: "trading" },
  { name: "fundTransfer", title: "Fund transfer", description: "Navigation menu and services pages.", fieldset: "trading" },

  // IPO and Sovereign Gold Bonds
  { name: "ipo", title: "IPO application portal", description: "IPO service page.", fieldset: "ipo" },
  { name: "ipoList", title: "Current IPOs list", description: "IPO service page.", fieldset: "ipo" },
  { name: "ipoTool", title: "IPO tool", description: "IPO service page.", fieldset: "ipo" },
  { name: "sgb", title: "Sovereign Gold Bonds portal", description: "SGB service page.", fieldset: "ipo" },
  { name: "sgbApply", title: "Apply for Sovereign Gold Bonds", description: "SGB service page.", fieldset: "ipo" },
  { name: "sgbRbiFaq", title: "RBI FAQs on Sovereign Gold Bonds", description: "SGB service page.", fieldset: "ipo" },

  // Grievance portals
  { name: "nseNicePlus", title: "NSE NICE Plus", description: "Grievance pages (complaints to NSE).", fieldset: "grievance" },
  { name: "bseComplaint", title: "BSE e-Complaint registration", description: "Grievance pages (complaints to BSE).", fieldset: "grievance" },
  { name: "cdslGrievance", title: "CDSL grievances", description: "Grievance pages (complaints to CDSL).", fieldset: "grievance" },
];

export const SITE_LINK_KEYS = fields.map((f) => f.name);

export const siteLinks = defineType({
  name: "siteLinks",
  title: "Trading & account links",
  type: "document",
  icon: LinkIcon,
  components: { input: SearchableDocumentInput },
  fieldsets: [
    { name: "account", title: "Account opening & KYC", options: { collapsible: true } },
    { name: "trading", title: "Trading platforms & client portals", options: { collapsible: true } },
    { name: "ipo", title: "IPO & Sovereign Gold Bonds", options: { collapsible: true, collapsed: true } },
    { name: "grievance", title: "Exchange & depository grievance portals", options: { collapsible: true, collapsed: true } },
  ],
  fields: fields.map((f) =>
    defineField({
      ...f,
      type: "string",
      validation: (r) => r.required().custom(linkValidator),
    }),
  ),
  preview: { prepare: () => ({ title: "Trading & account links" }) },
});
