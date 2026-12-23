"use client";

import { useRef, useState } from "react";
import { Bottle } from "./Bottle";
import { seasons } from "./data";
import type { Season } from "./plants";
import s from "./page.module.css";

const QUESTIONS = [
  {
    ask: "How does your skin feel by mid-afternoon?",
    options: ["Tight", "Shiny", "Easily bothered", "Mostly fine"],
  },
  {
    ask: "What is it like outside this week?",
    options: ["Mild and damp", "Hot", "Windy, cooling down", "Cold and dark"],
  },
  { ask: "How long do you want this to take?", options: ["A minute", "Five minutes", "As long as a bath"] },
] as const;

const WEATHER: Season[] = ["spring", "summer", "autumn", "winter"];
const WHY = [
  "Your skin is asking for oil as well as water, so the richest texture goes on last.",
  "Shine often means thirst. Keep the layers thin and let each one settle.",
  "Fewer things, more slowly. Try one new bottle a week and patch test first.",
  "Nothing to fix. This is upkeep, matched to the weather.",
];
export function Finder({ onSeason }: { onSeason: (s: Season) => void }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  const done = step === QUESTIONS.length;

  const go = (to: number) => {
    setStep(to);
    requestAnimationFrame(() => head.current?.focus({ preventScroll: true }));
  };
  const answer = (i: number) => {
    const next = [...answers.slice(0, step), i];
    setAnswers(next);
    if (step === QUESTIONS.length - 1) onSeason(WEATHER[next[1]]);
    go(step + 1);
  };

  const season = WEATHER[answers[1] ?? 0];
  const { products, routine } = seasons[season];
  const picks = (
    answers[2] === 0
      ? [answers[0] === 1 ? routine.light : routine.one]
      : answers[2] === 1
        ? routine.two
        : routine.all
  ).map((i) => products[i]);

  return (
    <section className={s.finder} id="finder" aria-labelledby="vb-finder">
      <div className={s.finderIntro}>
        <h2 id="vb-finder" className={s.h2}>
          Three questions, then a shelf
        </h2>
        <p>
          Answer for this week, not for ever. When the weather turns, so should the answer. Nothing
          you choose is stored or sent.
        </p>
      </div>
      <div className={s.card} data-season={done ? season : undefined}>
        {done ? (
          <div className={s.result}>
            <h3 ref={head} tabIndex={-1}>
              Your {seasons[season].name.toLowerCase()} {picks.length === 1 ? "bottle" : "shelf"}
            </h3>
            <p>{WHY[answers[0]]}</p>
            <ol className={s.picks} data-n={picks.length}>
              {picks.map((p) => (
                <li key={p.name}>
                  <Bottle vessel={p.vessel} season={season} name={p.name} />
                  <div>
                    <h4>{p.name}</h4>
                    <p>{p.use}</p>
                    <p>
                      {p.kind}, £{p.price}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <button type="button" className={s.quiet} onClick={() => go(0)}>
              Ask me again
            </button>
          </div>
        ) : (
          <div className={s.question}>
            <p className={s.count}>Question {step + 1} of 3</p>
            <h3 ref={head} tabIndex={-1}>
              {QUESTIONS[step].ask}
            </h3>
            <ul>
              {QUESTIONS[step].options.map((o, i) => (
                <li key={o}>
                  <button type="button" onClick={() => answer(i)} data-was={answers[step] === i || undefined}>
                    {o}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className={s.quiet} disabled={step === 0} onClick={() => go(step - 1)}>
              Back
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
