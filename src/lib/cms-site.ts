/**
 * Links and contact numbers edited in the admin panel (Sanity Studio at /studio), as pulled before
 * the build by scripts/cms-pull.mjs. Null means not set up in the CMS: site.ts uses its own data.
 *
 * Kept apart from cms-content.ts because client components (navigation, home page) read links,
 * and should not carry the document library and report archive in their bundles.
 */
import siteSnapshot from "../content/cms-site.json";

export const cmsSite = siteSnapshot as unknown as {
  /** Editable addresses and library entries other pages link to, by `links` key. */
  links: Record<string, string> | null;
  contact: {
    mobile: string;
    whatsapp: string;
    escalation: { title: string; name: string; phone: string; email: string }[];
  } | null;
};
