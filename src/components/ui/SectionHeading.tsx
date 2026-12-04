import type { ReactNode } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/lib/utils";

const ACCENT = "font-semibold text-fe-blue";

/**
 * Section title in the site's two-tone style: a light-weight phrase with one
 * bold blue keyword ("Why choose us"). Words rise in when scrolled into view.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  accentFirst,
  description,
  className,
  id,
  as = "h2",
  align = "center",
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  accentFirst?: boolean;
  description?: ReactNode;
  className?: string;
  id?: string;
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  size?: "lg" | "md" | "sm";
}) {
  const parts = accent
    ? accentFirst
      ? [{ text: accent, className: ACCENT }, title]
      : [title, { text: accent, className: ACCENT }]
    : [title];
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p className="eyebrow mb-4" data-reveal>
          {eyebrow}
        </p>
      )}
      <SplitText
        as={as}
        id={id}
        parts={parts}
        className={cn(
          "font-light text-balance text-ink",
          size === "lg" && "text-[2.35rem] leading-[1.12] sm:text-[3.1rem] lg:text-[3.4rem]",
          size === "md" && "text-[1.95rem] leading-[1.18] sm:text-[2.6rem]",
          size === "sm" && "text-[1.6rem] leading-tight sm:text-[2rem]",
        )}
      />
      {description && (
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-pretty text-muted sm:text-base" data-reveal>
          {description}
        </p>
      )}
    </div>
  );
}
