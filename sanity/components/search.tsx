import { SearchIcon } from "@sanity/icons/Search";
import { Card, Stack, Text, TextInput } from "@sanity/ui";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type {
  ArrayOfObjectsInputProps,
  ArrayOfPrimitivesInputProps,
  ArraySchemaType,
  FieldMember,
  FieldSetMember,
  ObjectInputProps,
  ObjectMember,
} from "sanity";
import { useClient } from "sanity";
import { apiVersion } from "../env";

/**
 * A search box at the top of a single-page section (Links & downloads, Trading & account links,
 * Contact, Notices). It filters every list and field on the page to what matches, by title,
 * link, text or uploaded file name. Nothing is saved: it only changes what is shown.
 */

type Matcher = (value: unknown) => boolean;
const SearchContext = createContext<Matcher | null>(null);

const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

/** Every piece of text in a value, plus the original names of files it points to. */
function haystack(value: unknown, fileNames: Record<string, string>, out: string[] = []): string[] {
  if (typeof value === "string" || typeof value === "number") out.push(String(value));
  else if (Array.isArray(value)) value.forEach((v) => haystack(v, fileNames, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "_ref" && typeof v === "string" && fileNames[v]) out.push(fileNames[v]);
      else if (!k.startsWith("_") && k !== "key") haystack(v, fileNames, out);
    }
  }
  return out;
}

function makeMatcher(query: string, fileNames: Record<string, string>): Matcher | null {
  const ws = words(query);
  if (!ws.length) return null;
  return (value) => {
    const text = haystack(value, fileNames).join(" ").toLowerCase();
    return ws.every((w) => text.includes(w));
  };
}

/** IDs of the file assets a value points to, so their file names can be searched too. */
function assetRefs(value: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((v) => assetRefs(v, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "_ref" && typeof v === "string" && v.startsWith("file-")) out.add(v);
      else assetRefs(v, out);
    }
  }
  return out;
}

function useFileNames(value: unknown): Record<string, string> {
  const client = useClient({ apiVersion });
  const ids = useMemo(() => [...assetRefs(value)].sort(), [value]);
  const idsKey = ids.join(",");
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!ids.length) return;
    let live = true;
    client
      .fetch<{ _id: string; originalFilename?: string }[]>(`*[_id in $ids]{_id, originalFilename}`, { ids })
      .then((rows) => live && setNames(Object.fromEntries(rows.filter((r) => r.originalFilename).map((r) => [r._id, r.originalFilename!]))))
      .catch(() => {});
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refetch only when the set of files changes
  }, [client, idsKey]);
  return names;
}

/** An array field is kept while a search runs if any item matches or one is open for editing. */
function arrayMatches(member: FieldMember, value: unknown, match: Matcher): number {
  const items = Array.isArray(value) ? value : [];
  const open = (member.field as { members?: { kind: string; open?: boolean }[] }).members?.some((m) => m.kind === "item" && m.open);
  const hits = items.filter((item) => match(item)).length;
  return hits || (open ? 1 : 0);
}

function fieldMatches(member: FieldMember, doc: Record<string, unknown> | undefined, match: Matcher): number {
  const value = doc?.[member.name];
  if (member.field.schemaType.jsonType === "array") return arrayMatches(member, value, match);
  const { title, description } = member.field.schemaType;
  return match([title, description, value]) ? 1 : 0;
}

export function SearchableDocumentInput(props: ObjectInputProps) {
  const [query, setQuery] = useState("");
  const fileNames = useFileNames(props.value);
  const match = useMemo(() => makeMatcher(query, fileNames), [query, fileNames]);

  const { members, count } = useMemo(() => {
    if (!match) return { members: props.members, count: 0 };
    let count = 0;
    const out: ObjectMember[] = [];
    for (const m of props.members) {
      if (m.kind === "field") {
        const n = fieldMatches(m, props.value, match);
        count += n;
        if (n) out.push(m);
      } else if (m.kind === "fieldSet") {
        const inner = m.fieldSet.members.filter((f): f is FieldMember => f.kind === "field" && fieldMatches(f, props.value, match) > 0);
        count += inner.length;
        if (inner.length) out.push({ ...m, fieldSet: { ...m.fieldSet, collapsed: false, members: inner } } as FieldSetMember);
      } else out.push(m);
    }
    return { members: out, count };
  }, [match, props.members, props.value]);

  const hasLists = props.schemaType.fields.some((f) => f.type.jsonType === "array");
  const hint = count
    ? `${count} match${count === 1 ? "" : "es"}. Clear the search to see everything${hasLists ? " and to drag items into a new order" : ""}.`
    : "No matches. Try a shorter word, or part of the file name.";

  return (
    <Stack gap={4}>
      <Card paddingBottom={3} borderBottom>
        <Stack gap={3}>
          <TextInput
            icon={SearchIcon}
            placeholder="Search this page: titles, links and file names"
            aria-label="Search this page"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            clearButton={query.length > 0}
            onClear={() => setQuery("")}
          />
          {match && (
            <Text size={1} muted>
              {hint}
            </Text>
          )}
        </Stack>
      </Card>
      <SearchContext.Provider value={match}>{props.renderDefault({ ...props, members })}</SearchContext.Provider>
    </Stack>
  );
}

/** While searching, show only matching items (and any being edited), and pause drag-to-reorder. */
function filtered<
  P extends {
    members: { kind: string; open?: boolean; item?: { value?: unknown }; parentSchemaType?: ArraySchemaType }[];
    schemaType: ArraySchemaType;
  },
>(props: P, match: Matcher): P {
  // Each item reads "sortable" from its own parentSchemaType, so switch it off there too.
  const schemaType = { ...props.schemaType, options: { ...props.schemaType.options, sortable: false } };
  return {
    ...props,
    schemaType,
    members: props.members
      .filter((m) => m.kind !== "item" || m.open || match(m.item?.value))
      .map((m) => (m.kind === "item" ? { ...m, parentSchemaType: schemaType } : m)),
  };
}

export function SearchableArrayInput(props: ArrayOfObjectsInputProps) {
  const match = useContext(SearchContext);
  return props.renderDefault(match ? filtered(props, match) : props);
}

export function SearchablePrimitiveArrayInput(props: ArrayOfPrimitivesInputProps) {
  const match = useContext(SearchContext);
  return props.renderDefault(match ? filtered(props, match) : props);
}
