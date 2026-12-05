import Link from "next/link";
import { isValidElement, type ComponentProps, type ReactNode } from "react";
import { linkName } from "@/lib/link-names";
import { isExternal, isFile } from "@/lib/utils";

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
  /** Announce new-tab behaviour to assistive tech (default true for external links). */
  srNewTab?: boolean;
  /** Use this accessible name instead of the canonical one (still only when the visible text is part of it). */
  name?: string;
};

/** On-screen text of a React subtree (screen-reader-only parts skipped; aria-hidden text is still seen). */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
    const p = node.props;
    if (/(^|\s)sr-only(\s|$)/.test(p.className ?? "")) return "";
    return textOf(p.children);
  }
  return "";
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/** Words of a label, ignoring case, punctuation and parentheticals (as label-in-name checkers do). */
function words(s: string): string[] {
  let t = s.normalize("NFKD").toLowerCase();
  for (let prev = ""; prev !== t; ) [prev, t] = [t, t.replace(/\([^()]*\)/g, "")];
  return t.replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(" ").filter(Boolean);
}

/** True when every visible word appears, in order and contiguously, in the name (WCAG 2.5.3). */
export function labelInName(visible: string, name: string): boolean {
  const v = words(visible);
  const n = words(name);
  if (!v.length) return true;
  for (let i = 0; i + v.length <= n.length; i++) if (v.every((w, j) => n[i + j] === w)) return true;
  return false;
}

/**
 * The aria-label to apply, so every link to one URL shares one accessible name (WCAG 3.2.4).
 * Only applied when the visible words are part of the canonical name (WCAG 2.5.3 Label in Name).
 */
function accessibleName(href: string, children: ReactNode, name: string | undefined, newTab: boolean) {
  const canonical = name ?? linkName(href);
  if (!canonical) return undefined;
  const visible = norm(textOf(children));
  if (visible === canonical && !name) return undefined;
  // Only when the visible words are part of the canonical name, so the visible label stays in the name.
  if (visible && !labelInName(visible, canonical)) {
    if (process.env.NODE_ENV !== "production") console.warn(`[link-name] "${visible}" → ${href} should read "${canonical}"`);
    return undefined;
  }
  return newTab ? `${canonical} (opens in a new tab)` : canonical;
}

/**
 * Renders next/link for internal routes, a plain anchor for in-page hashes,
 * and a new-tab anchor (with SR hint) for external URLs, PDFs and portals.
 */
export function SmartLink({ href, children, srNewTab = true, name, ...rest }: Props) {
  const newTab = !href.startsWith("#") && !href.startsWith("mailto:") && !href.startsWith("tel:") && (isExternal(href) || isFile(href));
  const label = rest["aria-label"] ?? accessibleName(href, children, name, newTab && srNewTab);
  if (label) rest = { ...rest, "aria-label": label };
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (isExternal(href) || isFile(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        {srNewTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
