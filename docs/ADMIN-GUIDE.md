# FE Securities website: admin panel guide

The admin panel lets FE Securities update the website without a developer. It covers:

- monthly investor complaint reports (stock broker & DP, and PMS)
- documents, forms, policies and regulator links
- trading, account and partner portal addresses
- the calling and WhatsApp numbers, and the escalation matrix
- notices, letters to clients and the announcement bar

## Signing in

1. Open **https://www.fesecurities.in/studio**
2. Sign in with the Google account or email address that received the invitation. Only invited people can sign in.

The menu on the left lists everything you can edit.

## How changes go live

- Editing creates a **draft**. Drafts are saved automatically and are never shown on the website.
- Press **Publish** (bottom right) when the change is ready. The website then updates itself; refresh the page to see
  the change. **For now this can take a few hours.** Once EnableUser finishes the last setup step it will take about
  2–3 minutes, and this guide will be updated.
- **If Publish is greyed out**, something on the page needs fixing. Click the red icon at the top of the form to see
  what and where (for example a missing title, or a report for a month that already has one). Rows left completely
  empty don't block publishing: they show a yellow warning and are simply left off the website.
- If the website cannot reach the admin panel while rebuilding, it keeps showing the previous version. Nothing goes
  half-updated. Publish again a few minutes later if a change has not appeared.
- Every published version is kept. To undo a change, open the document, click the clock icon (**History**) at the top
  right, choose an earlier version and press **Restore**.

## Finding things

- **Search this page** (top of Links & downloads, Trading & account links, Contact & escalation and Notices &
  announcements): type any part of a title, a link or an uploaded file's name, for example `tariff`, `nomination` or
  `ACCOUNT-OPENING`. Only matching entries stay on screen, in every section of the page at once. Clear the search
  (the × button) to see everything again; dragging entries into a new order works only when the search is empty.
- **Complaint reports**: use **Search list** at the top of either list and type a month, a year or both, for example
  `November`, `2026` or `November 2026`.
- **Search everything**: the magnifying glass at the top left of the admin panel searches all reports and pages at
  once.

## Monthly complaint reports

Menu: **Investor complaints (stock broker & DP)** or **PMS complaints**

1. Click **+** (Create) at the top of the list.
2. Choose the **Year** and **Month**.
3. Under **Report file**, click **Upload** and choose the report (PDF preferred; Word and Excel also work).
4. Press **Publish**.

The report appears in the year-by-year calendar on the Investor Complaints page (or the PMS one) and on the Investor
Information page. Months are always shown in calendar order, whatever order you add them in.

- **Replacing a report:** open that month, upload the new file over the old one, and publish.
- **One report per month:** if a month already exists, the panel says so. Open that month instead of creating a second.
- Reports published before the admin panel have their address under **Or a link to the report**. Leave those as they are.

## Links & downloads

Menu: **Links & downloads**

This is the searchable library on the Links & Downloads page. It is split into the same five groups as the website:
Investor Charter & Rights, Policies, Disclosures, Forms & KYC, and Regulators & Portals.

- **Add a document:** in the right group, click **Add item**, type the **Title**, upload the **File** (or paste a link
  under **Or a link**) and publish.
- **Replace a document** (for example a revised policy): click the entry, upload the new file, publish. The old address is
  replaced everywhere on the site.
- **Change an outside link:** click the entry and edit **Or a link**.
- **Reorder:** drag an entry by its handle.
- **Remove:** open the entry's **⋯** menu and choose **Remove**.

Some entries say **used elsewhere**. Other pages and buttons link to them too (for example the footer, the DP forms on the
Depository page, or the PMS pages). You can change their title, file or link and those pages follow. Please don't remove
them.

The file type label (PDF, ZIP, Page, Portal) is worked out automatically.

## Trading & account links

Menu: **Trading & account links**

The addresses behind buttons across the site: e-KYC account opening, re-KYC, account closure, web trading, the App Store
and Google Play apps, the Windows terminal, back office, fund transfer, IPO and Sovereign Gold Bond portals, and the
exchange and CDSL grievance portals. Under each field it says where that address is used.

Paste the full address, starting with `https://` (or `http://`), and publish.

## Contact & escalation

Menu: **Contact & escalation**

- **Mobile number for calls** and **WhatsApp number**: type the number in any usual way (`8826900414` or
  `+91 88269 00414`). The site formats it and updates the call and WhatsApp links.
- **Escalation matrix**: the first person is Level 1. Drag to reorder; levels renumber themselves. Each person needs a
  designation, name, phone and email.

## Notices & announcements

Menu: **Notices & announcements**

- **Announcement bar**: the short messages rotating at the top of every page. Each has a message, link text and a link,
  either a page on this site (`/notices`) or a full address. Remove them all to hide the bar.
- **Notices**: the numbered notices on the Notices page.
- **Letters to clients**: shown below the notices. Leave an empty line between paragraphs.

## What the admin panel does not change

Office address, office hours, landline numbers, company details, registration numbers, bank account details, charges and
the wording of the pages stay in the website's code. They need regulatory care, so ask the developer to change them.

## Giving someone access

An administrator invites people at **sanity.io/manage**: open the **FE Securities CMS** project, then **Members**, then
**Invite**. Give staff the **Editor** role. Remove people there when they leave.

---

## For developers

- Studio: `sanity.config.ts`, schemas in `sanity/schemaTypes/`, menu in `sanity/structure.ts`, route
  `src/app/studio/[[...tool]]`. The site chrome is left out on `/studio` by `src/components/layout/ChromeGate.tsx`.
- Content reaches the site at build time. `npm run build` first runs `scripts/cms-pull.mjs`, which writes
  `src/content/cms-site.json` (links, contact) and `src/content/cms-content.json` (library, reports, notices).
  `src/lib/site.ts` and `src/lib/investor.ts` (via `src/lib/cms-site.ts` and `cms-content.ts`) lay these over their defaults, so a section that is not set up in the
  CMS falls back to the data in the code.
- `.github/workflows/cms-sync.yml` runs the pull and, if a snapshot changed, commits it to `main` as
  github-actions[bot], which makes Vercel rebuild. Runs with no changes do nothing. Its 5-minute schedule is what
  currently picks up publishes, but GitHub only runs it every few hours. It can be started by hand (Actions → Publish
  CMS changes → Run workflow) or by a `repository_dispatch` event (`{"event_type": "sanity-publish"}`) sent to
  `https://api.github.com/repos/EnableUser-Suryanshu/fe-securities-website/dispatches`.
- Not set up yet: a Sanity webhook that sends that event on every publish, authorised by a fine-grained GitHub token
  limited to this repository (Contents: read and write). That brings publishing down to 2–3 minutes. When the token
  expires, the webhook stops working until a new token is pasted in. On Vercel, the pull fails the build if Sanity cannot be reached, so
  the previous deployment stays live. `SKIP_CMS_PULL=1` builds from the
  committed snapshots.
- `npm run cms:pull` refreshes the snapshots locally. `npm run cms:seed` copies the defaults in the code into Sanity,
  creating only documents that do not exist yet.
- Project `zt8586e4`, dataset `production` (public: it holds only what the website shows; drafts stay private).
  Document IDs must not contain dots: Sanity keeps dotted IDs private even in a public dataset.
