import Image from "next/image";
import Link from "next/link";
import { FEMark } from "./FEMark";
import { cn } from "@/lib/utils";

/**
 * Horizontal lockup built from the official artwork: vector FE mark +
 * the original “SECURITIES PVT LTD / Financial Market Specialists” lettering.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center gap-2.5", className)} aria-label="FE Securities Pvt. Ltd., home">
      <FEMark className="h-9 w-auto sm:h-10" title="" />
      <Image
        src="/brand/fe-wordmark.png"
        alt=""
        width={422}
        height={82}
        priority
        className="h-[1.85rem] w-auto sm:h-[2.05rem]"
      />
    </Link>
  );
}
