"use client";

import { useId, useMemo, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { computeFees, feeCalculatorDefaults, feeCalculatorNote, pmsDocuments } from "@/lib/content/pms";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/utils";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

/** Indian compact notation for axis ticks and tiles: 50 L, 1.2 Cr. */
function trim(s: string) {
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
}
function compact(n: number) {
  const a = Math.abs(n);
  if (a >= 1e7) return `${trim((n / 1e7).toFixed(a >= 1e8 ? 0 : 2))} Cr`;
  if (a >= 1e5) return `${trim((n / 1e5).toFixed(a >= 1e6 ? 1 : 2))} L`;
  return inr.format(n);
}

function niceMax(v: number) {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => f <= x) ?? 10;
  return step * exp;
}

type State = { capital: number; managementFee: number; otherExpenses: number; brokerage: number; scenario: number[] };

const initial: State = { ...feeCalculatorDefaults, scenario: [...feeCalculatorDefaults.scenario] };

function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  suffix = "%",
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.8125rem] font-medium text-ink">
          {label} <span className="font-normal text-muted">({hint})</span>
        </label>
        <span className="num rounded-full bg-fe-blue-50 px-2.5 py-0.5 text-[0.8125rem] font-semibold text-fe-blue-dark">
          {pct.format(value)}
          {suffix}
        </span>
      </div>
      <input
        autoComplete="off"
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="fee-range mt-2 w-full cursor-pointer"
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
      />
    </div>
  );
}

/**
 * Interactive version of FE Securities’ published PMS fee calculator (SEBI’s generic illustration format).
 * Every row follows the published formula i–x; nothing else is added.
 */
