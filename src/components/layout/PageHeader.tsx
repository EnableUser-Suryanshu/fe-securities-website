import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { ChevronRight } from "lucide-react";
import { SplitText } from "@/components/motion/SplitText";
import { VoxelVisual } from "@/components/three/LazyScenes";
import type { Preset } from "@/components/three/voxels";
import { cn } from "@/lib/utils";

export type Fact = { label: string; value: ReactNode };

/**
 * Inner-page hero: breadcrumb, two-tone title, short intro and actions on the left;
 * a 3D block sculpture inside soft orbit rings on the right; optional key facts as compact cards.
 */
export function PageHeader({
  title,
  accent,
  accentFirst,
  intro,
  crumb,
  visual,
  visualNode,
  facts,
  children,
}: {
  title: string;
  accent?: string;
  accentFirst?: boolean;
  intro: ReactNode;
  crumb: string;
  visual?: Preset;
  /** A custom 3D scene instead of a voxel preset (shown inside the same orbit rings). */
  visualNode?: ReactNode;
  facts?: Fact[];
  children?: ReactNode;
}) {
  const ACCENT = "font-semibold text-fe-blue";
  const parts = accent ? (accentFirst ? [{ text: accent, className: ACCENT }, title] : [title, { text: accent, className: ACCENT }]) : [title];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky via-white to-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[30rem] rounded-full bg-fe-blue-100/40 blur-3xl" />
      <div className="container-fe relative grid items-center gap-8 pb-10 pt-8 lg:min-h-[27rem] lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-12">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-[0.8125rem]" data-reveal>
            <ol className="flex items-center gap-1.5 text-muted">
              <li>
                <SmartLink href="/" className="hover:text-fe-blue">
                  Home
                </SmartLink>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-fe-blue">
                {crumb}
              </li>
            </ol>
          </nav>
          <SplitText
            as="h1"
            parts={parts}
            className="text-[2.3rem] font-light leading-[1.12] text-balance text-ink sm:text-[3rem] xl:text-[3.4rem]"
          />
          <div className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-pretty text-body sm:text-base" data-reveal>
            {intro}
          </div>
          {children && (
            <div className="mt-7 flex flex-wrap items-center gap-3" data-reveal>
              {children}
            </div>
          )}
          {facts && (
            <dl className={cn("mt-8 grid gap-2.5", facts.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3")} data-pop-group>
              {facts.map((f) => (
                <div key={f.label} data-pop className="min-w-0 rounded-xl border border-line bg-white/80 px-3.5 py-2.5 backdrop-blur">
                  <dt className="text-[0.72rem] text-muted">{f.label}</dt>
                  <dd className="mt-0.5 text-[0.8125rem] font-medium leading-snug text-ink [overflow-wrap:anywhere]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {(visual || visualNode) && (
          <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
            <OrbitRings />
            <div className="absolute inset-[9%]">{visualNode ?? (visual && <VoxelVisual preset={visual} />)}</div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Decorative concentric rings with small orbiting dots. */
export function OrbitRings({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="absolute inset-[4%] rounded-full bg-gradient-to-br from-fe-blue-50 via-white to-fe-green-50" />
      <div className="absolute inset-[4%] animate-orbit rounded-full border border-fe-blue-100">
        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fe-blue" />
        <span className="absolute bottom-[14%] left-[3%] size-2 rounded-full bg-fe-green" />
      </div>
      <div className="absolute inset-[18%] animate-orbit-fast rounded-full border border-dashed border-fe-blue-200/80">
        <span className="absolute -right-1 top-1/2 size-2 rounded-full bg-fe-green" />
      </div>
    </div>
  );
}
