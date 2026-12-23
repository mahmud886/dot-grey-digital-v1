"use client";

import { useRef, useState } from "react";
import { Onboarding } from "./Onboarding";
import { DEFAULTS, Options, type Settings } from "./Options";
import { Entrance, GardenRoom, Consulting, Desk } from "./rooms";
import { Stack } from "./Stack";
import s from "./page.module.css";

const GONE = [
  ["Create an account", "You can, after you’ve booked. You never have to."],
  ["Department code", "That was our filing system. We look it up now."],
  ["How did you hear of us?", "A marketing question, so it’s gone."],
  ["Region and referral source", "Your clinic already knows both."],
  ["Baseline survey", "Sent after the visit, if you say yes to it."],
];

const ROOMS = [
  { art: Entrance, name: "The garden entrance", need: "Step-free route", text: "Level from the pavement to the front desk. The door opens on its own." },
  { art: Desk, name: "The front desk", need: "Sign language interpreter", text: "One counter is set low. Your interpreter meets you here, not in the corridor." },
  { art: GardenRoom, name: "The garden room", need: "Somewhere quiet to wait", text: "No screens and no loudspeaker. Someone comes to find you." },
  { art: Consulting, name: "The consulting room", need: "A longer appointment", text: "Forty minutes, two chairs, and your notes already open." },
];

const FAQ = [
  ["Can someone fill this in for me?", "Yes. Everything reads the same out loud as it does on screen, so a helper can read it to you and tap your answers. The appointment stays in your name."],
  ["What if I stop halfway?", "Your answers are kept for a day on the same device. Open the link again and you’re back on the step you left."],
  ["Can I do it by phone?", "Yes. The person on the phone asks the same four things, in the same order, and nothing else."],
  ["Do I have to say why I’m coming?", "No. Choose “I’d rather say in person” and we’ll leave it there."],
];

export function Medicove() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  return (
    <div className={s.root} data-size={settings.size} data-contrast={settings.contrast} data-spacing={settings.spacing} data-still={settings.still}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <header className={s.header}>
        <a href="#main" className={s.logo} aria-label="Medicove, top of page">
          <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
            <path d="M4 34V21a11 11 0 0 1 16-9.8A11 11 0 0 1 36 21v13H25V22a5 5 0 0 0-10 0v12Z" fill="currentColor" />
          </svg>
          Medicove
        </a>
        <nav aria-label="Main" className={s.menu}>
          <a href="#book">Book a visit</a>
          <a href="#dropped">What we dropped</a>
          <a href="#day">On the day</a>
          <a href="#questions">Questions</a>
        </nav>
        <div
          className={s.reading}
          onKeyDown={(e) => {
            if (e.key === "Escape" && open) close();
          }}
        >
          <button ref={opener} type="button" className={s.readingBtn} aria-expanded={open} aria-controls="reading-panel" onClick={() => setOpen(!open)}>
            <span aria-hidden="true">Aa</span> Reading options
          </button>
          <div id="reading-panel" className={s.panel} hidden={!open} role="region" aria-label="Reading options">
            <Options value={settings} onChange={setSettings} />
            <button type="button" className={s.ghost} onClick={close}>
              Close
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className={s.hero} aria-labelledby="hero-h">
          <div className={s.heroText}>
            <h1 id="hero-h">Less paperwork between you and your clinician.</h1>
            <p>
              Medicove books your first visit in four short steps. You choose how it reads and sounds before it asks you for anything.
            </p>
            <a className={s.primary} href="#book">
              Try the four steps
            </a>
          </div>
          <Stack />
        </section>

        <section className={s.book} id="book" aria-labelledby="book-h">
          <div className={s.lead}>
            <h2 id="book-h">Go on, book one</h2>
            <p>This is the whole thing, filled in for a made-up patient. Go back, change your mind, get the date wrong. It keeps up.</p>
          </div>
          <Onboarding />
        </section>

        <section className={s.dropped} id="dropped" aria-labelledby="dropped-h">
          <div className={s.lead}>
            <h2 id="dropped-h">Five questions we stopped asking</h2>
            <p>They were there for our reports, not for your care. Two more pairs became one step each. That’s how eleven turned into four.</p>
          </div>
          <dl className={s.gone}>
            {GONE.map(([q, a]) => (
              <div key={q}>
                <dt>
                  <del>{q}</del>
                </dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.read} aria-labelledby="read-h">
          <div className={s.readText}>
            <h2 id="read-h">Set it up for your eyes, not ours</h2>
            <p>These switches change this whole page, right now. In the app they come first, before your name, because a form you can’t read is a form you can’t finish.</p>
            <p>Your choice follows you to every step, every letter and every reminder.</p>
          </div>
          <div className={s.readPanel}>
            <Options value={settings} onChange={setSettings} />
          </div>
        </section>

        <section className={s.kept} aria-labelledby="kept-h">
          <h2 id="kept-h">Nothing you type gets lost</h2>
          <div className={s.keptGrid}>
            <article data-c="a">
              <div className={s.mini} aria-hidden="true">
                <span className={s.miniField}>
                  <b>31</b>
                  <b>04</b>
                  <b>1951</b>
                </span>
                <span className={s.miniNote}>April has 30 days.</span>
                <span className={s.miniBtn}>Use 30 April</span>
              </div>
              <h3>You make a slip</h3>
              <p>We say what’s wrong in plain words and offer the likely fix. The rest of the page stays as you left it.</p>
            </article>
            <article data-c="b">
              <div className={s.mini} aria-hidden="true">
                <svg viewBox="0 0 120 120" width="112" height="112">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="7" opacity=".25" />
                  <path d="M60 10a50 50 0 1 1-43 25" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
                  <path d="M60 32v30l20 12" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={s.miniNote}>Take your time. Step 3 is saved.</span>
              </div>
              <h3>You step away</h3>
              <p>There’s no countdown. Put the kettle on, answer the door, come back tomorrow.</p>
            </article>
            <article data-c="c">
              <div className={s.mini} aria-hidden="true">
                <span className={s.miniSteps}>
                  <i />
                  <i />
                  <i data-on="" />
                  <i />
                </span>
                <span className={s.miniBtn}>Back</span>
                <span className={s.miniNote}>Your answers are still here.</span>
              </div>
              <h3>You go back</h3>
              <p>The Back button takes you back one step. It doesn’t clear the form, and it never has a surprise for you.</p>
            </article>
          </div>
        </section>

        <section className={s.day} id="day" aria-labelledby="day-h">
          <div className={s.lead}>
            <h2 id="day-h">You said it once. The clinic is ready.</h2>
            <p>What you tick in step one reaches the building before you do.</p>
          </div>
          <ol className={s.rooms}>
            {ROOMS.map(({ art: Art, ...r }) => (
              <li key={r.name}>
                <Art />
                <div>
                  <h3>{r.name}</h3>
                  <p>{r.text}</p>
                  <p className={s.asked}>
                    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {r.need}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.faq} id="questions" aria-labelledby="faq-h">
          <h2 id="faq-h">Before you start</h2>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p className={s.footBig}>Rather talk to a person? They ask the same four things.</p>
        <address>
          <a href="mailto:hello@medicove.example">hello@medicove.example</a>
          <span>Phones answered 8:00 to 18:00, Monday to Friday</span>
        </address>
        <p className={s.small}>A concept with fictional patients and clinics. In an emergency, call your local emergency number.</p>
      </footer>
    </div>
  );
}
