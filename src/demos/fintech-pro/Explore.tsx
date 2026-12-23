"use client";

import { useState } from "react";
import { categoryName, CURRENT, ledger, money, months } from "./data";
import s from "./dash.module.css";

const tries = ["coffee", "over 100", "dumpling", "energy", "march trip", "subscriptions"];

/** Words narrow by merchant, category or month; "over 40" and "under 10" narrow by size. */
function search(query: string) {
  let q = query.toLowerCase();
  let min = 0;
  let max = Infinity;
  q = q.replace(/\bover\s*\$?(\d+(?:\.\d+)?)/, (_, n) => ((min = +n), " "));
  q = q.replace(/\bunder\s*\$?(\d+(?:\.\d+)?)/, (_, n) => ((max = +n), " "));
  const words = q.split(/\s+/).filter(Boolean);
  return ledger
    .filter((t) => {
      const v = Math.abs(t.amount);
      const text = `${t.who} ${categoryName(t.cat)} ${months[t.month].name}`.toLowerCase();
      return v > min && v < max && words.every((word) => text.includes(word));
    })
    .reverse();
}

export function Explore() {
  const [query, setQuery] = useState("coffee");
  const [all, setAll] = useState(false);
  const found = search(query);
  const shown = all ? found : found.slice(0, 7);
  const out = found.reduce((n, t) => n - Math.min(t.amount, 0), 0);
  const into = found.reduce((n, t) => n + Math.max(t.amount, 0), 0);
  const flips = out ? -1 : 1;
  const byMonth = months.slice(0, CURRENT + 1).map((m, i) => ({
    ...m,
    v: found.filter((t) => t.month === i).reduce((n, t) => n + Math.max(t.amount * flips, 0), 0),
  }));
  const top = Math.max(...byMonth.map((m) => m.v), 1);
  const set = (v: string) => {
    setQuery(v);
    setAll(false);
  };

  return (
    <div>
      <form className={s.searchForm} role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="fp-search" className={s.searchLabel}>
          Search every payment since January
        </label>
        <div className={s.searchBox}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
          <input id="fp-search" type="search" value={query} autoComplete="off" placeholder="A shop, a category, a month, an amount" onChange={(e) => set(e.target.value)} />
        </div>
      </form>
      <div className={s.tries}>
        <span>Try</span>
        {tries.map((t) => (
          <button key={t} type="button" aria-pressed={query === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      {found.length ? (
        <div className={s.split}>
          <div>
            <p className={s.answer} aria-live="polite">
              {out > 0 && <><b>{money(out)}</b> out</>}
              {out > 0 && into > 0 && ", "}
              {into > 0 && <><b>{money(into)}</b> in</>}, across {found.length}{" "}
              {found.length === 1 ? "payment" : "payments"}.
            </p>
            <h3 className={s.subhead}>Money {out ? "out" : "in"}, month by month</h3>
            <ol className={s.bars}>
              {byMonth.map((m) => (
                <li key={m.short}>
                  <span className={s.barValue}>{m.v ? money(m.v) : "0"}</span>
                  <span className={s.bar} style={{ height: `${(m.v / top) * 100}%` }} />
                  <span className={s.barName}>{m.short}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <ul className={s.results}>
              {shown.map((t) => (
                <li key={t.id}>
                  <span className={s.billDate}>
                    {t.day} {months[t.month].short}
                  </span>
                  <span>
                    {t.who}
                    <small>{categoryName(t.cat)}</small>
                  </span>
                  <span className={s.billSum}>{t.amount > 0 ? `+${money(t.amount, true)}` : money(t.amount, true)}</span>
                </li>
              ))}
            </ul>
            {found.length > shown.length && (
              <button type="button" className={s.textButton} onClick={() => setAll(true)}>
                Show all {found.length}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={s.empty}>
          <h3>Nothing matches “{query}”</h3>
          <p>Check the spelling, or search a category such as groceries. You can also type an amount, like “over 50”.</p>
          <button type="button" className={s.textButton} onClick={() => set("")}>
            Clear the search
          </button>
        </div>
      )}
    </div>
  );
}
