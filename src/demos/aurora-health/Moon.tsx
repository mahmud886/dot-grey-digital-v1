"use client";

import { useEffect, useId, useRef, useState, type RefObject } from "react";
import s from "./page.module.css";

type Phase = { word: string; secs: number; from: number; to: number };
const PATTERNS: { name: string; detail: string; phases: Phase[] }[] = [
  { name: "Long out", detail: "4 in, 6 out", phases: [{ word: "Breathe in", secs: 4, from: 0, to: 1 }, { word: "Breathe out", secs: 6, from: 1, to: 0 }] },
  {
    name: "Even",
    detail: "4 in, 4 out",
    phases: [{ word: "Breathe in", secs: 4, from: 0, to: 1 }, { word: "Breathe out", secs: 4, from: 1, to: 0 }],
  },
  {
    name: "Square",
    detail: "4 in, wait, out, wait",
    phases: [
      { word: "Breathe in", secs: 4, from: 0, to: 1 },
      { word: "Wait", secs: 4, from: 1, to: 1 },
      { word: "Breathe out", secs: 4, from: 1, to: 0 },
      { word: "Wait", secs: 4, from: 0, to: 0 },
    ],
  },
];
const ROUNDS = 6;
const R = 150;

/** Lit part of a moon that is `k` full, 0..1. */
function lit(k: number) {
  const f = 0.09 + k * 0.91;
  const rx = Math.abs(1 - 2 * f) * R;
  return `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${rx.toFixed(1)} ${R} 0 0 ${f > 0.5 ? 1 : 0} 0 ${-R}Z`;
}

export function Moon({ breathRef }: { breathRef: RefObject<number> }) {
  const id = useId();
  const [pattern, setPattern] = useState(0);
  const [running, setRunning] = useState(false);
  const [view, setView] = useState({ word: "Ready when you are", count: 0, round: 0, done: false });
  const elapsed = useRef(0);
  const face = useRef<SVGPathElement>(null);

  const paint = (k: number) => {
    breathRef.current = k;
    face.current?.setAttribute("d", lit(k));
  };

  useEffect(() => {
    if (!running) return;
    const { phases } = PATTERNS[pattern];
    const cycle = phases.reduce((a, p) => a + p.secs, 0);
    let raf = 0;
    let last = performance.now();
    let shown = "";
    const tick = (now: number) => {
      elapsed.current += Math.min(0.25, (now - last) / 1000);
      last = now;
      const round = Math.floor(elapsed.current / cycle);
      if (round >= ROUNDS) {
        elapsed.current = 0;
        breathRef.current = 0;
        face.current?.setAttribute("d", lit(0));
        setView({ word: "That’s six", count: 0, round: ROUNDS, done: true });
        setRunning(false);
        return;
      }
      let at = elapsed.current % cycle;
      const phase = phases.find((p) => (at < p.secs ? true : ((at -= p.secs), false))) ?? phases[0];
      const e = 0.5 - Math.cos((at / phase.secs) * Math.PI) / 2;
      const k = phase.from + (phase.to - phase.from) * e;
      breathRef.current = k;
      face.current?.setAttribute("d", lit(k));
      const count = Math.ceil(phase.secs - at);
      const key = `${round}${phase.word}${count}`;
      if (key !== shown) {
        shown = key;
        setView({ word: phase.word, count, round: round + 1, done: false });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, pattern, breathRef]);

  const reset = () => {
    elapsed.current = 0;
    paint(0);
    setView({ word: "Ready when you are", count: 0, round: 0, done: false });
  };

  return (
    <div className={s.moon}>
      <div className={s.moonStage}>
        <svg viewBox="-230 -230 460 460" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id={`${id}-g`}>
              <stop offset=".55" stopColor="#dfe9ff" stopOpacity=".28" />
              <stop offset="1" stopColor="#dfe9ff" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${id}-c`}>
              <path ref={face} d={lit(0)} />
            </clipPath>
          </defs>
          <circle r="228" fill={`url(#${id}-g)`} />
          <circle r={R} fill="#16224a" />
          <g fill="#1d2b58">
            <circle cx="-50" cy="-52" r="34" />
            <circle cx="42" cy="22" r="46" />
            <circle cx="-62" cy="62" r="22" />
            <circle cx="56" cy="-78" r="17" />
          </g>
          <g clipPath={`url(#${id}-c)`}>
            <circle r={R} fill="#f1f3fb" />
            <g fill="#dce1f2">
              <circle cx="-50" cy="-52" r="34" />
              <circle cx="42" cy="22" r="46" />
              <circle cx="-62" cy="62" r="22" />
              <circle cx="56" cy="-78" r="17" />
              <circle cx="6" cy="102" r="12" />
              <circle cx="98" cy="-14" r="13" />
            </g>
          </g>
        </svg>
      </div>
      <div className={s.moonSide}>
        <p className={s.word} role="status">
          {view.word}
        </p>
        <p className={s.count} data-big={view.count > 0} aria-hidden="true">
          {view.count > 0 ? view.count : view.done ? "Stay as long as you like." : "The moon fills as you breathe in and thins as you breathe out."}
        </p>
        <ol className={s.rounds} aria-label={`Round ${view.round} of ${ROUNDS}`}>
          {Array.from({ length: ROUNDS }, (_, i) => (
            <li key={i} data-on={i < view.round} />
          ))}
        </ol>
        <div className={s.moonBtns}>
          <button type="button" className={s.solid} onClick={() => setRunning(!running)}>
            {running ? "Pause" : view.round > 0 && !view.done ? "Carry on" : "Start breathing"}
          </button>
          {view.round > 0 && !running && !view.done && (
            <button type="button" className={s.quiet} onClick={reset}>
              Start over
            </button>
          )}
        </div>
        <fieldset className={s.chips}>
          <legend>Rhythm</legend>
          <div>
            {PATTERNS.map((p, i) => (
              <label key={p.name}>
                <input
                  type="radio"
                  name={`${id}-p`}
                  checked={pattern === i}
                  onChange={() => {
                    setPattern(i);
                    reset();
                  }}
                />
                {p.name}
                <small>{p.detail}</small>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
