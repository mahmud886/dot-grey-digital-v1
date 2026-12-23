"use client";

import { useState } from "react";
import { balanceAt, cutoff, dateAfter, ledger, money, upcoming } from "./data";
import { useWidth } from "./useWidth";
import s from "./dash.module.css";

const SAFE = 500;

export function Coming({ month }: { month: number }) {
  const [ref, w] = useWidth<HTMLDivElement>(760);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [extra, setExtra] = useState(0);
  const [at, setAt] = useState<number | null>(null);

  const bills = upcoming(month);
  const days = cutoff(month);
  const everyday =
    ledger
      .filter((t) => t.month === month && t.amount < 0 && !t.bill && t.cat !== "savings")
      .reduce((n, t) => n - t.amount, 0) / days;

  const start = balanceAt(month);
  const kept = bills.filter((b) => !skipped.includes(b.id));
  const points = Array.from({ length: 31 }, (_, d) => ({
    d,
    v: start - everyday * d - extra * (d >= 3 ? 1 : 0) + kept.filter((b) => b.offset <= d).reduce((n, b) => n + b.amount, 0),
  }));
  const low = points.reduce((a, b) => (b.v < a.v ? b : a));
  const short = low.v < SAFE;

  const H = w > 600 ? 400 : 320;
  const pad = { l: 52, r: 12, t: 26, b: 30 };
  const top = Math.ceil((Math.max(...points.map((p) => p.v)) * 1.08) / 1000) * 1000;
  const floor = Math.min(0, Math.floor(low.v / 500) * 500);
  const x = (d: number) => pad.l + (d / 30) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - floor) / (top - floor)) * (H - pad.t - pad.b);
  const line = points.map((p, i) => (i ? `H${x(p.d).toFixed(1)}V${y(p.v).toFixed(1)}` : `M${x(0)} ${y(p.v)}`)).join("");
  const ticks = Array.from({ length: 5 }, (_, i) => floor + ((top - floor) / 4) * i);
  const sel = at === null ? null : points[at];
  const selBills = at === null ? [] : kept.filter((b) => b.offset === at);
  const toggle = (id: string) =>
    setSkipped((list) => (list.includes(id) ? list.filter((i) => i !== id) : [...list, id]));

  const lowLeft = x(low.d) > 165;

  return (
    <div className={s.coming}>
      <p className={s.answer} aria-live="polite">
        {short ? (
          <>
            You would drop to <b>{money(low.v)}</b> on {dateAfter(month, low.d)}. That is under your {money(SAFE)} safety line.
          </>
        ) : (
          <>
            Everything is covered. Your lowest point is <b>{money(low.v)}</b>, on {dateAfter(month, low.d)}.
          </>
        )}
      </p>
      <div className={s.split}>
        <div>
          <div ref={ref} className={s.chartBox}>
            <svg
              viewBox={`0 0 ${w} ${H}`}
              width="100%"
              role="img"
              aria-label={`Projected balance for the next 30 days. Starts at ${money(start)}, lowest ${money(low.v)} on ${dateAfter(month, low.d)}, ends at ${money(points[30].v)}.`}
              onPointerMove={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                const px = ((e.clientX - box.left) / box.width) * w;
                setAt(Math.max(0, Math.min(30, Math.round(((px - pad.l) / (w - pad.l - pad.r)) * 30))));
              }}
              onPointerLeave={() => setAt(null)}
            >
              {ticks.map((t) => (
                <g key={t}>
                  <line className={s.grid} x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} />
                  <text className={s.tick} x={pad.l - 10} y={y(t) + 4} textAnchor="end">
                    {money(t)}
                  </text>
                </g>
              ))}
              <line className={s.safe} x1={pad.l} x2={w - pad.r} y1={y(SAFE)} y2={y(SAFE)} />
              <text className={s.safeLabel} x={w - pad.r} y={y(SAFE) + 17} textAnchor="end">
                Safety line {money(SAFE)}
              </text>
              <path className={s.areaFill} d={`${line}V${y(floor)}H${x(0)}Z`} />
              <path className={s.balance} d={line} />
              {[0, 10, 20, 30].map((d) => (
                <text key={d} className={s.tick} x={x(d)} y={H - 8} textAnchor={d === 0 ? "start" : d === 30 ? "end" : "middle"}>
                  {d === 0 ? "Today" : dateAfter(month, d)}
                </text>
              ))}
              {sel ? (
                <g>
                  <line className={s.cross} x1={x(sel.d)} x2={x(sel.d)} y1={pad.t} y2={H - pad.b} />
                  <circle className={s.dot} cx={x(sel.d)} cy={y(sel.v)} r={5} />
                </g>
              ) : (
                <g>
                  <circle className={s.dotLit} cx={x(low.d)} cy={y(low.v)} r={7} />
                  <text className={s.lowLabel} x={x(low.d) + (lowLeft ? -16 : 16)} y={y(low.v) - 26} textAnchor={lowLeft ? "end" : "start"}>
                    Lowest, {money(low.v)}
                  </text>
                </g>
              )}
            </svg>
            {sel && (
              <div className={s.tip} style={{ left: `${(x(sel.d) / w) * 100}%` }} data-flip={sel.d > 18}>
                <b>{money(sel.v)}</b>
                <span>{sel.d ? dateAfter(month, sel.d) : "Today"}</span>
                {selBills.map((b) => (
                  <span key={b.id}>
                    {b.who} {money(b.amount)}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className={s.whatIf}>
            <label htmlFor="fp-extra">What if I spend an extra {money(extra)} this week?</label>
            <input id="fp-extra" type="range" min={0} max={3000} step={50} value={extra} onChange={(e) => setExtra(+e.target.value)} />
          </div>
        </div>
        <div>
          <h3 className={s.subhead}>The next 30 days</h3>
          <p className={s.hint}>Switch one off to see the month without it.</p>
          <ul className={s.bills}>
            {bills.map((b) => {
              const on = !skipped.includes(b.id);
              return (
                <li key={b.id}>
                  <button type="button" role="switch" aria-checked={on} onClick={() => toggle(b.id)}>
                    <span className={s.billDate}>{dateAfter(month, b.offset)}</span>
                    <span className={s.billWho}>{b.who}</span>
                    <span className={s.billSum}>{b.amount > 0 ? `+${money(b.amount)}` : money(b.amount)}</span>
                    <span className={s.switch} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className={s.foot}>
        Everyday spending is estimated at {money(everyday)} a day, from {days} days of this account.
      </p>
    </div>
  );
}
