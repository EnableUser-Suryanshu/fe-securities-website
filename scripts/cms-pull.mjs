/**
 * Pulls the published content from Sanity (the admin panel at /studio) into two snapshots the
 * site is built from:
 *
 *   src/content/cms-site.json     links and contact numbers (small: also read by client components)
 *   src/content/cms-content.json  links & downloads library, complaint reports, notices (server only)
 *
 * Runs before every `next build` (the "prebuild" script). Publishing in the Studio triggers a
 * Vercel build through a webhook, so a change is live as soon as that build finishes.
 *
 * Anything missing in the CMS is written as null, and the site falls back to the data in
 * src/lib/site.ts and src/lib/investor.ts. If Sanity cannot be reached on Vercel the build fails
 * on purpose: the previous deployment stays live rather than going out with old content.
 * Locally, the existing snapshots are kept.
 *
 * Set SKIP_CMS_PULL=1 to build from the committed snapshots without contacting Sanity.
 */
import { readFile, writeFile } from "node:fs/promises";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "zt8586e4";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const SITE_OUT = new URL("../src/content/cms-site.json", import.meta.url);
const CONTENT_OUT = new URL("../src/content/cms-content.json", import.meta.url);

/** Keys editable in “Trading & account links”. Internal page paths are not editable. */
const SITE_LINK_KEYS = [
  "openAccount", "reKyc", "closure", "webTrade", "iosApp", "androidApp", "exeTrade", "backOffice", "fundTransfer",
  "ipo", "ipoList", "ipoTool", "sgb", "sgbApply", "sgbRbiFaq", "nseNicePlus", "bseComplaint", "cdslGrievance",
];
const LIBRARY_SECTIONS = ["charter", "policies", "disclosures", "forms", "portals"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const item = `{ title, key, "href": coalesce(file.asset->url, url), "ext": file.asset->extension }`;
const QUERY = `{
  "siteLinks": *[_id == "siteLinks"][0],
  "library": *[_id == "library"][0]{ ${LIBRARY_SECTIONS.map((s) => `"${s}": ${s}[]${item}`).join(", ")} },
  "reports": *[_type == "complaintReport" && defined(section) && defined(year) && defined(month)]
    | order(year asc, month asc){ section, year, month, "href": coalesce(file.asset->url, url) },
  "contact": *[_id == "contactDetails"][0]{ mobile, whatsapp, escalation[]{ title, name, phone, email } },
  "notices": *[_id == "notices"][0]{ announcements[]{ text, cta, href }, bulletins, letters[]{ title, body, signedBy } }
}`;

async function fetchContent() {
  const url = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("query", QUERY);
  url.searchParams.set("perspective", "published");
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);
      return (await res.json()).result;
    } catch (e) {
      lastError = e;
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
  throw lastError;
}

/** PDF, ZIP, DOCX… from the file or the address; otherwise a page on this site or an outside portal. */
function docType(href, ext) {
  const e = (ext || href.match(/\.([a-z0-9]+)(?:[?#].*)?$/i)?.[1] || "").toLowerCase();
  if (["pdf", "zip", "doc", "docx", "xls", "xlsx"].includes(e)) return e.toUpperCase();
  return href.startsWith("/") ? "Page" : "Portal";
}

const clean = (s) => (typeof s === "string" ? s.trim() : "");

function transform(r) {
  // Library entries without a file or link are skipped rather than published as dead links.
  const library = r.library
    ? Object.fromEntries(
        LIBRARY_SECTIONS.map((s) => [
          s,
          (r.library[s] ?? [])
            .filter((d) => clean(d.title) && clean(d.href))
            .map((d) => ({ title: clean(d.title), href: clean(d.href), type: docType(clean(d.href), d.ext), ...(d.key ? { key: d.key } : {}) })),
        ]),
      )
    : null;

  // Editable addresses, plus library entries that other pages link to (their key names the link).
  const links = {};
  for (const k of SITE_LINK_KEYS) if (clean(r.siteLinks?.[k])) links[k] = clean(r.siteLinks[k]);
  if (library) for (const s of LIBRARY_SECTIONS) for (const d of library[s]) if (d.key) links[d.key] = d.href;

  const byYear = (section) => {
    const years = new Map();
    for (const x of r.reports.filter((x) => x.section === section && clean(x.href))) {
      const y = String(x.year);
      if (!years.has(y)) years.set(y, []);
      years.get(y).push({ label: MONTHS[x.month - 1], href: clean(x.href) });
    }
    return years.size ? [...years].map(([year, reports]) => ({ year, reports })) : null;
  };

  // Empty or half-filled escalation rows are left out rather than shown with blanks.
  const escalation = (r.contact?.escalation ?? []).filter((e) => clean(e.name) && clean(e.phone));
  const contact =
    r.contact && clean(r.contact.mobile) && clean(r.contact.whatsapp) && escalation.length
      ? {
          mobile: clean(r.contact.mobile),
          whatsapp: clean(r.contact.whatsapp),
          escalation: escalation.map((e) => ({ title: clean(e.title), name: clean(e.name), phone: clean(e.phone), email: clean(e.email) })),
        }
      : null;

  const notices = r.notices
    ? {
        announcements: (r.notices.announcements ?? []).filter((a) => clean(a.text) && clean(a.href)).map((a) => ({ text: clean(a.text), cta: clean(a.cta), href: clean(a.href) })),
        bulletins: (r.notices.bulletins ?? []).map(clean).filter(Boolean),
        letters: (r.notices.letters ?? [])
          .filter((l) => clean(l.title))
          .map((l) => ({
            title: clean(l.title),
            body: clean(l.body).split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean),
            ...(clean(l.signedBy) ? { signedBy: clean(l.signedBy) } : {}),
          })),
      }
    : null;

  return {
    site: { links: Object.keys(links).length ? links : null, contact },
    content: { library, brokerComplaints: byYear("broker"), pmsComplaints: byYear("pms"), notices },
  };
}

async function writeIfChanged(file, data) {
  const next = `${JSON.stringify(data, null, 2)}\n`;
  const prev = await readFile(file, "utf8").catch(() => "");
  if (prev !== next) await writeFile(file, next);
  return prev !== next;
}

if (process.env.SKIP_CMS_PULL) {
  console.log("cms-pull: skipped (SKIP_CMS_PULL is set); building from the committed snapshots.");
} else {
  try {
    const { site, content } = transform(await fetchContent());
    const changed = [await writeIfChanged(SITE_OUT, site), await writeIfChanged(CONTENT_OUT, content)].some(Boolean);
    const n = (x) => (x ? x.reduce((t, y) => t + y.reports.length, 0) : "default");
    console.log(
      `cms-pull: ${changed ? "updated" : "unchanged"} (links ${site.links ? Object.keys(site.links).length : "default"}, ` +
        `library ${content.library ? Object.values(content.library).flat().length : "default"}, ` +
        `broker reports ${n(content.brokerComplaints)}, PMS reports ${n(content.pmsComplaints)})`,
    );
  } catch (e) {
    if (process.env.VERCEL) {
      console.error(`cms-pull: could not read the CMS (${e.message}). Failing the build so the live site keeps its current content.`);
      process.exit(1);
    }
    console.warn(`cms-pull: could not read the CMS (${e.message}); keeping the existing snapshots.`);
  }
}
