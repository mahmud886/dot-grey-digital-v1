"use client";

import { useId, useRef, useState } from "react";
import s from "./page.module.css";

const STEPS = ["Language and needs", "About you", "Your visit", "A time that suits"];
const LANGS = [
  { id: "en", name: "English", hello: "Hello", dir: "ltr" },
  { id: "es", name: "Español", hello: "Hola", dir: "ltr" },
  { id: "fr", name: "Français", hello: "Bonjour", dir: "ltr" },
  { id: "pl", name: "Polski", hello: "Dzień dobry", dir: "ltr" },
] as const;
const NEEDS = [
  { id: "large", name: "Letters in large print", done: "Letters will arrive in 18 point type" },
  { id: "step", name: "Step-free route", done: "Use the garden entrance: no steps" },
  { id: "sign", name: "Sign language interpreter", done: "An interpreter is booked with you" },
  { id: "quiet", name: "Somewhere quiet to wait", done: "The garden room is held for you" },
  { id: "long", name: "A longer appointment", done: "40 minutes instead of 20" },
];
const PEOPLE = [
  { name: "Ines Marlow", d: "14", m: "3", y: "1951" },
  { name: "Tomasz Wilk", d: "2", m: "11", y: "1968" },
  { name: "Priya Lindqvist", d: "27", m: "8", y: "1990" },
];
const REASONS = ["A routine check-up", "Travel advice", "Going over my last visit", "I’d rather say in person"];
const WAYS = ["At the clinic", "By video", "By phone"];
const DAYS = [
  { id: "Tue 12 May", short: "Tue", n: "12" },
  { id: "Wed 13 May", short: "Wed", n: "13" },
  { id: "Thu 14 May", short: "Thu", n: "14" },
  { id: "Fri 15 May", short: "Fri", n: "15" },
];
const TIMES = ["09:20", "10:00", "10:40", "11:20", "14:00", "14:40", "15:20", "16:00"];
const TAKEN = "10:40";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

type Form = {
  lang: string;
  needs: string[];
  person: number;
  d: string;
  m: string;
  y: string;
  reason: string;
  way: string;
  day: string;
  time: string;
};
const START: Form = {
  lang: "en",
  needs: ["step", "quiet"],
  person: 0,
  d: "14",
  m: "3",
  y: "1951",
  reason: REASONS[0],
  way: WAYS[0],
  day: DAYS[1].id,
  time: "",
};

type Problem = { text: string; fixes: { label: string; apply: Partial<Form> }[] };

function checkDate(f: Form): Problem | null {
  const d = Number(f.d);
  const m = Number(f.m);
  const y = Number(f.y);
  if (!Number.isInteger(m) || m < 1 || m > 12)
    return {
      text: `Month needs to be a number from 1 to 12. You typed “${f.m || "nothing"}”.`,
      fixes: d >= 1 && d <= 12 && m > 12 && m <= 31 ? [{ label: "Swap day and month", apply: { d: f.m, m: f.d } }] : [],
    };
  if (!/^\d{4}$/.test(f.y) || y < 1900 || y > 2024)
    return { text: "Year needs four digits, for example 1951.", fixes: [] };
  const max = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (!Number.isInteger(d) || d < 1 || d > max)
    return {
      text: `${MONTHS[m - 1]} ${y} has ${max} days, and the day says “${f.d || "nothing"}”.`,
      fixes: d > max ? [{ label: `Use ${max} ${MONTHS[m - 1]}`, apply: { d: String(max) } }] : [],
    };
  return null;
}

/** Roughly what a screen reader would say about a focused control. */
function describe(el: HTMLElement): string | null {
  const group = el.closest("fieldset")?.querySelector("legend")?.textContent;
  if (el instanceof HTMLInputElement) {
    const label = (el.labels?.[0]?.querySelector("[data-say]") ?? el.labels?.[0])?.textContent?.trim();
    if (el.type === "radio") {
      const set = [...(el.form?.querySelectorAll<HTMLInputElement>(`input[name="${CSS.escape(el.name)}"]`) ?? [])];
      return `${group}, group. ${label}, radio button, ${el.checked ? "selected" : "not selected"}, ${set.indexOf(el) + 1} of ${set.length}`;
    }
    if (el.type === "checkbox") return `${group}, group. ${label}, tick box, ${el.checked ? "ticked" : "not ticked"}`;
    return `${group}, group. ${label}, edit, ${el.value || "blank"}${el.getAttribute("aria-invalid") === "true" ? ", invalid entry" : ""}`;
  }
  if (el instanceof HTMLButtonElement) return `${el.textContent?.trim()}, button`;
  if (/^H\d$/.test(el.tagName)) return `${el.textContent?.trim().replace(/\.$/, "")}, heading`;
  return null;
}

