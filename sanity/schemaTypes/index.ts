import { complaintReport } from "./complaintReport";
import { announcement, letter, notices } from "./notices";
import { contactDetails, escalationContact } from "./contactDetails";
import { library, libraryItem } from "./library";
import { siteLinks } from "./siteLinks";

export const schemaTypes = [
  complaintReport,
  library,
  libraryItem,
  siteLinks,
  contactDetails,
  escalationContact,
  notices,
  announcement,
  letter,
];

/** Documents the site reads by a fixed ID. There is exactly one of each. */
export const SINGLETONS = [
  { type: "library", id: "library", title: "Links & downloads" },
  { type: "siteLinks", id: "siteLinks", title: "Trading & account links" },
  { type: "contactDetails", id: "contactDetails", title: "Contact & escalation" },
  { type: "notices", id: "notices", title: "Notices & announcements" },
] as const;
