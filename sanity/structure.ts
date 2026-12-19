import type { StructureResolver } from "sanity/structure";
import { BellIcon } from "@sanity/icons/Bell";
import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { LinkIcon } from "@sanity/icons/Link";
import { UsersIcon } from "@sanity/icons/Users";
import { SINGLETONS } from "./schemaTypes";

const ICONS = { library: DocumentsIcon, siteLinks: LinkIcon, contactDetails: UsersIcon, notices: BellIcon };

const reports = (S: Parameters<StructureResolver>[0], section: "broker" | "pms", title: string) =>
  S.listItem()
    .title(title)
    .icon(DocumentPdfIcon)
    .child(
      S.documentList()
        .title(title)
        .schemaType("complaintReport")
        .apiVersion("2025-02-19")
        .filter('_type == "complaintReport" && section == $section')
        .params({ section })
        .initialValueTemplates([S.initialValueTemplateItem(`complaintReport-${section}`)])
        .defaultOrdering([
          { field: "year", direction: "desc" },
          { field: "month", direction: "desc" },
        ]),
    );

/** The left-hand menu of the Studio, in the order the client uses it. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("FE Securities website")
    .items([
      reports(S, "broker", "Investor complaints (stock broker & DP)"),
      reports(S, "pms", "PMS complaints"),
      S.divider(),
      ...SINGLETONS.map((s) =>
        S.listItem()
          .title(s.title)
          .icon(ICONS[s.type])
          .child(S.document().schemaType(s.type).documentId(s.id).title(s.title)),
      ),
    ]);
