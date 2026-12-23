"use client";

import { useState } from "react";
import s from "./page.module.css";

const NOTES = [
  "One rope of dough, rested an hour under oil.",
  "Fold, pull, slap the bench. Two.",
  "Four thick ropes. Still a job for two hands.",
  "Belt noodles. This is where the lacquer beef stops.",
  "Chewy and square-edged, good for the wok.",
  "Flat enough to hold a sauce.",
  "Soup noodles. They cook in ninety seconds.",
  "Hakka chow mein, thin and springy.",
  "Fine as thread. We only do this to show off.",
];

export function Pull() {
  const [fold, setFold] = useState(5);
  const n = 2 ** fold;
  const width = Math.max(1.1, 74 / Math.pow(n, 0.78));
  const spread = Math.min(300, 26 + fold * 34);
  return (
    <section className={s.pull} id="pull" aria-labelledby="hd-pull">
      <div className={s.pullHead}>
        <h2 id="hd-pull" className={s.h2}>
          Eight folds from dough to dinner
        </h2>
        <p>No knife, no machine. Every fold doubles the strands. Drag to pull your own.</p>
      </div>
      <svg className={s.pullArt} viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {[[230, 60], [420, 330], [610, 40], [820, 352], [960, 90], [520, 200], [720, 180]].map(([x, y], i) => (
          <g key={x} fill="#fff" opacity=".6">
            <circle cx={x} cy={y} r={3 + (i % 3)} />
            <circle cx={x + 22} cy={y + 14} r="2" />
            <circle cx={x - 16} cy={y + 24} r="2.6" />
          </g>
        ))}
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: n }, (_, i) => {
            const u = n === 1 ? 0 : i / (n - 1) - 0.5;
            const y = 180 + u * Math.min(150, spread * 0.6);
            const sag = 190 + u * spread + 70 + ((i * 53) % 17) - 8;
            const d = `M92 ${y.toFixed(1)}C340 ${sag.toFixed(1)} 860 ${sag.toFixed(1)} 1108 ${y.toFixed(1)}`;
            return (
              <g key={i}>
                <path d={d} stroke="#a2430c" strokeWidth={(width * 1.35 + 0.8).toFixed(1)} />
                <path d={d} stroke={i % 3 ? "#ffe9b8" : "#fff6dc"} strokeWidth={width.toFixed(1)} />
              </g>
            );
          })}
        </g>
        {[0, 1].map((side) => (
          <g key={side} transform={side ? "translate(1200 0) scale(-1 1)" : undefined}>
            <path d="M-20 90h70c60 0 90 34 90 92s-34 98-92 98h-68z" fill="#ffe9b8" />
            <path d="M-20 238h72c40 0 70-18 84-48-2 58-36 90-88 90h-68z" fill="#e3ab5a" />
            <path d="M-20 60h64c26 0 34 22 20 40 28 2 34 30 12 42 24 6 26 34 2 42 18 10 14 36-12 40H-20z" fill="#b5673a" />
            <path d="M64 100c-14 4-30 4-46 2M76 142c-18 4-36 4-54 1M78 184c-18 4-36 3-54 0" stroke="#7a3a1a" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M-20 40h44v206h-44z" fill="#fff6e2" />
            <path d="M24 40v206" stroke="#17765b" strokeWidth="8" />
          </g>
        ))}
      </svg>
      <div className={s.pullCtl}>
        <p className={s.pullNum} aria-hidden="true">
          {n}
        </p>
        <div>
          <label htmlFor="hd-fold">
            {fold === 0 ? "Before the first fold" : `Fold ${fold} of 8`}
          </label>
          <input
            id="hd-fold"
            type="range"
            min="0"
            max="8"
            value={fold}
            onChange={(e) => setFold(Number(e.target.value))}
            aria-valuetext={`Fold ${fold}, ${n} ${n === 1 ? "strand" : "strands"}. ${NOTES[fold]}`}
          />
          <p>{NOTES[fold]}</p>
        </div>
      </div>
    </section>
  );
}
