"use client";

import { useState } from "react";
import s from "./page.module.css";

const RACES = [
  { name: "5K", km: 5, step: 1 },
  { name: "10K", km: 10, step: 2 },
  { name: "Half", km: 21.0975, step: 5 },
  { name: "Marathon", km: 42.195, step: 10 },
];
const MILE = 1.609344;
const pad = (n: number) => String(n).padStart(2, "0");
const clock = (sec: number) => {
  const t = Math.round(sec);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  return h ? `${h}:${pad(m)}:${pad(t % 60)}` : `${m}:${pad(t % 60)}`;
};

export function Pace() {
  const [race, setRace] = useState(1);
  const [pace, setPace] = useState(300); // seconds per km
  const [mile, setMile] = useState(false);
  const r = RACES[race];
  const total = pace * r.km;
  const speed = 3600 / pace / (mile ? MILE : 1);
  const shown = clock(pace * (mile ? MILE : 1));
  const marks: number[] = [];
  for (let k = r.step; k < r.km - r.step * 0.25; k += r.step) marks.push(k);
  marks.push(r.km);
  const bird = (r.km / (40 * MILE)) * 3600;

  return (
    <div className={s.pace}>
      <div className={s.paceCtl}>
        <fieldset>
          <legend>Race</legend>
          <div className={s.seg}>
            {RACES.map((x, i) => (
              <label key={x.name}>
                <input type="radio" name="ka-pace-race" checked={race === i} onChange={() => setRace(i)} />
                <span>{x.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className={s.view}>
          <label htmlFor="ka-pace">
            Pace <output htmlFor="ka-pace">{shown}</output> per {mile ? "mile" : "km"}
          </label>
          <input
            id="ka-pace"
            type="range"
            min="165"
            max="480"
            step="5"
            value={pace}
            aria-valuetext={`${shown} per ${mile ? "mile" : "kilometre"}`}
            onChange={(e) => setPace(Number(e.target.value))}
          />
        </div>
        <fieldset>
          <legend>Units</legend>
          <div className={s.seg}>
            <label>
              <input type="radio" name="ka-unit" checked={!mile} onChange={() => setMile(false)} />
              <span>Kilometres</span>
            </label>
            <label>
              <input type="radio" name="ka-unit" checked={mile} onChange={() => setMile(true)} />
              <span>Miles</span>
            </label>
          </div>
        </fieldset>
      </div>
      <div className={s.paceOut} aria-live="polite">
        <p className={s.finish}>{clock(total)}</p>
        <p>
          {r.name} finish at {speed.toFixed(1)} {mile ? "mph" : "km/h"}. A kestrel at 40 mph would be
          home in {clock(bird)}.
        </p>
      </div>
      <ol className={s.course} aria-label="Split times">
        {marks.map((k, i) => (
          <li key={k} style={{ left: `${(k / r.km) * 100}%` }} data-end={i === marks.length - 1 || undefined}>
            <b>{clock(k * pace)}</b>
            <span>
              {i === marks.length - 1 ? "Finish" : mile ? `${(k / MILE).toFixed(1)} mi` : `${k} km`}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
