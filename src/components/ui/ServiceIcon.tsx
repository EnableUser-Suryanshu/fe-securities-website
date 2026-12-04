import { BriefcaseBusiness, ChartCandlestick, ChartSpline, Coins, Rocket, Vault, type LucideProps } from "lucide-react";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

const ICONS = {
  chart: ChartCandlestick,
  derivatives: ChartSpline,
  ipo: Rocket,
  gold: Coins,
  pms: BriefcaseBusiness,
  vault: Vault,
} satisfies Record<Service["icon"], unknown>;

export function ServiceIcon({ icon, ...props }: { icon: Service["icon"] } & LucideProps) {
  const Icon = ICONS[icon];
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
}

/** Soft gradient tile with a service icon, used on cards and menus. */
export function IconTile({ icon, className, size = "md" }: { icon: Service["icon"]; className?: string; size?: "sm" | "md" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-fe-blue-50 to-fe-blue-100/70 text-fe-blue ring-1 ring-inset ring-fe-blue-100",
        size === "sm" && "size-9 rounded-lg [&_svg]:size-[1.05rem]",
        size === "md" && "size-12 rounded-xl [&_svg]:size-6",
        size === "lg" && "size-14 rounded-2xl [&_svg]:size-7",
        className,
      )}
    >
      <span className="absolute -bottom-1.5 -right-1.5 size-4 rounded-full bg-fe-green/25" />
      <ServiceIcon icon={icon} />
    </span>
  );
}
