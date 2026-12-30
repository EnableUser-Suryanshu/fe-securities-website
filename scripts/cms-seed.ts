/**
 * Copies the content written in the code (src/lib/site.ts, src/lib/investor.ts) into Sanity, so
 * the admin panel starts with exactly what the website shows.
 *
 *   npm run cms:seed               create whatever is missing in Sanity
 *   npm run cms:seed -- --dry-run  only print what would be created
 *
 * Runs with the signed-in Sanity CLI user (`sanity exec --with-user-token`); no API token is
 * stored anywhere. IDs have no dots: Sanity keeps dotted IDs private even in a public dataset.
 * Existing documents are never overwritten (createIfNotExists), so running it
 * again after the client has made edits is safe.
 */
import { getCliClient } from "sanity/cli";
import { defaultEscalation, defaultLinks, type LinkKey } from "../src/lib/site";
import {
  defaultAnnouncements,
  defaultBrokerComplaints,
  defaultDocuments,
  defaultNoticeBoard,
  defaultPmsComplaints,
  type DocCategory,
} from "../src/lib/investor";
import { SITE_LINK_KEYS } from "../sanity/schemaTypes/siteLinks";
import { MONTHS, MONTH_NAMES } from "../sanity/schemaTypes/shared";

const dryRun = process.argv.includes("--dry-run");
const client = getCliClient({ apiVersion: "2025-02-19" });

const SECTION: Record<DocCategory, string> = {
  "Investor Charter & Rights": "charter",
  Policies: "policies",
  Disclosures: "disclosures",
  "Forms & KYC": "forms",
  "Regulators & Portals": "portals",
};

let n = 0;
const key = () => `k${(n++).toString(36).padStart(4, "0")}`;

const docs: { _id: string; _type: string; [k: string]: unknown }[] = [];

// Monthly complaint reports: one document per month, linking to the file already on the website.
for (const [section, years] of [["broker", defaultBrokerComplaints], ["pms", defaultPmsComplaints]] as const) {
  for (const y of years) {
    for (const r of y.reports) {
      const month = MONTHS.indexOf(r.label) + 1;
      if (!month) throw new Error(`Unknown month label ${r.label}`);
      docs.push({
        _id: `complaintReport-${section}-${y.year}-${String(month).padStart(2, "0")}`,
        _type: "complaintReport",
        section,
        year: Number(y.year),
        month,
        title: `${MONTH_NAMES[month - 1]} ${y.year}`,
        url: r.href,
      });
    }
  }
}

// Links & downloads, grouped as on the site, in the same order.
const library: Record<string, unknown[]> = { charter: [], policies: [], disclosures: [], forms: [], portals: [] };
for (const d of defaultDocuments) {
  library[SECTION[d.category]].push({ _key: key(), _type: "libraryItem", title: d.title, url: d.href, ...(d.key ? { key: d.key } : {}) });
}
docs.push({ _id: "library", _type: "library", ...library });

docs.push({
  _id: "siteLinks",
  _type: "siteLinks",
  ...Object.fromEntries(SITE_LINK_KEYS.map((k) => [k, defaultLinks[k as LinkKey]])),
});

docs.push({
  _id: "contactDetails",
  _type: "contactDetails",
  mobile: "+91 88269 00414",
  whatsapp: "+91 99103 34461",
  escalation: defaultEscalation.map((e) => ({ _key: key(), _type: "escalationContact", ...e })),
});

docs.push({
  _id: "notices",
  _type: "notices",
  announcements: defaultAnnouncements.map((a) => ({ _key: key(), _type: "announcement", ...a })),
  bulletins: [...defaultNoticeBoard.bulletins],
  letters: defaultNoticeBoard.letters.map((l) => ({
    _key: key(),
    _type: "letter",
    title: l.title,
    body: l.body.join("\n\n"),
    ...(l.signedBy ? { signedBy: l.signedBy } : {}),
  })),
});

const counts = docs.reduce<Record<string, number>>((c, d) => ({ ...c, [d._type]: (c[d._type] ?? 0) + 1 }), {});
console.log(`Seed: ${docs.length} documents`, counts);
console.log(`Library entries: ${Object.values(library).flat().length}; site links: ${SITE_LINK_KEYS.length}`);

if (dryRun) {
  console.log(JSON.stringify(docs.filter((d) => d._type !== "complaintReport").map((d) => d._id)));
} else {
  const existing = new Set(await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: docs.map((d) => d._id) }));
  const tx = client.transaction();
  for (const d of docs) tx.createIfNotExists(d);
  await tx.commit({ visibility: "async" });
  console.log(`Created ${docs.length - existing.size}, left ${existing.size} existing documents unchanged.`);
}
