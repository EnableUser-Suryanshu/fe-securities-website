/**
 * The document library, complaint reports and notices edited in the admin panel (Sanity Studio at
 * /studio), as pulled before the build by scripts/cms-pull.mjs. A null section means it is not set
 * up in the CMS, and investor.ts uses its own data. Server-side only (see cms-site.ts).
 */
import contentSnapshot from "../content/cms-content.json";

export type CmsMonthlyReports = { year: string; reports: { label: string; href: string }[] }[];
export type CmsLibraryItem = { title: string; href: string; type: string; key?: string };
export type CmsLibrarySection = "charter" | "policies" | "disclosures" | "forms" | "portals";

export const cmsContent = contentSnapshot as unknown as {
  library: Record<CmsLibrarySection, CmsLibraryItem[]> | null;
  brokerComplaints: CmsMonthlyReports | null;
  pmsComplaints: CmsMonthlyReports | null;
  notices: {
    announcements: { text: string; cta: string; href: string }[];
    bulletins: string[];
    letters: { title: string; body: string[]; signedBy?: string }[];
  } | null;
};
