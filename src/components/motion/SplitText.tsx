import { Fragment, createElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Part = string | { text: string; className?: string };

/**
 * Headline whose words rise out of a mask when scrolled into view (driven by PageAnimations).
 * Words are split on the server, so there is no client-side DOM surgery; the accessible name is
 * the plain sentence. Without JavaScript or with reduced motion the text is simply visible.
 */
export function SplitText({
  as = "h2",
  parts,
  className,
  id,
  delay,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  parts: Part[];
  className?: string;
  id?: string;
  delay?: number;
}) {
  const norm = parts.map((p) => (typeof p === "string" ? { text: p } : p));
  const label = norm.map((p) => p.text).join(" ").replace(/\s+/g, " ").trim();
  // Headings can carry an accessible name; for paragraphs the word spans stay readable instead.
  const isHeading = as !== "p";
  const children: ReactNode[] = [];
  norm.forEach((p, pi) => {
    if (p.text === "\n") {
      children.push(<br key={`br-${pi}`} />);
      return;
    }
    p.text
      .split(" ")
      .filter(Boolean)
      .forEach((word, wi) => {
        children.push(
          <Fragment key={`${pi}-${wi}`}>
            <span className="w" aria-hidden={isHeading || undefined}>
              <span className={p.className}>{word}</span>
            </span>{" "}
          </Fragment>,
        );
      });
  });
  return createElement(
    as,
    { id, className: cn(className), "data-split": "", "data-split-delay": delay, "aria-label": isHeading ? label : undefined },
    children,
  );
}

/** Large paragraph whose words fill from grey to ink as you scroll through it. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className} data-scrub-text>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span data-scrub-word>
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}
