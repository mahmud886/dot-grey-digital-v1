"use client";

import { useState } from "react";
import s from "./page.module.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SLOTS = ["6:00", "6:45", "7:30", "8:15", "9:00", "9:45"];

type Table = { id: number; seats: number; x: number; y: number; w: number; h: number; round?: boolean };
const TABLES: Table[] = [
  { id: 1, seats: 2, x: 90, y: 250, w: 58, h: 58, round: true },
  { id: 2, seats: 2, x: 90, y: 370, w: 58, h: 58, round: true },
  { id: 3, seats: 2, x: 90, y: 490, w: 58, h: 58, round: true },
  { id: 4, seats: 4, x: 240, y: 262, w: 84, h: 74 },
  { id: 5, seats: 4, x: 240, y: 402, w: 84, h: 74 },
  { id: 6, seats: 6, x: 410, y: 276, w: 132, h: 76 },
  { id: 7, seats: 4, x: 382, y: 484, w: 84, h: 74 },
  { id: 8, seats: 8, x: 538, y: 452, w: 122, h: 122, round: true },
];

/** Sample availability: fixed, so the demo behaves the same every time. */
const taken = (table: number, day: number, slot: number) =>
  (table * 7 + day * 5 + slot * 3) % 4 === 0 || (day === 4 && slot > 1 && table % 3 !== 0);

const findTable = (party: number, day: number, slot: number) =>
  TABLES.filter((t) => t.seats >= party && t.seats <= Math.max(4, party + 3) && !taken(t.id, day, slot)).sort(
    (a, b) => a.seats - b.seats,
  )[0];

function chairs(t: Table) {
  if (t.round) {
    return Array.from({ length: t.seats }, (_, i) => {
      const a = (i / t.seats) * Math.PI * 2 + (t.seats === 2 ? Math.PI / 2 : 0.4);
      const r = t.w / 2 + 14;
      return [Math.round(t.x + Math.cos(a) * r), Math.round(t.y + Math.sin(a) * r)];
    });
  }
  const per = t.seats / 2;
  return Array.from({ length: t.seats }, (_, i) => {
    const k = i % per;
    const x = t.x - t.w / 2 + (t.w / per) * (k + 0.5);
    return [Math.round(x), Math.round(t.y + (i < per ? -1 : 1) * (t.h / 2 + 13))];
  });
}

