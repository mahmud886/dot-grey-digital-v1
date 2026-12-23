import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Dashboard } from "@/demos/fintech-pro/Dashboard";
import { WidgetSort } from "@/demos/fintech-pro/WidgetSort";
import s from "@/demos/fintech-pro/page.module.css";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--fp-display", display: "swap" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--fp-text", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Fintech Pro — concept by DotGrey Digital" },
  description:
    "A personal-finance dashboard that answers “where did my money go?” in one glance. Try the working sample account.",
};

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path d="M2 5h7c8 0 8 7 15 7h6v5h-6c-8 0-8-7-15-7H2Z" fill="#ff7db0" />
      <path d="M2 14h7c8 0 8 8 15 8h6v5h-6C16 27 16 19 9 19H2Z" fill="#e9e0cf" />
    </svg>
  );
}

const can = ["Read balances and payments", "Sort payments into categories", "Warn you before the balance runs low"];
const cannot = ["Move money or make payments", "See your bank password", "Share your account with advertisers"];

const faqs = [
  {
    q: "Is a category wrong?",
    a: "Open the payment, choose the right category, and every past and future payment from that merchant follows.",
  },
  {
    q: "What happens with two accounts?",
    a: "They are added together. A transfer between your own accounts is not counted as spending.",
  },
  {
    q: "How far ahead does it look?",
    a: "Thirty days. Bills that repeat are placed on their usual date, and everyday spending is estimated from your own month.",
  },
  {
    q: "Can I take my data out?",
    a: "Yes. Any search in Explore can be saved as a spreadsheet file.",
  },
];

export default function Page() {
  return (
    <div className={`${s.root} ${display.variable} ${text.variable}`}>
      <DemoBar slug="fintech-pro" />
      <header className={s.header}>
        <a href="#top" className={s.brand}>
          <Mark />
          Fintech Pro
        </a>
        <nav aria-label="Main">
          <a href="#questions">Why three questions</a>
          <a href="#access">Access</a>
          <a href="#price">Price</a>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero}>
          <h1>Where did my money go?</h1>
          <div className={s.heroSide}>
            <p>
              Fintech Pro answers in one glance. It reads your accounts, says what happened in a sentence, and draws the
              month underneath.
            </p>
            <a className={s.cta} href="#dashboard">
              Open the sample account
            </a>
          </div>
        </section>

        <section id="dashboard" className={s.dashSection} aria-label="Sample account">
          <Dashboard />
          <p className={s.sample}>A sample account with invented people, shops and payments.</p>
        </section>

        <section id="questions" className={s.sand}>
          <div className={s.wide}>
            <div className={s.sortHead}>
              <h2>Forty widgets went in. Three questions came out.</h2>
              <p>
                The old dashboard showed everything at once, so people wrote in to ask where one number lived. Now each number
                belongs to a question, and whatever answers none of them is a search away. Nothing was deleted.
              </p>
            </div>
            <WidgetSort />
          </div>
        </section>

        <section className={s.read}>
          <div className={s.wide}>
            <h2>Learn one chart and you can read them all.</h2>
            <div className={s.readGrid}>
              <svg viewBox="0 0 720 380" className={s.readArt} role="img" aria-label="A spending line in pink crosses above a dashed line that shows the usual month.">
                {[60, 140, 220, 300].map((y) => (
                  <line key={y} x1="0" x2="720" y1={y} y2={y} stroke="#24594c" />
                ))}
                <path d="M0 300C90 288 150 262 230 240S380 196 450 168 640 116 720 96" fill="none" stroke="#c9cdb9" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
                <path d="M0 300C70 296 120 280 190 262S300 246 350 196 430 92 500 78" fill="none" stroke="#ff7db0" strokeWidth="6" strokeLinecap="round" />
                <circle cx="500" cy="78" r="12" fill="#ff7db0" stroke="#08352c" strokeWidth="5" />
                <path d="M500 96V340" stroke="#e9e0cf" strokeWidth="1.5" />
                <text x="500" y="366" textAnchor="middle">Today</text>
                <text x="480" y="60" textAnchor="end">This month</text>
                <text x="708" y="78" textAnchor="end">Your usual</text>
              </svg>
              <dl className={s.vocab}>
                <div>
                  <dt>Pink means look here</dt>
                  <dd>One thing per chart is lit: the change, the low point, or whatever you are pointing at.</dd>
                </div>
                <div>
                  <dt>The dashes are you</dt>
                  <dd>Your own last three months, never an average of strangers.</dd>
                </div>
                <div>
                  <dt>The sentence comes first</dt>
                  <dd>Every chart sits under a line of plain English. If the sentence is enough, stop there.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className={s.states}>
          <div className={s.wide}>
            <h2>It still makes sense when there is nothing to show.</h2>
            <div className={s.stateGrid}>
              <article className={s.stateFirst}>
                <svg viewBox="0 0 420 190" aria-hidden="true">
                  <path d="M0 40C140 40 180 92 420 92V124C180 124 140 88 0 88Z" className={s.ghost} />
                  <path d="M0 104C140 104 180 136 420 136V152C180 152 140 134 0 134Z" className={s.ghost} />
                  <path d="M0 150C140 150 180 164 420 164V172C180 172 140 166 0 166Z" className={s.ghost} />
                </svg>
                <h3>Day one</h3>
                <p>Your first payments are on their way from the bank. This usually takes about two minutes. The bands fill in as they land.</p>
              </article>
              <article className={s.stateQuiet}>
                <h3>A quiet week</h3>
                <p>No bills due before Friday. You have $312 for everyday things.</p>
                <div className={s.week} aria-hidden="true">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <span key={i} data-due={i === 4}>
                      {d}
                    </span>
                  ))}
                </div>
              </article>
              <article className={s.stateError}>
                <h3>The bank did not answer</h3>
                <p>Showing payments up to 9:40 this morning. We try again every 15 minutes, and you can still search everything before then.</p>
                <div className={s.stale} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i data-gap />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="access" className={s.access}>
          <div className={s.wide}>
            <h2>It can look. It cannot touch.</h2>
            <div className={s.accessCols}>
              <div>
                <h3>Fintech Pro can</h3>
                <ul>
                  {can.map((c) => (
                    <li key={c}>
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                        <path d="m4 12.5 5.5 5.5L20 6.5" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Fintech Pro cannot</h3>
                <ul>
                  {cannot.map((c) => (
                    <li key={c}>
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                        <path d="M5 12h14" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="price" className={s.price}>
          <div className={`${s.wide} ${s.priceGrid}`}>
            <div>
              <h2>
                $6 a month. One account is free.
              </h2>
              <p>
                The free plan answers all three questions for one bank account. The paid plan adds up as many accounts as you
                have. Cancel in settings, in two clicks.
              </p>
              <a className={s.ctaDark} href="#dashboard">
                Try the sample account
              </a>
            </div>
            <div className={s.faqs}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <a href="#top" className={s.brand}>
          <Mark />
          Fintech Pro
        </a>
        <p>help@fintechpro.example</p>
        <p>A design concept. It does not connect to any bank.</p>
      </footer>
    </div>
  );
}
