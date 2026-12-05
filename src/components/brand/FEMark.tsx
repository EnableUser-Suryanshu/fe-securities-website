import { cn } from "@/lib/utils";

/**
 * Vector reconstruction of the official FE Securities “FE” mark.
 * Geometry measured from the original logo artwork (felogo.jpg, 223 × 156 units).
 */
export const FE_F_PATH = "M0 0H111V30H38V66H96V95H38V156H0Z";
export const FE_E_PATH = "M111 0H223V30H148V62H207V95H148V126H223V156H111Z";

export function FEMark({ className, title = "FE Securities" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 223 156"
      className={cn("h-8 w-auto", className)}
      // An empty title means the mark is decorative (its text is announced elsewhere).
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true, focusable: false })}
    >
      <path d={FE_F_PATH} fill="#1B78B3" />
      <path d={FE_E_PATH} fill="#239847" />
    </svg>
  );
}
