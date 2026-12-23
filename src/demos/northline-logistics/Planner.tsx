"use client";

import { useId, useState } from "react";
import { drawn, findRoute, HUBS, MODES, MODE_NAME, whyNot, type Mode } from "./network";
import s from "./page.module.css";

const LAND = [
  "M190 80L262 80L250 165L300 215L300 285L365 330L352 398L300 420L178 430L232 372L190 340L232 282L180 210Z",
  "M100 240L150 240L160 300L130 350L70 350L80 290Z",
  "M0 700V590L250 600L262 512L186 492L186 470L300 480L345 440L425 400L432 335L505 280L562 270L552 190L562 130L600 130L600 200L622 250L700 232L780 240L860 220L1000 130V700H735L690 640H662L684 700H604L580 645L440 655L396 700Z",
  "M430 0L440 60L520 70L592 36L622 100L650 200L700 190L742 120V40L764 0Z",
];

function HubSelect({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div className={s.select}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {Object.values(HUBS).map((h) => (
          <option key={h.code} value={h.code}>
            {h.name}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path d="M3 7l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    </div>
  );
}

export function Planner() {
  const id = useId();
  const [from, setFrom] = useState("ROT");
  const [to, setTo] = useState("HAM");
  const [mode, setMode] = useState<Mode>("road");
  const [end, setEnd] = useState<"from" | "to">("to");

  // Picking the hub that is already at the other end swaps the two.
  const pick = (which: "from" | "to", hub: string) => {
    if (which === "from") {
      if (hub === to) setTo(from);
      setFrom(hub);
    } else {
      if (hub === from) setFrom(to);
      setTo(hub);
    }
  };

  const all = MODES.map((m) => ({ mode: m, route: findRoute(from, to, m) }));
  const route = all.find((a) => a.mode === mode)?.route ?? null;
  const best = all.filter((a) => a.route).sort((a, b) => a.route!.days - b.route!.days)[0];
  const A = HUBS[from];
  const B = HUBS[to];

  return (
    <div className={s.planner}>
      <div className={s.controls}>
        <HubSelect label="From" value={from} onChange={(v) => pick("from", v)} />
        <button
          type="button"
          className={s.swap}
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label="Swap from and to"
        >
          <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
            <path d="M8 24V5M3 10l5-5 5 5M20 4v19M15 18l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
        </button>
        <HubSelect label="To" value={to} onChange={(v) => pick("to", v)} />
        <fieldset className={s.modes}>
          <legend>By</legend>
          <div>
            {all.map(({ mode: m, route: r }) => (
              <label key={m}>
                <input type="radio" name={`${id}-mode`} checked={mode === m} onChange={() => setMode(m)} />
                <b>{MODE_NAME[m]}</b>
                <span>{r ? `${r.days} ${r.days > 1 ? "days" : "day"}` : "No service"}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={s.mapCol}>
        <div className={s.map}>
          <div className={s.mapIn}>
          <svg viewBox="0 0 1000 700" aria-hidden="true" focusable="false">
            {LAND.map((d) => (
              <path key={d} d={d} fill="#dddcd6" />
            ))}
            <path d={drawn(mode)} className={s.net} data-mode={mode} />
            {route && (
              <g key={`${from}${to}${mode}`} className={s.routeLine}>
                <path d={route.d} pathLength={1} stroke="#2a2c2d" strokeWidth="17" />
                <path d={route.d} pathLength={1} stroke="#ffc20e" strokeWidth="9" />
              </g>
            )}
          </svg>
          {Object.values(HUBS).map((h) => {
            const role = h.code === from ? "from" : h.code === to ? "to" : undefined;
            return (
              <button
                key={h.code}
                type="button"
                className={s.hub}
                data-role={role}
                data-label={h.label}
                data-served={h.cut[mode] ? true : false}
                style={{ left: `${h.x / 10}%`, top: `${h.y / 7}%` }}
                onClick={() => pick(end, h.code)}
                aria-label={`${h.name}${role ? `, ${role === "from" ? "origin" : "destination"}` : ""}. Set as ${end === "from" ? "origin" : "destination"}`}
              >
                <i />
                <span>{h.name}</span>
              </button>
            );
          })}
          </div>
        </div>
        <div className={s.endPick} role="group" aria-label="Tapping a hub on the map sets">
          <span aria-hidden="true">Tap the map to set</span>
          {(["from", "to"] as const).map((e) => (
            <button key={e} type="button" aria-pressed={end === e} onClick={() => setEnd(e)}>
              {e === "from" ? "Origin" : "Destination"}
            </button>
          ))}
        </div>
      </div>

      <div className={s.result} aria-live="polite">
        {route ? (
          <>
            <p className={s.days}>
              <strong>{route.days}</strong>
              {route.days > 1 ? "days" : "day"}, {A.name} to {B.name}
            </p>
            <dl>
              <div>
                <dt>Distance</dt>
                <dd>{route.km.toLocaleString("en-GB")} km</dd>
              </div>
              <div>
                <dt>Load by</dt>
                <dd>{route.cut}</dd>
              </div>
              <div>
                <dt>Way</dt>
                <dd>
                  {route.stops.length > 2 ? `via ${route.stops.slice(1, -1).map((c) => HUBS[c].name).join(", ")}` : "Direct"}
                  {route.crossing && ", one ferry"}
                </dd>
              </div>
            </dl>
            <a className={s.btn} href={`mailto:desk@northline.example?subject=${encodeURIComponent(`Rate for ${A.name} to ${B.name} by ${mode}`)}`}>
              Ask the desk for a rate
            </a>
          </>
        ) : (
          <>
            <p className={s.none}>
              No {mode} service from {A.name} to {B.name}.
            </p>
            <p>{whyNot(from, to, mode)}</p>
            {best?.route && (
              <button type="button" className={s.btn} onClick={() => setMode(best.mode)}>
                Go by {best.mode} in {best.route.days} {best.route.days > 1 ? "days" : "day"}
              </button>
            )}
          </>
        )}
        <small>Sample network and times, for this concept only.</small>
      </div>
    </div>
  );
}
