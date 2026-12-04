import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { isExternal, isFile } from "@/lib/utils";

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
  /** Announce new-tab behaviour to assistive tech (default true for external links). */
  srNewTab?: boolean;
};

/**
 * Renders next/link for internal routes, a plain anchor for in-page hashes,
 * and a new-tab anchor (with SR hint) for external URLs, PDFs and portals.
 */
export function SmartLink({ href, children, srNewTab = true, ...rest }: Props) {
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
