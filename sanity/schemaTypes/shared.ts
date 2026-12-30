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

/** True when a list row has nothing filled in (Sanity's own _key/_type don't count). */
export function isEmptyRow(value: unknown): boolean {
  if (value == null || value === "") return true;
  if (typeof value === "string") return !value.trim();
  if (typeof value !== "object" || Array.isArray(value)) return false;
  return Object.entries(value).every(([k, v]) => k.startsWith("_") || isEmptyRow(v));
}

/**
 * Required inside a list row, unless the whole row is empty. An empty row (an accidental
 * “Add item”) is left off the website and must not block Publish.
 */
export const requiredInRow: CustomValidator<unknown> = (value, context) =>
  !isEmptyRow(value) || isEmptyRow(context.parent) ? true : "Required";

/** Use with .warning(): flags an empty row without blocking Publish. */
export const emptyRowWarning: CustomValidator<unknown> = (value) =>
  value && isEmptyRow(value) ? "This row is empty, so it won't appear on the website. You can remove it." : true;

/** For objects that take either an uploaded file or a link: one of the two is required. */
export const fileOrLink: CustomValidator<{ file?: { asset?: unknown }; url?: string } | undefined> = (value) => {
  if (!value || isEmptyRow(value)) return true;
  if (value.file?.asset || value.url) return true;
  return "Upload a file or enter a link.";
};
