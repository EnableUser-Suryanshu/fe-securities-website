import { UsersIcon } from "@sanity/icons/Users";
import { defineArrayMember, defineField, defineType } from "sanity";
import { SearchableArrayInput, SearchableDocumentInput } from "../components/search";
import { emptyRowWarning, requiredInRow } from "./shared";

const phoneRule = (value: string | undefined) =>
  !value || /^\+?[\d\s-]{8,}$/.test(value.trim()) ? true : "Enter digits only, for example +91 88269 00414 or 9810787578.";

export const escalationContact = defineType({
  name: "escalationContact",
  title: "Escalation contact",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Designation", type: "string", validation: (r) => r.custom(requiredInRow) }),
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.custom(requiredInRow) }),
    defineField({ name: "phone", title: "Phone", type: "string", validation: (r) => [r.custom(requiredInRow), r.custom(phoneRule)] }),
    defineField({ name: "email", title: "Email", type: "string", validation: (r) => [r.custom(requiredInRow), r.email()] }),
  ],
  validation: (r) => r.custom(emptyRowWarning).warning(),
  preview: {
    select: { title: "name", subtitle: "title" },
    prepare: ({ title, subtitle }) => ({ title: title || "Empty row (not shown on the website)", subtitle }),
  },
});

/** Phone numbers shown across the site, and the escalation matrix on /contact. */
export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact & escalation",
  type: "document",
  icon: UsersIcon,
  components: { input: SearchableDocumentInput },
  fields: [
    defineField({
      name: "mobile",
      title: "Mobile number for calls",
      description: "Shown on the contact page, the footer, services pages and in search results. Example: +91 88269 00414",
      type: "string",
      validation: (r) => r.required().custom(phoneRule),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      description: "The “WhatsApp us” links. Example: +91 99103 34461",
      type: "string",
      validation: (r) => r.required().custom(phoneRule),
    }),
    defineField({
      name: "escalation",
      title: "Escalation matrix",
      description: "In order: the first person is Level 1. Drag to reorder.",
      type: "array",
      of: [defineArrayMember({ type: "escalationContact" })],
      components: { input: SearchableArrayInput },
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: "Contact & escalation" }) },
});
