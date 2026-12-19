"use client";

/**
 * Sanity Studio for the FE Securities website, served at /studio.
 *
 * Only people invited to the Sanity project can sign in. Publishing a change triggers a new
 * build of the website (see scripts/cms-pull.mjs), so edits appear on the live site within
 * a couple of minutes.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./sanity/env";
import { SINGLETONS, schemaTypes } from "./sanity/schemaTypes";
import { COMPLAINT_SECTIONS } from "./sanity/schemaTypes/complaintReport";
import { structure } from "./sanity/structure";

const singletonTypes = new Set<string>(SINGLETONS.map((s) => s.type));

export default defineConfig({
  name: "fe-securities",
  title: "FE Securities",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // New reports start in the right section, depending on which list “+” was pressed in.
    templates: (prev) => [
      ...prev.filter((t) => t.schemaType !== "complaintReport" && !singletonTypes.has(t.schemaType)),
      ...COMPLAINT_SECTIONS.map((s) => ({
        id: `complaintReport-${s.value}`,
        title: s.title,
        schemaType: "complaintReport",
        value: () => ({ section: s.value, year: new Date().getFullYear() }),
      })),
    ],
  },
  document: {
    // Singletons are opened from the menu by a fixed ID: they can be edited, never duplicated or deleted.
    actions: (prev, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? prev.filter((a) => a.action && ["publish", "discardChanges", "restore"].includes(a.action))
        : prev,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: "2025-02-19" })],
  // The query tool (Vision) is for developers: editors see only the content menu.
  tools: (prev, { currentUser }) =>
    currentUser?.roles.some((r) => r.name === "administrator") ? prev : prev.filter((t) => t.name !== "vision"),
});
