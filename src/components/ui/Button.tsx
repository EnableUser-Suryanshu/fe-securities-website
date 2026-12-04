import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartLink } from "./SmartLink";
import { cn, isExternal, isFile } from "@/lib/utils";

type Variant = "primary" | "secondary" | "white" | "text";

const base =
  "group relative isolate inline-flex min-h-11 shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-[0.875rem] font-medium transition-[color,background-color,border-color,box-shadow] duration-300 cursor-pointer";

/** Colour sweep that fills the button from the left on hover. */
const sweep =
  "before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:rounded-full before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.7,0,0.2,1)] hover:before:origin-left hover:before:scale-x-100";

const variants: Record<Variant, string> = {
  primary: `bg-fe-blue px-6 text-white shadow-[0_8px_20px_-10px_rgba(27,120,179,0.7)] before:bg-fe-blue-dark ${sweep}`,
  secondary: `border border-fe-blue/60 bg-white px-6 text-fe-blue hover:border-fe-blue before:bg-fe-blue-50 ${sweep}`,
  white: `bg-white px-6 text-fe-blue-dark shadow-[0_10px_24px_-14px_rgba(0,0,0,0.45)] before:bg-fe-blue-50 ${sweep}`,
  text: "px-0 text-fe-blue hover:text-fe-blue-dark",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon = "auto",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: "auto" | "none" | "arrow" | "external";
}) {
  const ext = (isExternal(href) && !href.startsWith("tel:") && !href.startsWith("mailto:")) || isFile(href);
  const resolved = icon === "auto" ? (ext ? "external" : variant === "text" ? "arrow" : "none") : icon;
  return (
    <SmartLink href={href} className={cn(base, variants[variant], className)}>
      {children}
      {resolved === "arrow" && (
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
      {resolved === "external" && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </SmartLink>
  );
}
