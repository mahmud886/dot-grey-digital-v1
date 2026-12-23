"use client";

import { useEffect, useRef, useState } from "react";
import s from "./page.module.css";

/** Time is counted in days from Monday 2 June, 00:00. Your sessions last an hour. */
const HOUR = 1 / 24;
const sessions = [1 + 16 * HOUR, 3 + 16 * HOUR, 8 + 16 * HOUR, 10 + 16 * HOUR];
const events: { at: number; who: string; text: string }[] = [
  { at: 0.45, who: "Ines", text: "opened the project" },
  { at: 1.4, who: "Tobias", text: "added the canopy survey" },
  { at: 2.35, who: "Ines", text: "logged night one, 14 readings" },
  { at: 2.62, who: "Ines", text: "moved sensor C to the north kerb" },
  { at: 3.4, who: "Tobias", text: "asked if wind was measured" },
  { at: 4.38, who: "Ines", text: "logged night two, 14 readings" },
  { at: 4.7, who: "Tobias", text: "drew the first chart" },
  { at: 5.5, who: "Ines", text: "flagged a faulty reading at 03:00" },
  { at: 7.36, who: "Ines", text: "logged night three, 13 readings" },
  { at: 7.6, who: "Tobias", text: "merged two notes on shade" },
  { at: 8.4, who: "Ines", text: "wrote the method section" },
  { at: 9.39, who: "Tobias", text: "corrected the mean difference to 1.4 °C" },
  { at: 9.46, who: "Ines", text: "answered your question about 02:00" },
  { at: 10.34, who: "Ines", text: "logged night four, 14 readings" },
  { at: 10.44, who: "Tobias", text: "replaced the canopy survey with the 2024 edition" },
  { at: 10.615, who: "Ines", text: "added a card: wind, not shade?" },
  { at: 11.4, who: "Tobias", text: "asked to borrow a wind meter" },
  { at: 12.35, who: "Ines", text: "logged night five, 14 readings" },
  { at: 13.3, who: "Tobias", text: "started the summary" },
];
const DAYS = 14;
const full = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const label = (t: number) => {
  const day = Math.min(DAYS - 1, Math.floor(t));
  const hour = t >= DAYS ? 24 : Math.round((t - day) * 24);
  return `${names[day % 7]} ${day + 2} June, ${String(hour).padStart(2, "0")}:00`;
};

export function Timelines() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1240);
  const [t, setT] = useState(10 + 15 / 24);
  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const small = w < 640;
  const H = small ? 250 : 290;
  const yYou = 62;
  const yProj = H - 62;
  const x = (d: number) => 14 + (d / DAYS) * (w - 28);

  const here = sessions.find((a) => t >= a && t <= a + HOUR);
  const lastIn = [...sessions].reverse().find((a) => a <= t);
  const seenTo = lastIn ?? -1;
  const missed = here === undefined ? events.filter((e) => e.at > seenTo && e.at <= t) : [];
  const from = lastIn === undefined ? 0 : lastIn + HOUR;

  return (
    <div className={s.timelines}>
      <div className={s.readout} aria-live="polite">
        <p className={s.when}>{label(t)}</p>
        <p className={s.count}>
          {here !== undefined ? (
            <>You are in the project. Nothing is hidden from you.</>
          ) : missed.length === 0 ? (
            <>Nothing has changed since you left.</>
          ) : (
            <>
              <mark>
                {missed.length} {missed.length === 1 ? "change" : "changes"}
              </mark>{" "}
              {lastIn === undefined ? "before your first visit." : `since you left on ${full[Math.floor(lastIn) % 7]}.`}
            </>
          )}
        </p>
      </div>
      <div ref={box} className={s.tracks}>
        <svg viewBox={`0 0 ${w} ${H}`} width="100%" aria-hidden="true">
          {here === undefined && (
            <path d={`M${x(from)} ${yYou}H${x(t)}V${yProj}H${x(from)}Z`} className={s.gapFill} />
          )}
          {Array.from({ length: DAYS }, (_, d) => (
            <text key={d} x={x(d + 0.5)} y={H - 10} textAnchor="middle" className={s.dayName}>
              {small ? names[d % 7][0] : `${names[d % 7]} ${d + 2}`}
            </text>
          ))}
          {/* What each visit had to catch up on */}
          {sessions.map((a, i) =>
            events
              .filter((e) => e.at <= a && e.at > (sessions[i - 1] ?? -1) && a <= t)
              .map((e) => (
                <path key={e.at} className={s.thread} d={`M${x(e.at)} ${yProj}C${x(e.at)} ${yProj - 70} ${x(a)} ${yYou + 80} ${x(a)} ${yYou}`} />
              )),
          )}
          <path className={s.trackYou} d={`M${x(0)} ${yYou}H${x(DAYS)}`} />
          <path className={s.trackProj} d={`M${x(0)} ${yProj}H${x(DAYS)}`} />
          {sessions.map((a) => (
            <rect key={a} className={a <= t ? s.visit : s.visitNext} x={x(a) - 5} y={yYou - 17} width={small ? 9 : 12} height={34} rx={2} />
          ))}
          {events.map((e) => (
            <circle
              key={e.at}
              className={e.at > t ? s.evNext : missed.includes(e) ? s.evMissed : s.ev}
              cx={x(e.at)}
              cy={yProj}
              r={missed.includes(e) ? (small ? 7 : 9) : small ? 4 : 5.5}
            />
          ))}
          <text x={x(0)} y={yYou - 28} className={s.trackName}>
            You
          </text>
          <text x={x(0)} y={yProj - 20} className={s.trackName}>
            The project
          </text>
          <path className={s.cursor} d={`M${x(t)} 22V${H - 34}`} />
        </svg>
        <label className={s.sr} htmlFor="pl-scrub">
          Move through two weeks
        </label>
        <input
          id="pl-scrub"
          type="range"
          className={s.scrub}
          min={0}
          max={DAYS * 24}
          step={1}
          value={Math.round(t * 24)}
          aria-valuetext={`${label(t)}. ${missed.length} unseen changes`}
          onChange={(e) => setT(+e.target.value / 24)}
        />
      </div>
      <ul className={s.missed}>
        {missed.length ? (
          missed.slice(-5).map((e) => (
            <li key={e.at}>
              <b>{e.who}</b> {e.text}
              <span>{label(e.at)}</span>
            </li>
          ))
        ) : (
          <li>Drag the handle past a visit and changes start to collect here.</li>
        )}
      </ul>
    </div>
  );
}
