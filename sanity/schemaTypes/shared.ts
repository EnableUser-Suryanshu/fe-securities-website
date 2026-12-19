import type { CustomValidator } from "sanity";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Files the site can link to: reports and forms are published as PDF, Word, Excel or ZIP. */
export const FILE_ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.zip";

/**
 * A link is either a full web address or a path on this website
 * (for example /documents/2026/12/TARIFF-CHART.pdf or /investor-charter).
 */
export const linkValidator: CustomValidator<string | undefined> = (value) => {
  if (!value) return true;
  const v = value.trim();
  if (v !== value) return "Remove the spaces at the start or end.";
  if (/^https?:\/\/[^\s]+$/i.test(v) || /^\/[^\s]*$/.test(v)) return true;
  return "Enter a full address starting with https:// (or http://), or a path on this website starting with /.";
};

/** For objects that take either an uploaded file or a link: one of the two is required. */
export const fileOrLink: CustomValidator<{ file?: { asset?: unknown }; url?: string } | undefined> = (value) => {
  if (!value) return true;
  if (value.file?.asset || value.url) return true;
  return "Upload a file or enter a link.";
};