export function Booking() {
  const [party, setParty] = useState(4);
  const [day, setDay] = useState(3);
  const [slot, setSlot] = useState<number | null>(2);
  const [held, setHeld] = useState(false);

  const open = SLOTS.map((_, i) => Boolean(findTable(party, day, i)));
  const pick = slot !== null && open[slot] ? slot : null;
  const table = pick === null ? undefined : findTable(party, day, pick);
  const people = party === 1 ? "1 person" : `${party} people`;

  return (
    <section className={s.book} id="book" aria-labelledby="hd-book">
      <div className={s.plan}>
        <svg
          viewBox="0 0 640 580"
          role="img"
          aria-label={table ? `Floor plan. Table ${table.id} is yours.` : "Floor plan of the restaurant"}
        >
          <rect x="6" y="6" width="628" height="568" rx="14" fill="#0f5a45" />
          <g stroke="#1a7a5f" strokeWidth="2">
            {Array.from({ length: 11 }, (_, i) => (
              <path key={i} d={`M${60 + i * 52} 180v392`} />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M8 ${220 + i * 52}h624`} />
            ))}
          </g>
          {/* open kitchen */}
          <rect x="6" y="6" width="628" height="110" rx="14" fill="#2a120b" />
          {[130, 230, 330].map((x) => (
            <g key={x}>
              <circle cx={x} cy="58" r="36" fill="#120603" />
              <circle cx={x} cy="58" r="29" fill="#4a2417" />
              <path d={`M${x + 28} 72l30 16`} stroke="#120603" strokeWidth="9" strokeLinecap="round" />
              <circle cx={x} cy="58" r="18" fill={x === 230 ? "#c2141b" : "#f7a61c"} opacity=".9" />
            </g>
          ))}
          {[440, 500, 560].map((x) => (
            <g key={x}>
              <circle cx={x} cy="58" r="25" fill="#dba75c" />
              <circle cx={x} cy="58" r="19" fill="#b9772c" />
              <circle cx={x - 7} cy="54" r="7" fill="#fff1d3" />
              <circle cx={x + 7} cy="62" r="7" fill="#fff1d3" />
            </g>
          ))}
          <rect x="60" y="116" width="520" height="34" rx="6" fill="#dba75c" />
          <rect x="60" y="140" width="520" height="10" fill="#a8682a" />
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={96 + i * 56} cy="174" r="13" fill="#c2141b" />
          ))}
          <text x="320" y="138" className={s.planText} textAnchor="middle">
            Noodle bar
          </text>
          {TABLES.map((t) => {
            const mine = table?.id === t.id;
            const busy = pick !== null && taken(t.id, day, pick);
            return (
              <g key={t.id} className={s.table} data-mine={mine || undefined} data-busy={busy || undefined}>
                {chairs(t).map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="11" data-chair={mine && i < party ? "on" : "off"} />
                ))}
                <rect
                  x={t.x - t.w / 2}
                  y={t.y - t.h / 2}
                  width={t.w}
                  height={t.h}
                  rx={t.round ? t.w / 2 : 10}
                />
                <text x={t.x} y={t.y + 9} textAnchor="middle">
                  {t.id}
                </text>
              </g>
            );
          })}
          <path d="M270 574h90" stroke="#fff1d3" strokeWidth="12" />
          <text x="315" y="556" className={s.planText} textAnchor="middle" fill="#fff1d3">
            Door
          </text>
        </svg>
        <ul className={s.legend}>
          <li data-k="mine">Yours</li>
          <li data-k="free">Free</li>
          <li data-k="busy">Taken</li>
        </ul>
      </div>

      <div className={s.bookForm}>
        <h2 id="hd-book" className={s.h2}>
          Pull up a chair
        </h2>
        {held && table && pick !== null ? (
          <div className={s.held} role="status">
            <h3>Table {table.id} is held</h3>
            <p>
              {people}, {FULL[day]} at {SLOTS[pick]} pm. We keep it for fifteen minutes after that, then
              the queue gets it.
            </p>
            <p className={s.demo}>Demo only, nothing is sent.</p>
            <button type="button" className={s.btnLine} onClick={() => setHeld(false)}>
              Change the booking
            </button>
          </div>
        ) : (
          <>
            <fieldset className={s.pickRow}>
              <legend>How many of you?</legend>
              <div>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <label key={n}>
                    <input type="radio" name="hd-party" checked={party === n} onChange={() => setParty(n)} />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.pickRow}>
              <legend>Which day this week?</legend>
              <div>
                {DAYS.map((d, i) => (
                  <label key={d}>
                    <input
                      type="radio"
                      name="hd-day"
                      aria-label={FULL[i]}
                      checked={day === i}
                      onChange={() => setDay(i)}
                    />
                    <span>{d}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.pickRow}>
              <legend>What time in the evening?</legend>
              <div>
                {SLOTS.map((t, i) => (
                  <label key={t}>
                    <input
                      type="radio"
                      name="hd-slot"
                      aria-label={`${t} pm${open[i] ? "" : ", full"}`}
                      checked={pick === i}
                      disabled={!open[i]}
                      onChange={() => setSlot(i)}
                    />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={s.bookGo}>
              <p aria-live="polite">
                {table && pick !== null
                  ? `Table ${table.id}, ${people}, ${FULL[day]} at ${SLOTS[pick]} pm.`
                  : open.some(Boolean)
                    ? "Pick a time that is still open."
                    : `No table for ${people} on ${FULL[day]}. Try another day.`}
              </p>
              <button type="button" className={s.btnGold} disabled={!table} onClick={() => setHeld(true)}>
                Hold this table
              </button>
              <p className={s.demo}>Demo only, nothing is sent.</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
