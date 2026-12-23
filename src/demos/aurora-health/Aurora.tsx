"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Letter } from "./Letter";
import { Moon } from "./Moon";
import { START, type Plan } from "./routine";
import { Sky } from "./Sky";
import { FeelChips, Winddown } from "./Winddown";
import s from "./page.module.css";

const PAST = [
  ["47", "The case for an early dinner", "We ate at six for a week. The evenings got longer, the washing-up got done, and nobody missed the nine o’clock pasta. Here’s what we cooked, and the one night we gave up."],
  ["46", "What to do with a Sunday night", "Sunday has a reputation. This letter is about taking the edge off it with one small plan for Monday morning, written down before supper and then left alone."],
  ["45", "Curtains, open or closed", "Half of you sleep with them open. You wrote in to say why: street lamps, foxes, a neighbour who bakes at four. We printed as many as would fit."],
  ["44", "Boring stories, told well", "A list of books in which very little happens, slowly. All of them tested by falling asleep on them."],
];

function Mark() {
  return (
    <svg viewBox="0 0 48 34" width="46" height="33" aria-hidden="true">
      <defs>
        <linearGradient id="au-mark" x1="0" x2="1">
          <stop stopColor="#7df0b8" />
          <stop offset=".55" stopColor="#8fb0f2" />
          <stop offset="1" stopColor="#b48df8" />
        </linearGradient>
      </defs>
      <path d="M3 30C8 12 15 4 22 9s-1 17 6 18S41 14 45 4" fill="none" stroke="url(#au-mark)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Aurora() {
  const [plan, setPlan] = useState<Plan>(START);
  const [ahead, setAhead] = useState(0);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [joined, setJoined] = useState(false);
  const still = useReducedMotion();
  const breathRef = useRef(0);
  const running = paused === null ? !still : !paused;

  const change = (p: Plan) => {
    setPlan(p);
    setAhead(0);
  };

  return (
    <div className={s.root}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <header className={s.header}>
        <a href="#main" className={s.logo} aria-label="Aurora, top of page">
          <Mark /> aurora
        </a>
        <nav aria-label="Main">
          <a href="#tonight">Tonight</a>
          <a href="#breathe">Breathe</a>
          <a href="#letter">The letter</a>
        </nav>
        <button type="button" className={s.pause} onClick={() => setPaused(running)}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            {running ? <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" fill="currentColor" /> : <path d="M5 2.5l12 7.5-12 7.5Z" fill="currentColor" />}
          </svg>
          {running ? "Pause the sky" : "Play the sky"}
        </button>
      </header>

      <main id="main">
        <div className={s.night}>
          <Sky plan={plan} ahead={ahead} running={running} breathRef={breathRef} />
          <div className={s.over}>
            <section className={s.hero} aria-labelledby="hero-h">
              <h1 id="hero-h">Let the day go quiet</h1>
              <div className={s.heroLow}>
                <p>Aurora is a Sunday letter about gentler evenings. Tell the sky how you feel and it will slow down with you.</p>
                <FeelChips plan={plan} onChange={change} legend="Tonight I feel" />
              </div>
            </section>

            <section className={s.tonight} id="tonight" aria-labelledby="tonight-h">
              <h2 id="tonight-h">Plan the last part of today</h2>
              <Winddown plan={plan} onChange={change} ahead={ahead} onAhead={setAhead} />
            </section>

            <section className={s.breathe} id="breathe" aria-labelledby="breathe-h">
              <h2 id="breathe-h">Six breaths with the moon</h2>
              <Moon breathRef={breathRef} />
              <p className={s.fine}>If it feels uncomfortable, stop and breathe as you normally do. This is a pause, not a treatment.</p>
            </section>
          </div>
        </div>

        <section className={s.write} id="letter" aria-labelledby="letter-h">
          <div className={s.writeHead}>
            <h2 id="letter-h">Then, on Sundays, a letter</h2>
            <p>Twelve pieces, put together differently for six kinds of evening. Build one here. Your wind-down is already in it.</p>
          </div>
          <Letter plan={plan} />
        </section>

        <section className={s.past} aria-labelledby="past-h">
          <h2 id="past-h">Letters you missed</h2>
          <div>
            {PAST.map(([n, title, text]) => (
              <details key={n}>
                <summary>
                  <span>{n}</span>
                  {title}
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={s.not} aria-labelledby="not-h">
          <h2 id="not-h">What we leave out</h2>
          <ul>
            <li>
              <b>Streaks.</b> Missing a night isn’t failing at anything.
            </li>
            <li>
              <b>Scores.</b> You know how you slept.
            </li>
            <li>
              <b>Advice we can’t give.</b> We write about evenings, not health conditions. For those, talk to someone qualified.
            </li>
            <li>
              <b>A second email.</b> It’s one letter, once a week.
            </li>
          </ul>
        </section>

        <section className={s.join} aria-labelledby="join-h">
          <div className={s.joinSky} aria-hidden="true" />
          <h2 id="join-h">See you Sunday</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
          >
            <label htmlFor="au-mail">Where should it go? This is a sample address.</label>
            <div>
              <input id="au-mail" type="text" value="you@evening.example" readOnly autoComplete="off" />
              <button type="submit" className={s.solid}>
                {joined ? "You’re on the list" : "Send me the letter"}
              </button>
            </div>
            <p role="status">{joined ? "That’s how it would look. Demo only, nothing was sent or saved." : "Demo only, nothing is sent."}</p>
          </form>
        </section>
      </main>

      <footer className={s.footer}>
        <span className={s.logo}>
          <Mark /> aurora
        </span>
        <a href="mailto:hello@aurora.example">hello@aurora.example</a>
        <p>A fictional wellbeing brand made for a design concept. Nothing here is medical advice.</p>
      </footer>
    </div>
  );
}