export function Onboarding() {
  const id = useId();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(START);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [spoken, setSpoken] = useState("Move through the form with Tab and the arrow keys to hear each control described here.");
  const heading = useRef<HTMLHeadingElement>(null);
  const alert = useRef<HTMLDivElement>(null);

  const set = (patch: Partial<Form>) => {
    setF((v) => ({ ...v, ...patch }));
    setProblem(null);
  };
  const go = (n: number) => {
    setStep(n);
    setProblem(null);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.closest("form")?.scrollIntoView({ block: "nearest" });
    });
  };
  const fail = (p: Problem) => {
    setProblem(p);
    setSpoken(`Alert. ${p.text}`);
    requestAnimationFrame(() => alert.current?.focus());
  };
  const next = () => {
    if (step === 1) {
      const p = checkDate(f);
      if (p) return fail(p);
    }
    if (step === 3) {
      if (!f.time)
        return fail({ text: "Pick a time to finish. Everything else is filled in.", fixes: [{ label: `Use ${f.day}, 11:20`, apply: { time: "11:20" } }] });
      if (f.time === TAKEN)
        return fail({
          text: `Someone booked ${TAKEN} a moment ago. Your answers are all still here. These are the closest times:`,
          fixes: ["10:00", "11:20"].map((t) => ({ label: t, apply: { time: t } })),
        });
    }
    go(step + 1);
  };

  const person = PEOPLE[f.person];
  const first = person.name.split(" ")[0];
  const lang = LANGS.find((l) => l.id === f.lang) ?? LANGS[0];
  const minutes = f.needs.includes("long") ? 40 : 20;
  const needs = NEEDS.filter((n) => f.needs.includes(n.id));
  const done = step === 4;

  const say = (e: React.SyntheticEvent) => {
    const t = e.target;
    if (t instanceof HTMLElement) {
      const text = describe(t);
      if (text) setSpoken(text);
    }
  };

  return (
    <div className={s.flow}>
      <ol className={s.progress} aria-label="Progress">
        {STEPS.map((name, i) => (
          <li key={name} aria-current={i === step ? "step" : undefined} data-state={i < step ? "done" : i === step ? "now" : "next"}>
            <button type="button" disabled={i >= step || done} onClick={() => go(i)}>
              <b aria-hidden="true">
                {i < step ? (
                  <svg viewBox="0 0 20 20" width="20" height="20">
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </b>
              <span>
                {name}
                <small>{i < step ? (done ? "Done" : "Done. Change it") : i === step ? "You are here" : "Up next"}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <form
        className={s.card}
        aria-labelledby={`${id}-h`}
        onSubmit={(e) => {
          e.preventDefault();
          if (!done) next();
        }}
        onFocus={say}
        onChange={say}
        noValidate
      >
        <p className={s.hello}>
          <span lang={lang.id}>{lang.hello}</span>, {first}.{" "}
          <span>{done ? "All four steps are finished." : `Step ${step + 1} of 4.`}</span>
        </p>
        <h3 id={`${id}-h`} ref={heading} tabIndex={-1} className={s.h3}>
          {["How can we make this easy for you?", "Is this you?", "What would you like to talk about?", "When suits you?", "You’re booked in."][step]}
        </h3>

        {problem && (
          <div className={s.problem} role="alert" tabIndex={-1} ref={alert} id={`${id}-err`}>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12 6.5v7M12 17v.2" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            <div>
              <p>{problem.text}</p>
              {problem.fixes.map((x) => (
                <button
                  type="button"
                  key={x.label}
                  onClick={() => {
                    set(x.apply);
                    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
                  }}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 0 && (
          <>
            <fieldset className={s.field}>
              <legend>Which language should we use?</legend>
              <div className={s.pills}>
                {LANGS.map((l) => (
                  <label key={l.id} className={s.pick}>
                    <input type="radio" name={`${id}-lang`} checked={f.lang === l.id} onChange={() => set({ lang: l.id })} />
                    <span lang={l.id}>{l.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.field}>
              <legend>What would help on the day?</legend>
              <div className={s.ticks}>
                {NEEDS.map((n) => (
                  <label key={n.id} className={s.pick} data-kind="tick">
                    <input
                      type="checkbox"
                      checked={f.needs.includes(n.id)}
                      onChange={() => set({ needs: f.needs.includes(n.id) ? f.needs.filter((x) => x !== n.id) : [...f.needs, n.id] })}
                    />
                    <span>{n.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {step === 1 && (
          <>
            <fieldset className={s.field}>
              <legend>Sample patient</legend>
              <div className={s.pills}>
                {PEOPLE.map((p, i) => (
                  <label key={p.name} className={s.pick}>
                    <input type="radio" name={`${id}-who`} checked={f.person === i} onChange={() => set({ person: i, d: p.d, m: p.m, y: p.y })} />
                    <span>{p.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.field}>
              <legend>Date of birth</legend>
              <div className={s.dob}>
                {(
                  [
                    ["d", "Day", 2],
                    ["m", "Month", 2],
                    ["y", "Year", 4],
                  ] as const
                ).map(([k, label, len]) => (
                  <label key={k} data-k={k}>
                    <span data-say="">{label}</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={len}
                      value={f[k]}
                      aria-invalid={problem ? true : undefined}
                      aria-describedby={problem ? `${id}-err` : undefined}
                      onChange={(e) => set({ [k]: e.target.value })}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
            <p className={s.hint}>
              This person is made up, so please don’t type your own details. Want to see how a slip is handled?{" "}
              <button type="button" className={s.textBtn} onClick={() => set({ d: "31", m: "4" })}>
                Put a mistake in the date
              </button>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <fieldset className={s.field}>
              <legend>Reason for the visit</legend>
              <div className={s.ticks}>
                {REASONS.map((r) => (
                  <label key={r} className={s.pick} data-kind="radio">
                    <input type="radio" name={`${id}-why`} checked={f.reason === r} onChange={() => set({ reason: r })} />
                    <span>{r}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.field}>
              <legend>How would you like to meet?</legend>
              <div className={s.pills}>
                {WAYS.map((w) => (
                  <label key={w} className={s.pick}>
                    <input type="radio" name={`${id}-way`} checked={f.way === w} onChange={() => set({ way: w })} />
                    <span>{w}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {step === 3 && (
          <>
            <fieldset className={s.field}>
              <legend>Day</legend>
              <div className={s.days}>
                {DAYS.map((d) => (
                  <label key={d.id} className={s.pick}>
                    <input type="radio" name={`${id}-day`} checked={f.day === d.id} onChange={() => set({ day: d.id })} />
                    <span data-say="">
                      {d.short} <b>{d.n}</b>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={s.field}>
              <legend>Time, {minutes} minutes with a clinician</legend>
              <div className={s.times}>
                {TIMES.map((t) => (
                  <label key={t} className={s.pick}>
                    <input type="radio" name={`${id}-time`} checked={f.time === t} onChange={() => set({ time: t })} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p className={s.hint}>Try 10:40 to see what happens when a time has just gone.</p>
          </>
        )}

        {done && (
          <div className={s.ticket}>
            <p className={s.when}>
              <strong>{f.time}</strong>
              {f.day}, {minutes} minutes
            </p>
            <dl>
              <div>
                <dt>Who</dt>
                <dd>{person.name}</dd>
              </div>
              <div>
                <dt>About</dt>
                <dd>{f.reason}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>{f.way}</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>{lang.name}</dd>
              </div>
            </dl>
            <div className={s.sorted}>
              <h4>Already sorted for you</h4>
              {needs.length ? (
                <ul>
                  {needs.map((n) => (
                    <li key={n.id}>{n.done}</li>
                  ))}
                </ul>
              ) : (
                <p>You didn’t ask for anything extra. Tell us any time before you arrive.</p>
              )}
            </div>
          </div>
        )}

        <div className={s.nav}>
          {step > 0 && !done && (
            <button type="button" className={s.ghost} onClick={() => go(step - 1)}>
              Back
            </button>
          )}
          {done ? (
            <button
              type="button"
              className={s.primary}
              onClick={() => {
                setF(START);
                go(0);
              }}
            >
              Start again
            </button>
          ) : (
            <button type="submit" className={s.primary}>
              {step === 3 ? "Book this visit" : "Continue"}
            </button>
          )}
          <small>Demo only, nothing is sent.</small>
        </div>
      </form>

      <div role="group" className={s.spoken} aria-label="Screen reader preview">
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d="M8 19v10h8l11 9V10L16 19Z" fill="currentColor" />
          <path d="M33 17c4 4 4 10 0 14M38 11c8 7 8 19 0 26" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
        <h4>What a screen reader hears</h4>
        <p>{spoken}</p>
        <small>An approximation. Wording varies between NVDA and VoiceOver.</small>
      </div>
    </div>
  );
}
