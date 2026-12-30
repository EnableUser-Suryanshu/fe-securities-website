import { DocumentsIcon } from "@sanity/icons/Documents";
import { LinkIcon } from "@sanity/icons/Link";
import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineArrayMember, defineField, defineType } from "sanity";
import { SearchableArrayInput, SearchableDocumentInput } from "../components/search";
import { FILE_ACCEPT, emptyRowWarning, fileOrLink, linkValidator, requiredInRow } from "./shared";

/** One entry in the Links & downloads library: an uploaded file or a link. */
export const libraryItem = defineType({
  name: "libraryItem",
  title: "Document or link",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.custom(requiredInRow) }),
    defineField({
      name: "file",
      title: "File",
      description: "Upload a PDF, Word, Excel or ZIP file. An uploaded file is used instead of the link below.",
      type: "file",
      options: { accept: FILE_ACCEPT, storeOriginalFilename: true },
    }),
    defineField({
      name: "url",
      title: "Or a link",
      description: "A full address (https://…) or a path on this website (/documents/…, /investor-charter).",
      type: "string",
      validation: (r) => r.custom(linkValidator),
    }),
    defineField({
      name: "key",
      title: "Also used elsewhere on the website",
      description:
        "Other pages and buttons link to this entry. Keep it in the list: you can change its title, file or link, and those pages follow.",
      type: "string",
      readOnly: true,
      hidden: ({ value }) => !value,
    }),
  ],
  validation: (r) => [r.custom(fileOrLink), r.custom(emptyRowWarning).warning()],
  preview: {
    select: { title: "title", fileName: "file.asset.originalFilename", url: "url", key: "key" },
    prepare({ title, fileName, url, key }) {
      return {
        title: title || "Empty row (not shown on the website)",
        subtitle: `${fileName || url || "No file or link yet"}${key ? " · used elsewhere" : ""}`,
        media: fileName || /\.(pdf|docx?|xlsx?|zip)$/i.test(url ?? "") ? DocumentPdfIcon : LinkIcon,
      };
    },
  },
});

export const LIBRARY_SECTIONS = [
  { name: "charter", title: "Investor Charter & Rights" },
  { name: "policies", title: "Policies" },
  { name: "disclosures", title: "Disclosures" },
  { name: "forms", title: "Forms & KYC" },
  { name: "portals", title: "Regulators & Portals" },
] as const;

/**
 * The searchable library on /links, grouped as on the site. Drag entries to reorder them.
 * Entries marked “used elsewhere” also feed the footer, the forms lists and other pages.
 */
export const library = defineType({
  name: "library",
  title: "Links & downloads",
  type: "document",
  icon: DocumentsIcon,
  components: { input: SearchableDocumentInput },
  fields: LIBRARY_SECTIONS.map((s) =>
    defineField({
      name: s.name,
      title: s.title,
      type: "array",
      of: [defineArrayMember({ type: "libraryItem" })],
      components: { input: SearchableArrayInput },
    }),
  ),
  preview: { prepare: () => ({ title: "Links & downloads" }) },
});