export function FeeCalculator() {
  const [s, setS] = useState<State>(initial);
  const [hover, setHover] = useState<number | null>(null);
  const capId = useId();
  const tipId = useId();
  const years = useMemo(() => computeFees(s), [s]);
  const totalCharges = years.reduce((n, y) => n + y.totalCharges, 0);
  const final = years[years.length - 1];
  const max = niceMax(Math.max(s.capital, ...years.map((y) => y.closing)) * 1.05);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  const changed = JSON.stringify(s) !== JSON.stringify(initial);

  const rows: { key: string; label: string; formula: string; get: (y: (typeof years)[number]) => number; strong?: boolean; percent?: boolean }[] = [
    { key: "i", label: "Capital contributed / assets under management", formula: "i = a (then previous ix)", get: (y) => y.opening },
    { key: "ii", label: "Gain / (loss) on investment based on the scenario", formula: "ii = i × scenario", get: (y) => y.gain },
    { key: "iii", label: "Gross value of the portfolio at the end of the year", formula: "iii = i + ii", get: (y) => y.gross },
    { key: "iv", label: "Daily weighted average assets under management", formula: "iv = (i + iii) / 2", get: (y) => y.average },
    { key: "v", label: "Other expenses", formula: "v = iv × c", get: (y) => y.otherExpenses },
    { key: "vi", label: "Brokerage and transaction cost", formula: "vi = iv × d", get: (y) => y.brokerage },
    { key: "vii", label: "Management fees", formula: "vii = (iv + v + vi) × b", get: (y) => y.managementFee },
    { key: "viii", label: "Total charges during the year", formula: "viii = v + vi + vii", get: (y) => y.totalCharges, strong: true },
    { key: "ix", label: "Net value of the portfolio at the end of the year", formula: "ix = iii + viii", get: (y) => y.closing, strong: true },
    { key: "x", label: "% portfolio return", formula: "x = ((ix − i) / i) %", get: (y) => y.returnPct, percent: true },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
        {/* Inputs */}
        <div className="card space-y-6 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[1.0625rem] font-semibold">Assumptions</h2>
            <button
              type="button"
              onClick={() => setS(initial)}
              disabled={!changed}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-medium text-fe-blue hover:bg-fe-blue-50 disabled:cursor-default disabled:opacity-40"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" /> Reset
            </button>
          </div>

          <div>
            <label htmlFor={capId} className="text-[0.8125rem] font-medium text-ink">
              Capital contribution <span className="font-normal text-muted">(a)</span>
            </label>
            <div className="mt-2 flex items-center rounded-xl border border-line-strong bg-mist/60 focus-within:border-fe-blue focus-within:bg-white focus-within:ring-4 focus-within:ring-fe-blue/15">
              <span className="pl-4 text-[0.875rem] font-medium text-muted">Rs.</span>
              <input
        autoComplete="off"
                id={capId}
                inputMode="numeric"
                value={inr.format(s.capital)}
                onChange={(e) => {
                  const n = Number(e.target.value.replace(/[^\d]/g, ""));
                  setS((p) => ({ ...p, capital: Math.min(n, 1e12) }));
                }}
                className="num h-11 w-full bg-transparent px-2 text-[0.9375rem] font-semibold text-ink outline-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[5_000_000, 10_000_000, 25_000_000, 50_000_000].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setS((p) => ({ ...p, capital: v }))}
                  aria-pressed={s.capital === v}
                  className={cn(
                    "num cursor-pointer rounded-full border px-2.5 py-1 text-[0.72rem] font-medium transition-colors",
                    s.capital === v ? "border-fe-blue bg-fe-blue text-white" : "border-line text-body hover:border-fe-blue hover:text-fe-blue",
                  )}
                >
                  Rs. {compact(v)}
                </button>
              ))}
            </div>
          </div>

          <Slider label="Management fee" hint="b, per annum" value={s.managementFee} min={0} max={5} step={0.05} onChange={(v) => setS((p) => ({ ...p, managementFee: v }))} />
          <Slider label="Other expenses" hint="c, per annum" value={s.otherExpenses} min={0} max={3} step={0.05} onChange={(v) => setS((p) => ({ ...p, otherExpenses: v }))} />
          <Slider label="Brokerage and transaction cost" hint="d" value={s.brokerage} min={0} max={2} step={0.05} onChange={(v) => setS((p) => ({ ...p, brokerage: v }))} />

          <fieldset>
            <legend className="text-[0.8125rem] font-medium text-ink">
              Gain / (loss) scenario <span className="font-normal text-muted">(% per year)</span>
            </legend>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {s.scenario.map((v, i) => (
                <label key={i} className="block">
                  <span className="block text-center text-[0.6875rem] font-medium text-muted">Yr {i + 1}</span>
                  <input
        autoComplete="off"
                    type="number"
                    value={v}
                    min={-100}
                    max={500}
                    step={1}
                    aria-label={`Year ${i + 1} gain or loss, percent`}
                    onChange={(e) => {
                      const n = Math.max(-100, Math.min(500, Number(e.target.value) || 0));
                      setS((p) => ({ ...p, scenario: p.scenario.map((x, j) => (j === i ? n : x)) }));
                    }}
                    className={cn(
                      "num mt-1 h-10 w-full rounded-lg border bg-white text-center text-[0.8125rem] font-semibold outline-none focus:ring-4 focus:ring-fe-blue/15",
                      v < 0 ? "border-red-200 text-red-700" : "border-line-strong text-ink focus:border-fe-blue",
                    )}
                  />
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <dl className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Capital contributed", value: `Rs. ${compact(s.capital)}`, sub: `Rs. ${inr.format(s.capital)}` },
              { label: "Net value after 5 years", value: `Rs. ${compact(final.closing)}`, sub: `Rs. ${inr.format(final.closing)}`, accent: true },
              { label: "Total charges, 5 years", value: `Rs. ${compact(-totalCharges)}`, sub: `Rs. ${inr.format(-totalCharges)}` },
            ].map((t) => (
              <div key={t.label} className={cn("rounded-2xl p-5", t.accent ? "bg-gradient-to-br from-fe-blue to-fe-blue-dark text-white" : "card")}>
                <dt className={cn("text-[0.78rem]", t.accent ? "text-white/90" : "text-muted")}>{t.label}</dt>
                <dd className="num mt-1 text-[1.6rem] font-semibold leading-tight">{t.value}</dd>
                <dd className={cn("num text-[0.72rem]", t.accent ? "text-white/90" : "text-muted")}>{t.sub}</dd>
              </div>
            ))}
          </dl>

          <figure className="card p-5 sm:p-6">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[0.9375rem] font-semibold text-ink">Net value of the portfolio at the end of each year (ix)</span>
              <span className="text-[0.75rem] text-muted">Hover or focus a year for the breakdown</span>
            </figcaption>
            <div className="relative mt-5 h-64 pl-14 sm:h-72">
              {/* gridlines + ticks */}
              {ticks.map((t) => (
                <div key={t} aria-hidden="true" className="absolute left-14 right-0 border-t border-line" style={{ bottom: `${(t / max) * 100}%` }}>
                  <span className="num absolute -left-14 -translate-y-1/2 pr-2 text-[0.6875rem] text-muted">{compact(t)}</span>
                </div>
              ))}
              {/* capital reference */}
              <div aria-hidden="true" className="absolute left-14 right-0 border-t border-ink/40" style={{ bottom: `${(s.capital / max) * 100}%` }}>
                <span className="absolute right-0 -translate-y-full pb-0.5 text-[0.6875rem] font-medium text-body">Capital</span>
              </div>
              <div className="absolute inset-y-0 left-14 right-0 flex">
                {years.map((y, i) => (
                  <div
                    key={y.year}
                    tabIndex={0}
                    role="img"
                    aria-label={`Year ${y.year}: net value Rs. ${inr.format(y.closing)}, return ${pct.format(y.returnPct)} percent`}
                    aria-describedby={hover === i ? tipId : undefined}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="group relative flex flex-1 cursor-default items-end justify-center outline-none"
                  >
                    <div className={cn("absolute inset-x-1 inset-y-0 rounded-lg transition-colors", hover === i && "bg-fe-blue-50/60")} />
                    <div
                      className="relative w-6 rounded-t-[4px] bg-fe-blue transition-[height] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-focus-visible:ring-2 group-focus-visible:ring-fe-blue/40 group-focus-visible:ring-offset-2"
                      style={{ height: `${Math.max(0, (y.closing / max) * 100)}%` }}
                    >
                      {i === years.length - 1 && (
                        <span className="num absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap text-[0.75rem] font-semibold text-ink">
                          {compact(y.closing)}
                        </span>
                      )}
                    </div>
                    {hover === i && (
                      <div
                        id={tipId}
                        role="tooltip"
                        className={cn(
                          "pointer-events-none absolute top-1 z-10 w-56 rounded-xl border border-line bg-white p-3 text-left shadow-[0_18px_40px_-18px_rgba(15,28,43,0.45)]",
                          i >= 3 ? "right-1/2" : "left-1/2",
                        )}
                      >
                        <p className="text-[0.75rem] font-semibold text-ink">Year {y.year}</p>
                        <dl className="mt-1.5 space-y-1 text-[0.72rem]">
                          {[
                            ["Opening value (i)", y.opening],
                            ["Gain / (loss) (ii)", y.gain],
                            ["Total charges (viii)", y.totalCharges],
                            ["Net value (ix)", y.closing],
                          ].map(([k, v]) => (
                            <div key={k as string} className="flex justify-between gap-3">
                              <dt className="text-muted">{k}</dt>
                              <dd className="num font-medium text-ink">{inr.format(v as number)}</dd>
                            </div>
                          ))}
                          <div className="flex justify-between gap-3 border-t border-line pt-1">
                            <dt className="text-muted">Return (x)</dt>
                            <dd className="num font-semibold text-ink">{pct.format(y.returnPct)}%</dd>
                          </div>
                        </dl>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2 flex pl-14">
              {years.map((y) => (
                <span key={y.year} className="flex-1 text-center text-[0.75rem] font-medium text-muted">
                  Yr {y.year}
                  <span className={cn("num block text-[0.6875rem]", s.scenario[y.year - 1] < 0 ? "text-red-700" : "text-fe-green-dark")}>
                    {s.scenario[y.year - 1] > 0 ? "+" : ""}
                    {s.scenario[y.year - 1]}%
                  </span>
                </span>
              ))}
            </div>
          </figure>
        </div>
      </div>

      {/* Table view: the published format, row by row */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <h2 className="text-[1.0625rem] font-semibold">Year-by-year calculation</h2>
          <SmartLink href={pmsDocuments.feeCalculator.href} className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-fe-blue hover:text-fe-blue-dark">
            <Download aria-hidden="true" className="size-4" /> Download the Excel calculator
          </SmartLink>
        </div>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Fee calculation, year by year">
          <table className="table-fe min-w-[56rem]">
            <caption className="sr-only">Fee calculation for each year, rows i to x</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[38%]">
                  Item
                </th>
                {years.map((y) => (
                  <th key={y.year} scope="col" className="num !text-right">
                    Yr {y.year}
                    <span className="block font-normal text-muted">{s.scenario[y.year - 1]}%</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className={cn(r.strong && "bg-sky/70")}>
                  <th scope="row" className={cn(!r.strong && "!font-normal")}>
                    <span className="num mr-2 inline-block w-8 text-fe-blue">{r.key}</span>
                    {r.label}
                    <span className="mt-0.5 block pl-10 text-[0.72rem] font-normal text-muted">{r.formula}</span>
                  </th>
                  {years.map((y) => {
                    const v = r.get(y);
                    return (
                      <td key={y.year} className={cn("num text-right", r.strong && "font-semibold text-ink", v < 0 && "text-red-700")}>
                        {r.percent ? `${pct.format(v)}%` : inr.format(v)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line bg-mist px-5 py-4 text-[0.78rem] leading-relaxed text-muted sm:px-6">
          <span className="font-semibold text-ink">Note:</span> {feeCalculatorNote}
        </p>
      </div>
    </div>
  );
}
