"use client";

import { useId } from "react";
import { clock, FEELS, MINUTES, routine, type Feel, type Plan } from "./routine";
import s from "./page.module.css";

export function FeelChips({ plan, onChange, legend }: { plan: Plan; onChange: (p: Plan) => void; legend: string }) {
  const id = useId();
  return (
    <fieldset className={s.chips}>
      <legend>{legend}</legend>
      <div>
        {(Object.keys(FEELS) as Feel[]).map((f) => (
          <label key={f}>
            <input type="radio" name={`${id}-feel`} checked={plan.feel === f} onChange={() => onChange({ ...plan, feel: f })} />
            {FEELS[f].name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Winddown({ plan, onChange, ahead, onAhead }: { plan: Plan; onChange: (p: Plan) => void; ahead: number; onAhead: (n: number) => void }) {
  const id = useId();
  const steps = routine(plan);
  const start = plan.sleep - plan.minutes;
  const now = start + ahead * plan.minutes;

  return (
    <div className={s.wind}>
      <div className={s.windForm}>
        <div className={s.sleep}>
          <label htmlFor={`${id}-sleep`}>Asleep by</label>
          <output htmlFor={`${id}-sleep`}>{clock(plan.sleep)}</output>
          <input
            id={`${id}-sleep`}
            type="range"
            min={1260}
            max={1500}
            step={15}
            value={plan.sleep}
            aria-valuetext={clock(plan.sleep)}
            onChange={(e) => onChange({ ...plan, sleep: Number(e.target.value) })}
          />
          <p aria-hidden="true">
            <span>21:00</span>
            <span>01:00</span>
          </p>
        </div>
        <FeelChips plan={plan} onChange={onChange} legend="Right now I feel" />
        <fieldset className={s.chips}>
          <legend>I can spare</legend>
          <div>
            {MINUTES.map((m) => (
              <label key={m}>
                <input type="radio" name={`${id}-min`} checked={plan.minutes === m} onChange={() => onChange({ ...plan, minutes: m })} />
                {m === 60 ? "An hour" : `${m} min`}
              </label>
            ))}
          </div>
        </fieldset>
        <p className={s.skyNote} role="status">
          Tonight’s sky is {FEELS[plan.feel].sky}.
        </p>
      </div>

      <div className={s.evening}>
        <h3>
          Start at {clock(start)}
        </h3>
        <ol>
          {steps.map((x) => {
            const state = now >= x.at + x.minutes ? "past" : now >= x.at && ahead > 0 ? "now" : "next";
            return (
              <li key={x.title} data-state={state} style={{ "--grow": x.minutes } as React.CSSProperties}>
                <time>{clock(x.at)}</time>
                <div>
                  <b>{x.title}</b>
                  <p>{x.note}</p>
                </div>
                <span>{x.minutes} min</span>
              </li>
            );
          })}
          <li data-state={ahead >= 1 ? "now" : "next"} data-end="">
            <time>{clock(plan.sleep)}</time>
            <div>
              <b>Lights out</b>
              <p>Nothing else to do.</p>
            </div>
          </li>
        </ol>
        <div className={s.ahead}>
          <label htmlFor={`${id}-ahead`}>
            Look ahead: the sky at <b>{clock(now)}</b>
          </label>
          <input id={`${id}-ahead`} type="range" min={0} max={plan.minutes} step={1} value={Math.round(ahead * plan.minutes)} aria-valuetext={clock(now)} onChange={(e) => onAhead(Number(e.target.value) / plan.minutes)} />
        </div>
      </div>
    </div>
  );
}
