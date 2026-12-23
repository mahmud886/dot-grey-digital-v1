"use client";

import { useState } from "react";
import s from "./page.module.css";

type Home = "where" | "coming" | "track" | "explore";
const homes: { id: Home; name: string }[] = [
  { id: "where", name: "Where did it go?" },
  { id: "coming", name: "What’s coming?" },
  { id: "track", name: "Am I on track?" },
  { id: "explore", name: "Explore" },
];

const widgets: [string, Home][] = [
  ["Spending donut", "where"], ["Net worth", "explore"], ["Bill calendar", "coming"], ["Top merchants", "where"],
  ["Budget rings", "track"], ["Cash flow", "where"], ["Exchange rates", "explore"], ["Week on week", "where"],
  ["Payday countdown", "coming"], ["Card activity", "explore"], ["Savings goal", "track"], ["Tax folder", "explore"],
  ["Refunds", "explore"], ["Category trend", "where"], ["Direct debits", "coming"], ["Income split", "where"],
  ["Spending pace", "track"], ["Statements", "explore"], ["Low balance alert", "coming"], ["Merchant map", "explore"],
  ["Biggest payment", "where"], ["Round-ups", "track"], ["Free trials ending", "coming"], ["Cash machine use", "explore"],
  ["Month in review", "where"], ["Receipts", "explore"], ["Projected balance", "coming"], ["No-spend days", "track"],
  ["Shared costs", "explore"], ["Fees paid", "explore"], ["Annual total", "explore"], ["Budget left", "track"],
  ["Subscriptions", "coming"], ["Tips", "explore"], ["Payees", "explore"], ["Unusual activity", "where"],
  ["Interest earned", "explore"], ["Rent share", "track"], ["Standing orders", "coming"], ["Account list", "explore"],
];

export function WidgetSort() {
  const [on, setOn] = useState<Home>("where");
  const count = (h: Home) => widgets.filter((w) => w[1] === h).length;
  return (
    <div className={s.sort}>
      <div className={s.sortKeys} role="group" aria-label="Show what each question replaced">
        {homes.map((h) => (
          <button key={h.id} type="button" aria-pressed={on === h.id} onClick={() => setOn(h.id)}>
            <span>{h.name}</span>
            <b>{count(h.id)}</b>
          </button>
        ))}
      </div>
      <ul className={s.widgets} aria-label="The forty old widgets">
        {widgets.map(([name, h]) => (
          <li key={name} data-on={h === on}>
            {name}
            {h === on && <span className={s.sr}>, now in {homes.find((x) => x.id === h)?.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
