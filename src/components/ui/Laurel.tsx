/** Small laurel wreath used around milestone years. */
export function Laurel({ className }: { className?: string }) {
  const leaves = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {[-1, 1].map((side) => (
        <g key={side} transform={side === 1 ? "translate(64 0) scale(-1 1)" : undefined} fill="#c9a24a">
          <path d="M22 56c-9-6-14-16-13-28" fill="none" stroke="#c9a24a" strokeWidth="1.6" strokeLinecap="round" />
          {leaves.map((l) => (
            <ellipse
              key={l}
              cx={11 + l * 1.2}
              cy={50 - l * 7.5}
              rx="2.2"
              ry="4.6"
              transform={`rotate(${-35 + l * 9} ${11 + l * 1.2} ${50 - l * 7.5})`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
