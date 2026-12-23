"use client";

import { useState } from "react";
import { categories, cutoff, ledger, money, months, spentBy } from "./data";
import { useWidth } from "./useWidth";
import s from "./dash.module.css";

/** Everyday spending only: rent and fixed bills would hide the part you can change. */
const everydayBy = (m: number, day: number) =>
  ledger
    .filter((t) => t.month === m && t.day <= day && t.amount < 0 && !t.bill && t.cat !== "savings")
    .reduce((n, t) => n - t.amount, 0);

export function Track({ month }: { month: number }) {
  const [ref, w] = useWidth<HTMLDivElement>(760);
  const [at, setAt] = useState<number | null>(null);
  const len = months[month].days;
  const end = cutoff(month);
  const past = [month - 1, month - 2, month - 3].filter((m) => m >= 0);

  const now = Array.from({ length: end + 1 }, (_, d) => everydayBy(month, d));
  const usual = Array.from({ length: len + 1 }, (_, d) => past.reduce((n, m) => n + everydayBy(m, d), 0) / past.length);
  const by = end === len ? `the end of ${months[month].name}` : `${end} ${months[month].name}`;
  const diff = now[end] - usual[end];

  const H = w > 600 ? 470 : 320;
  const pad = { l: 52, r: 16, t: 26, b: 30 };
  const top = Math.ceil((Math.max(...now, ...usual) * 1.08) / 200) * 200;
  const x = (d: number) => pad.l + (d / len) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / top) * (H - pad.t - pad.b);
  const path = (list: number[]) => list.map((v, d) => `${d ? "L" : "M"}${x(d).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const sel = at === null ? null : Math.min(at, len);

  const rows = categories
    .filter((c) => c.id !== "savings" && c.id !== "home")
    .map((c) => {
      const spent = spentBy(month, end, c.id);
      const pace = past.reduce((n, m) => n + spentBy(m, end, c.id), 0) / past.length;
      return { ...c, spent, pace, state: spent > c.plan ? "over" : spent > pace * 1.12 ? "fast" : "fine" };
    });
  const max = Math.max(...rows.map((r) => Math.max(r.plan, r.spent)));
  const words = { over: "Over plan", fast: "Faster than usual", fine: "On track" } as const;

  return (
    <div>
      <p className={s.answer}>
        {Math.abs(diff) < 12 ? (
          <>You are right on your usual pace for {by}.</>
        ) : (
          <>
            {diff > 0 ? "Faster than usual" : "Slower than usual"}: everyday spending is <b>{money(Math.abs(diff))}</b>{" "}
            {diff > 0 ? "above" : "below"} your normal pace.
          </>
        )}
      </p>
      <div className={s.split}>
        <div>
          <div className={s.legend}>
            <span>
              <i className={s.keyNow} />
              {months[month].name}
            </span>
            <span>
              <i className={s.keyUsual} />
              Your usual month
            </span>
          </div>
          <div ref={ref} className={s.chartBox}>
            <svg
              viewBox={`0 0 ${w} ${H}`}
              width="100%"
              role="img"
              aria-label={`Everyday spending adds up to ${money(now[end])} by day ${end}. Your usual by then is ${money(usual[end])}.`}
              onPointerMove={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                const px = ((e.clientX - box.left) / box.width) * w;
                setAt(Math.max(1, Math.min(len, Math.round(((px - pad.l) / (w - pad.l - pad.r)) * len))));
              }}
              onPointerLeave={() => setAt(null)}
            >
              {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                <g key={f}>
                  <line className={s.grid} x1={pad.l} x2={w - pad.r} y1={y(top * f)} y2={y(top * f)} />
                  <text className={s.tick} x={pad.l - 10} y={y(top * f) + 4} textAnchor="end">
                    {money(top * f)}
                  </text>
                </g>
              ))}
              <path className={s.usual} d={path(usual)} />
              <path className={s.now} d={path(now)} />
              {[1, 10, 20, len].map((d) => (
                <text key={d} className={s.tick} x={x(d)} y={H - 8} textAnchor={d === len ? "end" : "middle"}>
                  {d} {months[month].short}
                </text>
              ))}
              {sel ? (
                <g>
                  <line className={s.cross} x1={x(sel)} x2={x(sel)} y1={pad.t} y2={H - pad.b} />
                  <circle className={s.dot} cx={x(sel)} cy={y(usual[sel])} r={5} />
                  {sel <= end && <circle className={s.dotLit} cx={x(sel)} cy={y(now[sel])} r={6} />}
                </g>
              ) : (
                <circle className={s.dotLit} cx={x(end)} cy={y(now[end])} r={7} />
              )}
            </svg>
            {sel && (
              <div className={s.tip} style={{ left: `${(x(sel) / w) * 100}%` }} data-flip={sel > len * 0.6}>
                <b>
                  {sel} {months[month].short}
                </b>
                <span>{sel <= end ? `${money(now[sel])} so far` : "Not here yet"}</span>
                <span>{money(usual[sel])} usually</span>
              </div>
            )}
          </div>
        </div>
        <div>
          <h3 className={s.subhead}>Against your plan</h3>
          <p className={s.hint}>The notch marks where you usually are by {by}.</p>
          <ul className={s.plans}>
            {rows.map((r) => (
              <li key={r.id}>
                <div className={s.planTop}>
                  <span>{r.name}</span>
                  <span>
                    {money(r.spent)} of {money(r.plan)}
                  </span>
                </div>
                <div className={s.track} style={{ width: `${(Math.max(r.plan, r.spent) / max) * 100}%` }}>
                  <span
                    className={r.state === "fine" ? s.fill : s.fillHot}
                    style={{ width: `${(r.spent / Math.max(r.plan, r.spent)) * 100}%` }}
                  />
                  <span className={s.notch} style={{ left: `${Math.min(100, (r.pace / Math.max(r.plan, r.spent)) * 100)}%` }} />
                </div>
                <span className={s.state} data-state={r.state}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    {r.state === "fine" ? <path d="M3 8.5 6.5 12 13 4.5" /> : <path d="M8 3v6.5M8 12.6v.4" />}
                  </svg>
                  {words[r.state as keyof typeof words]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
