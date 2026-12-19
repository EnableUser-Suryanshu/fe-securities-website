/**
 * Sanity connection details for the FE Securities CMS.
 *
 * The project ID is not a secret: it ships in the Studio's browser bundle, and the
 * dataset is public (it holds only what the public website already shows). Drafts
 * are never public. Editing needs a Sanity login with a role on the project.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "zt8586e4";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-02-19";
