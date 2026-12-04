import { Laurel } from "@/components/ui/Laurel";

export type StripItem = { year: string; title: string; text: string };

/** Auto-scrolling strip of milestones (pauses on hover or focus; static with reduced motion). */
export function MilestoneStrip({ items }: { items: StripItem[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-stretch gap-4 pr-4">
      {items.map((m) => (
        <li key={m.year + m.title} className="flex w-[17rem] shrink-0 items-center gap-4 rounded-2xl border border-line bg-white px-4 py-4 shadow-card">
          <span className="relative grid size-16 shrink-0 place-items-center">
            <Laurel className="absolute inset-0 size-full" />
            <span className="num relative text-[0.875rem] font-bold text-[#8a6d22]">{m.year}</span>
          </span>
          <span className="min-w-0">
            <span className="block text-[0.875rem] font-semibold leading-snug text-ink">{m.title}</span>
            <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted">{m.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
      <div className="flex w-max animate-marquee py-2">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
