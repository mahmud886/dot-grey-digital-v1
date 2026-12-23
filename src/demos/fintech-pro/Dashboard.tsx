"use client";

import { useRef, useState } from "react";
import { categories, categoryFlow, categoryName, CURRENT, cutoff, money, monthFlow, months, spentBy } from "./data";
import { Flow } from "./Flow";
import { Coming } from "./Coming";
import { Track } from "./Track";
import { Explore } from "./Explore";
import s from "./dash.module.css";

const tabs = [
  { id: "where", name: "Where did it go?" },
  { id: "coming", name: "What’s coming?" },
  { id: "track", name: "Am I on track?" },
  { id: "explore", name: "Explore everything" },
] as const;
type TabId = (typeof tabs)[number]["id"];

function Where({ month }: { month: number }) {
  const [cat, setCat] = useState<string | null>(null);
  const [table, setTable] = useState(false);
  const back = useRef<HTMLButtonElement>(null);
  const end = cutoff(month);
  const flow = monthFlow(month);
  const moves = categories
    .filter((c) => c.id !== "savings")
    .map((c) => ({ id: c.id, by: spentBy(month, end, c.id) - spentBy(month - 1, end, c.id) }))
    .sort((a, b) => Math.abs(b.by) - Math.abs(a.by));
  const mover = moves[0];
  const drill = cat ? categoryFlow(month, cat) : null;
  const prev = cat ? spentBy(month - 1, end, cat) : 0;
  const view = drill ?? flow;
  const when = month === CURRENT ? `by 18 ${months[month].name}` : `in ${months[month].name}`;

  return (
    <div>
      <div className={s.answerRow}>
        <p className={s.answer} aria-live="polite">
          {drill && cat ? (
            <>
              <b>{money(drill.total)}</b> on {categoryName(cat).toLowerCase()} {when}, mostly at {drill.right[0]?.name}. Last month
              it was {money(prev)}.
            </>
          ) : (
            <>
              <b>{money(flow.moneyOut)}</b> went out {when}. {categoryName(mover.id)} changed most:{" "}
              {mover.by > 0 ? "up" : "down"} {money(Math.abs(mover.by))} on {months[month - 1].name}.
            </>
          )}
        </p>
        {cat && (
          <button ref={back} type="button" className={s.back} onClick={() => setCat(null)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M14 5 7 12l7 7" />
            </svg>
            All spending
          </button>
        )}
      </div>
      <Flow
        key={`${month}-${cat}`}
        left={view.left}
        right={view.right}
        hub={cat ? categoryName(cat) : "Your account"}
        lit={cat ? view.right[0]?.id : mover.id}
        label={cat ? `${categoryName(cat)} by week and by merchant` : `Money in and out, ${months[month].name}`}
        onPick={
          cat
            ? undefined
            : (id) => {
                setCat(id);
                requestAnimationFrame(() => back.current?.focus({ preventScroll: true }));
              }
        }
      />
      <div className={s.flowFoot}>
        <p className={s.hint}>
          {cat ? "Weeks on the left, merchants on the right." : "Point at a band to light it. Choose one to open it."}
        </p>
        <button type="button" className={s.textButton} aria-expanded={table} onClick={() => setTable(!table)}>
          {table ? "Hide the table" : "See it as a table"}
        </button>
      </div>
      {table && (
        <table className={s.table}>
          <caption>{cat ? `${categoryName(cat)}, ${when}` : `Money out ${when}`}</caption>
          <thead>
            <tr>
              <th scope="col">{cat ? "Merchant" : "Category"}</th>
              <th scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {view.right.map((r) => (
              <tr key={r.id}>
                <th scope="row">{r.name}</th>
                <td>{money(r.value, true)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export function Dashboard() {
  const [tab, setTab] = useState<TabId>("where");
  const [month, setMonth] = useState(CURRENT);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next =
      e.key === "ArrowRight" ? (i + 1) % tabs.length
      : e.key === "ArrowLeft" ? (i + tabs.length - 1) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(tabs[next].id);
    refs.current[tabs[next].id]?.focus();
  };

  return (
    <div className={s.dash}>
      <div className={s.tabs} role="tablist" aria-label="Questions">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`fp-tab-${t.id}`}
            aria-controls="fp-panel"
            aria-selected={tab === t.id}
            tabIndex={tab === t.id ? 0 : -1}
            className={t.id === "explore" ? s.tabExplore : s.tab}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.id === "explore" && (
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
            )}
            {t.name}
          </button>
        ))}
      </div>
      <div className={s.panel} role="tabpanel" id="fp-panel" aria-labelledby={`fp-tab-${tab}`}>
        {tab !== "explore" && (
          <div className={s.months} role="group" aria-label="Month">
            {months.slice(1, CURRENT + 1).map((m, i) => (
              <button key={m.short} type="button" aria-pressed={month === i + 1} aria-label={m.name} onClick={() => setMonth(i + 1)}>
                {m.short}
              </button>
            ))}
          </div>
        )}
        {tab === "where" && <Where key={month} month={month} />}
        {tab === "coming" && <Coming key={month} month={month} />}
        {tab === "track" && <Track key={month} month={month} />}
        {tab === "explore" && <Explore />}
      </div>
    </div>
  );
}
