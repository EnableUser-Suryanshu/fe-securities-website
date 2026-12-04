/**
 * Line illustrations for each service. Every stroke uses pathLength=1 so it can draw itself in.
 * Blue = primary strokes, green = accent.
 */
type Stroke = { d: string; accent?: boolean };

const ART: Record<string, Stroke[]> = {
  equities: [
    { d: "M20 120H190" },
    { d: "M40 58V104M34 70H46V96H34Z" },
    { d: "M72 48V96M66 58H78V84H66Z" },
    { d: "M104 52V90M98 62H110V80H98Z" },
    { d: "M136 30V78M130 38H142V66H130Z" },
    { d: "M168 16V64M162 22H174V52H162Z" },
    { d: "M28 110L72 92L104 96L140 62L184 34", accent: true },
  ],
  derivatives: [
    { d: "M20 120H190M30 18V128" },
    { d: "M30 104H108L176 30" },
    { d: "M36 26L108 98H186", accent: true },
    { d: "M108 112V128", accent: true },
  ],
  ipo: [
    { d: "M105 18V30" },
    { d: "M74 98C74 62 82 40 105 40C128 40 136 62 136 98Z" },
    { d: "M62 98H148" },
    { d: "M99 106A6 6 0 1 0 111 106A6 6 0 1 0 99 106", accent: true },
    { d: "M158 52Q170 70 158 88M172 44Q190 70 172 96", accent: true },
    { d: "M52 52Q40 70 52 88M38 44Q20 70 38 96", accent: true },
  ],
  sgb: [
    { d: "M36 118L48 94H92L104 118Z" },
    { d: "M106 118L118 94H162L174 118Z" },
    { d: "M71 92L83 68H127L139 92Z", accent: true },
    { d: "M20 126H190" },
  ],
  pms: [
    { d: "M60 70A45 45 0 1 0 150 70A45 45 0 1 0 60 70" },
    { d: "M105 70V25M105 70L144 92M105 70L66 96" },
    { d: "M112 18A52 52 0 0 1 160 64L112 64Z", accent: true },
  ],
  depository: [
    { d: "M42 22H168Q176 22 176 30V112Q176 120 168 120H42Q34 120 34 112V30Q34 22 42 22Z" },
    { d: "M80 71A25 25 0 1 0 130 71A25 25 0 1 0 80 71", accent: true },
    { d: "M105 46V96M80 71H130", accent: true },
    { d: "M34 42H26M34 100H26" },
  ],
};

export function ServiceArt({ id, className }: { id: string; className?: string }) {
  const strokes = ART[id] ?? [];
  return (
    <svg viewBox="0 0 210 140" className={className} fill="none" aria-hidden="true" data-art>
      {strokes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          stroke={s.accent ? "#239847" : "#1B78B3"}
          strokeWidth={s.accent ? 2.5 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
