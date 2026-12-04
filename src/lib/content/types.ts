/** Small rich-content model for long official texts (policies, charters, notices). */
export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[]; style?: "decimal" | "alpha" | "roman" }
  | { type: "quote"; text: string }
  | { type: "note"; text: string; tone?: "info" | "warn" }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "links"; items: { label: string; href: string }[] }
  | { type: "h3"; text: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type DocContent = {
  intro?: string;
  updated?: string;
  sections: Section[];
};
