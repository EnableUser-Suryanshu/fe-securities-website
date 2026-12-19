import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Converts a display phone number into a tel: href. */
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `tel:+91${digits}`;
  return `tel:${digits}`;
}

/** Documents under /documents, and files uploaded in the admin panel, are files, not pages: open them in a new tab. */
export function isFile(href: string) {
  return href.startsWith("/documents/") || href.startsWith("/wp-content/") || href.startsWith("https://cdn.sanity.io/files/");
}

export function isExternal(href: string) {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}
