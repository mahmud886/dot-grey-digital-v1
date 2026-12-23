"use client";

import { useState } from "react";
import s from "./page.module.css";

const start = [16.2, 15.8, 15.1, 14.9, 14.6, 14.6, 14.4];

/** One of the two jobs at the door: log a reading without opening the project first. */
export function Reading() {
  const [value, setValue] = useState(14.5);
  const [list, setList] = useState(start);
  const full = list.length >= 12;
  const x = (i: number) => 44 + i * 36;
  const y = (v: number) => 20 + ((18 - v) / 6) * 150;
  return (
    <form
      className={s.reading}
      onSubmit={(e) => {
        e.preventDefault();
        setList(full ? start : [...list, value]);
      }}
    >
      <svg viewBox="0 0 470 205" role="img" aria-label={`${list.length} readings. The last is ${list[list.length - 1].toFixed(1)} degrees.`}>
        {[18, 16, 14, 12].map((v) => (
          <g key={v}>
            <path d={`M36 ${y(v)}H460`} stroke="#a9c1bc" />
            <text x="28" y={y(v) + 5} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <polyline points={list.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="#17212b" strokeWidth="2" />
        {list.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={i >= start.length ? 7 : 4.5} fill={i >= start.length ? "#e2ff3b" : "#17212b"} stroke="#17212b" strokeWidth="2" />
        ))}
        {!full && <circle cx={x(list.length)} cy={y(value)} r="7" fill="none" stroke="#17212b" strokeWidth="2" strokeDasharray="3 3" />}
      </svg>
      <label htmlFor="pl-temp">
        Temperature at the kerb <output htmlFor="pl-temp">{value.toFixed(1)} °C</output>
      </label>
      <input id="pl-temp" type="range" className={s.temp} min={12} max={18} step={0.1} value={value} onChange={(e) => setValue(+e.target.value)} />
      <button type="submit">{full ? "Clear and start again" : "Log this reading"}</button>
      <p>Demo only, nothing is sent.</p>
    </form>
  );
}
