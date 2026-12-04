"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Copies a value to the clipboard with an animated tick and a screen-reader announcement. */
export function CopyButton({ value, label, className, tone = "light" }: { value: string; label: string; className?: string; tone?: "light" | "dark" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      aria-label={`Copy ${label}`}
      data-cursor={copied ? "Copied" : "Copy"}
      className={cn(
        "relative inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-300",
        copied
          ? "border-fe-green bg-fe-green text-white"
          : tone === "dark"
            ? "border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20"
            : "border-line bg-white text-muted hover:border-fe-blue hover:text-fe-blue",
        className,
      )}
    >
      <Copy aria-hidden="true" className={cn("col-start-1 row-start-1 size-3.5 transition-all duration-300", copied ? "scale-50 opacity-0" : "scale-100 opacity-100")} />
      <Check aria-hidden="true" className={cn("col-start-1 row-start-1 size-4 transition-all duration-300", copied ? "scale-100 opacity-100" : "scale-50 opacity-0")} strokeWidth={3} />
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ""}
      </span>
    </button>
  );
}
