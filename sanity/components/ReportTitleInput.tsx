import { useEffect } from "react";
import { set, unset, type ObjectInputProps } from "sanity";
import { MONTH_NAMES } from "../schemaTypes/shared";

/** "November 2026": the searchable title of a monthly report. */
export const reportTitle = (month?: number, year?: number) =>
  month && year && MONTH_NAMES[month - 1] ? `${MONTH_NAMES[month - 1]} ${year}` : undefined;

/**
 * Keeps a report's hidden `title` equal to its month and year, so the list search and the
 * search at the top of the admin panel find reports by typing "November 2026" or "2026".
 */
export function ReportTitleInput(props: ObjectInputProps<{ month?: number; year?: number; title?: string }>) {
  const { value, onChange, readOnly } = props;
  const title = reportTitle(value?.month, value?.year);
  useEffect(() => {
    if (readOnly || !value || title === value.title) return;
    onChange(title ? set(title, ["title"]) : unset(["title"]));
  }, [readOnly, value, title, onChange]);
  return props.renderDefault(props);
}
