import { BellIcon } from "@sanity/icons/Bell";
import { defineArrayMember, defineField, defineType } from "sanity";
import { SearchableArrayInput, SearchableDocumentInput, SearchablePrimitiveArrayInput } from "../components/search";
import { emptyRowWarning, linkValidator, requiredInRow } from "./shared";

export const announcement = defineType({
  name: "announcement",
  title: "Announcement",
  type: "object",
  fields: [
    defineField({
      name: "text",
      title: "Message",
      type: "string",
      description: "Keep it to one short sentence.",
      validation: (r) => r.custom(requiredInRow).max(160),
    }),
    defineField({ name: "cta", title: "Link text", type: "string", validation: (r) => r.custom(requiredInRow).max(30) }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description: "A page on this website (/notices) or a full address (https://…).",
      validation: (r) => [r.custom(requiredInRow), r.custom(linkValidator)],
    }),
  ],
  validation: (r) => r.custom(emptyRowWarning).warning(),
  preview: {
    select: { title: "text", subtitle: "cta" },
    prepare: ({ title, subtitle }) => ({ title: title || "Empty row (not shown on the website)", subtitle }),
  },
});

export const letter = defineType({
  name: "letter",
  title: "Letter to clients",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.custom(requiredInRow) }),
    defineField({
      name: "body",
      title: "Letter",
      type: "text",
      rows: 8,
      description: "Leave an empty line between paragraphs.",
      validation: (r) => r.custom(requiredInRow),
    }),
    defineField({ name: "signedBy", title: "Signed by", type: "string" }),
  ],
  validation: (r) => r.custom(emptyRowWarning).warning(),
  preview: {
    select: { title: "title", subtitle: "signedBy" },
    prepare: ({ title, subtitle }) => ({ title: title || "Empty row (not shown on the website)", subtitle }),
  },
});

/** The rotating bar at the top of every page, and the notice board on /notices. */
export const notices = defineType({
  name: "notices",
  title: "Notices & announcements",
  type: "document",
  icon: BellIcon,
  components: { input: SearchableDocumentInput },
  fields: [
    defineField({
      name: "announcements",
      title: "Announcement bar",
      description: "The short messages that rotate in the bar at the top of every page. Drag to reorder.",
      type: "array",
      of: [defineArrayMember({ type: "announcement" })],
      components: { input: SearchableArrayInput },
    }),
    defineField({
      name: "bulletins",
      title: "Notices",
      description: "The numbered notices on the Notices page.",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 3 })],
      components: { input: SearchablePrimitiveArrayInput },
    }),
    defineField({
      name: "letters",
      title: "Letters to clients",
      description: "Shown on the Notices page, below the notices.",
      type: "array",
      of: [defineArrayMember({ type: "letter" })],
      components: { input: SearchableArrayInput },
    }),
  ],
  preview: { prepare: () => ({ title: "Notices & announcements" }) },
});
