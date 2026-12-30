import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineField, defineType } from "sanity";
import { ReportTitleInput } from "../components/ReportTitleInput";
import { apiVersion } from "../env";
import { FILE_ACCEPT, MONTH_NAMES, linkValidator } from "./shared";

export const COMPLAINT_SECTIONS = [
  { title: "Investor complaints (stock broker & DP)", value: "broker" },
  { title: "PMS complaints", value: "pms" },
];

/**
 * One monthly investor-complaints report. Each month is its own document, so publishing a new
 * month never touches the others. The website groups them by year and shows them in month order
 * on /investor-complaints, /pms/investor-complaints and /investor-information.
 */
export const complaintReport = defineType({
  name: "complaintReport",
  title: "Complaint report",
  type: "document",
  icon: DocumentPdfIcon,
  components: { input: ReportTitleInput },
  fields: [
    defineField({
      name: "title",
      title: "Title",
      description: "Set automatically from the month and year, so reports can be found by searching.",
      type: "string",
      hidden: true,
      readOnly: true,
    }),
    defineField({
      name: "section",
      title: "Section",
      type: "string",
      options: { list: COMPLAINT_SECTIONS, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      initialValue: () => new Date().getFullYear(),
      validation: (r) => r.required().integer().min(2000).max(2100),
    }),
    defineField({
      name: "month",
      title: "Month",
      type: "number",
      options: { list: MONTH_NAMES.map((title, i) => ({ title, value: i + 1 })) },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "file",
      title: "Report file",
      description: "Upload the month’s report (PDF preferred; Word and Excel also work).",
      type: "file",
      options: { accept: FILE_ACCEPT, storeOriginalFilename: true },
    }),
    defineField({
      name: "url",
      title: "Or a link to the report",
      description:
        "Used only when no file is uploaded above. Reports published before the CMS keep their existing address here.",
      type: "string",
      validation: (r) => r.custom(linkValidator),
    }),
  ],
  validation: (rule) =>
    rule.custom(async (doc, context) => {
      if (!doc) return true;
      const d = doc as { _id: string; section?: string; year?: number; month?: number; file?: { asset?: unknown }; url?: string };
      if (!d.file?.asset && !d.url) return "Upload the report file (or enter a link to it).";
      if (!d.section || !d.year || !d.month) return true;
      const id = d._id.replace(/^drafts\./, "");
      const clash = await context
        .getClient({ apiVersion })
        .fetch<number>(
          `count(*[_type == "complaintReport" && section == $section && year == $year && month == $month && !(_id in [$id, "drafts." + $id])])`,
          { section: d.section, year: d.year, month: d.month, id },
        );
      return clash ? `There is already a ${MONTH_NAMES[d.month - 1]} ${d.year} report in this section. Edit that one instead.` : true;
    }),
  orderings: [
    {
      title: "Newest first",
      name: "newest",
      by: [
        { field: "year", direction: "desc" },
        { field: "month", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: { section: "section", year: "year", month: "month", fileName: "file.asset.originalFilename", url: "url" },
    prepare({ section, year, month, fileName, url }) {
      const label = month ? MONTH_NAMES[month - 1] : "Month not set";
      return {
        title: `${label} ${year ?? ""}`.trim(),
        subtitle: `${section === "pms" ? "PMS" : "Broker & DP"} · ${fileName || url || "no file yet"}`,
        media: DocumentPdfIcon,
      };
    },
  },
});
