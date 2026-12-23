"use client";

import { useState } from "react";
import { MarkShape } from "./Mark";
import s from "./page.module.css";

const WAYS = [
  { id: "signal", name: "Signal", band: "#ff4b0a", bandInk: "#16181a", ground: "#ffffff", ink: "#16181a" },
  { id: "volt", name: "Volt", band: "#16181a", bandInk: "#dfff3a", ground: "#dfff3a", ink: "#16181a" },
  { id: "night", name: "Night", band: "#ff4b0a", bandInk: "#16181a", ground: "#16181a", ink: "#ffffff" },
];
const RACES = ["5K", "10K", "Half", "Marathon"];
const STOPS = [1, 5, 10];

/** Printed heights in millimetres; angle in arcminutes at the viewer's eye. */
const arcmin = (mm: number, metres: number) => (mm / (metres * 1000)) * 3437.7;
const verdict = (a: number) => (a >= 15 ? "Clear" : a >= 8 ? "If you look for it" : "Gone");

export function Bib() {
  const [name, setName] = useState("SWIFT");
  const [num, setNum] = useState("4010");
  const [race, setRace] = useState(1);
  const [way, setWay] = useState(0);
  const [dist, setDist] = useState(1);
  const w = WAYS[way];

  const shownName = name.trim() || "YOUR NAME";
  const shownNum = num || "0";
  // Long names are set smaller to fit the bib, so they fall out of sight sooner.
  const nameSize = Math.min(58, 640 / Math.max(6, shownName.length));
  const numSize = [0, 330, 330, 262, 206, 166][shownNum.length];
  const mm = 240 / 520; // the bib is drawn 520 units wide and prints 240 mm wide
  const rows = [
    { what: "Number", mm: numSize * 0.7 * mm },
    { what: "Bird", mm: 62 * mm },
    { what: "Name", mm: nameSize * 0.7 * mm },
  ].map((r) => ({ ...r, v: verdict(arcmin(r.mm, dist)) }));

  const k = 1 / dist;
  return (
    <div className={s.bibGrid}>
      <div className={s.stage}>
        <svg viewBox="0 0 900 640" role="img" aria-label={`Race bib ${shownNum}, ${shownName}, seen from ${dist} metres`}>
          <rect width="900" height="640" fill="#ffb08c" />
          <path d="M0 300h900v340H0z" fill="#3a3e42" />
          <path d="M0 300L900 300 900 286 760 262 640 280 500 256 330 282 170 260 0 284z" fill="#c9683f" />
          <path d="M450 300L-520 640h180z M450 300L1420 640h-180z" fill="#f4f3ee" />
          {[0, 1, 2, 3, 4].map((i) => {
            const y0 = 300 + 340 / (1 + i * 1.1);
            const y1 = 300 + 340 / (1.45 + i * 1.1);
            const h = (y: number) => (y - 300) * 0.05;
            return (
              <path
                key={i}
                d={`M${(450 - h(y0)).toFixed(1)} ${y0.toFixed(1)}L${(450 + h(y0)).toFixed(1)} ${y0.toFixed(1)} ${(450 + h(y1)).toFixed(1)} ${y1.toFixed(1)} ${(450 - h(y1)).toFixed(1)} ${y1.toFixed(1)}z`}
                fill="#f4f3ee"
              />
            );
          })}
          {/* runner, drawn at 1 m scale: 520 units is 240 mm */}
          <g className={s.runner} style={{ transform: `translate(450px, 300px) scale(${k})` }}>
            <ellipse cx="0" cy="2370" rx="700" ry="70" fill="#000" opacity=".35" />
            <g strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M210 700L250 1300 200 1700" stroke="#7a4a30" strokeWidth="230" />
              <path d="M-210 700L-260 1400 -220 2150" stroke="#8d583a" strokeWidth="240" />
              <path d="M200 1690L190 1800" stroke="#16181a" strokeWidth="250" />
              <path d="M-220 2180L-230 2300" stroke="#dfff3a" strokeWidth="260" />
              <path d="M-430 -300L-690 220 -420 560" stroke="#8d583a" strokeWidth="165" />
              <path d="M430 -300L720 120 520 -260" stroke="#7a4a30" strokeWidth="165" />
              <path d="M0 -560V-760" stroke="#7a4a30" strokeWidth="230" />
            </g>
            <path d="M-420 560H420L470 1120H60L0 860-60 1120H-470z" fill="#16181a" />
            <path d="M-330 -620C-250 -520 250 -520 330 -620L470 -500C420 -300 420 0 420 580H-420C-420 0-420 -300-470 -500z" fill="#ff4b0a" />
            <path d="M-330 -620C-250 -520 250 -520 330 -620L300 -640C220 -560-220 -560-300 -640z" fill="#16181a" />
            <ellipse cx="0" cy="-960" rx="185" ry="230" fill="#8d583a" />
            <path d="M-200 -980C-210 -1240 210 -1240 200 -980 120 -1050-120 -1050-200 -980z" fill="#16181a" />
            <path d="M-240 -985H240L230 -1020H-230z" fill="#dfff3a" />

            {/* the bib */}
            <g transform="translate(-260 -190)">
              <path d="M6 10h520v380H6z" fill="#000" opacity=".25" />
              <path d="M0 0h520v380H0z" fill={w.ground} />
              <path d="M0 0h520v92H0z" fill={w.band} />
              <g transform="translate(40 14) scale(.29)" color={w.bandInk}>
                <MarkShape weight="print" />
              </g>
              <text x="484" y="65" textAnchor="end" className={s.bibRace} fill={w.bandInk}>
                {RACES[race]}
              </text>
              <text
                x="260"
                y={196 + numSize * 0.36}
                textAnchor="middle"
                className={s.bibNum}
                fontSize={numSize}
                fill={w.ink}
              >
                {shownNum}
              </text>
              <text x="260" y="358" textAnchor="middle" className={s.bibName} fontSize={nameSize} fill={w.ink}>
                {shownName}
              </text>
              {[[18, 18], [502, 18], [18, 362], [502, 362]].map(([x, y]) => (
                <g key={`${x}${y}`}>
                  <circle cx={x} cy={y} r="8" fill="#8b8f93" />
                  <path d={`M${x - 10} ${y + 5}l20-10`} stroke="#e9eaea" strokeWidth="4" strokeLinecap="round" />
                </g>
              ))}
            </g>
          </g>
        </svg>
        <div className={s.view}>
          <label htmlFor="ka-dist">
            View from <output htmlFor="ka-dist">{dist} m</output>
          </label>
          <input
            id="ka-dist"
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={dist}
            aria-valuetext={`${dist} metres`}
            onChange={(e) => setDist(Number(e.target.value))}
          />
          <div className={s.stops}>
            {STOPS.map((m) => (
              <button key={m} type="button" aria-pressed={dist === m} onClick={() => setDist(m)}>
                {m} m
              </button>
            ))}
          </div>
        </div>
        <dl className={s.read} aria-live="polite">
          {rows.map((r) => (
            <div key={r.what} data-v={r.v}>
              <dt>{r.what}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <form className={s.bibForm} onSubmit={(e) => e.preventDefault()}>
        <label className={s.field}>
          <span>Number, up to five digits</span>
          <input
            inputMode="numeric"
            autoComplete="off"
            value={num}
            maxLength={5}
            onChange={(e) => setNum(e.target.value.replace(/\D/g, "").slice(0, 5))}
          />
        </label>
        <label className={s.field}>
          <span>Name on the bib, any nickname</span>
          <input
            autoComplete="off"
            spellCheck={false}
            value={name}
            maxLength={14}
            onChange={(e) => setName(e.target.value.toUpperCase().slice(0, 14))}
          />
        </label>
        <fieldset>
          <legend>Race</legend>
          <div className={s.seg}>
            {RACES.map((r, i) => (
              <label key={r}>
                <input type="radio" name="ka-race" checked={race === i} onChange={() => setRace(i)} />
                <span>{r}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Colourway</legend>
          <div className={s.seg}>
            {WAYS.map((c, i) => (
              <label key={c.id}>
                <input type="radio" name="ka-bibway" checked={way === i} onChange={() => setWay(i)} />
                <span>
                  <i style={{ background: `linear-gradient(${c.band} 34%, ${c.ground} 34%)` }} aria-hidden="true" />
                  {c.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className={s.note}>
          Reading distance is an estimate from printed letter height. Longer names print smaller, so
          they disappear first. Demo only, nothing is sent.
        </p>
      </form>
    </div>
  );
}
