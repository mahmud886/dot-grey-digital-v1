import type { Metadata } from "next";
import { Piazzolla, Sometype_Mono } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Reading } from "@/demos/parallel-labs/Reading";
import { Timelines } from "@/demos/parallel-labs/Timelines";
import { Workspace } from "@/demos/parallel-labs/Workspace";
import s from "@/demos/parallel-labs/page.module.css";

const serif = Piazzolla({ subsets: ["latin"], variable: "--pl-serif", display: "swap" });
const mono = Sometype_Mono({ subsets: ["latin"], variable: "--pl-mono", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Parallel Labs — concept by DotGrey Digital" },
  description:
    "A research workspace that remembers where you were and shows what changed since. Leave the sample project for two days and come back.",
};

function Mark() {
  return (
    <svg viewBox="0 0 34 30" width="34" height="30" aria-hidden="true">
      <path d="M11 1h8L9 29H1Z" fill="#17212b" />
      <path d="M25 1h8L23 29h-8Z" fill="#e2ff3b" stroke="#17212b" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const commands = [
  ["Search every note and source", "/"],
  ["Link two notes", "[["],
  ["Compare any two dates", "D"],
  ["Split the screen", "\\"],
  ["Run a saved query", "Q"],
  ["Cite a source", "@"],
  ["Export with references", "E"],
  ["Jump to your last place", "."],
];

export default function Page() {
  return (
    <div className={`${s.root} ${serif.variable} ${mono.variable}`}>
      <DemoBar slug="parallel-labs" />
      <div className={s.hero}>
        <header className={s.header}>
          <a href="#top" className={s.brand}>
            <Mark />
            Parallel Labs
          </a>
          <nav aria-label="Main">
            <a href="#workspace">Workspace</a>
            <a href="#changes">What counts as a change</a>
            <a href="#door">Two jobs</a>
          </nav>
        </header>
        <div id="top" className={s.heroBody}>
          <div className={s.heroText}>
            <h1>You left on Tuesday. The project didn’t.</h1>
            <div>
              <p>
                Parallel Labs is a research workspace that remembers where you were and shows what changed since. Drag through two
                weeks of one project to see the gap open and close.
              </p>
              <a href="#workspace" className={s.cta}>
                Try leaving a project
              </a>
            </div>
          </div>
          <Timelines />
        </div>
      </div>

      <main>
      <section id="workspace" className={s.work}>
        <div className={s.wide}>
          <div className={s.pair}>
            <h2>Leave. Come back. Carry on mid-sentence.</h2>
            <p>
              Click anywhere in this project to set your place, or type in the draft. Then leave for two days. It takes about four
              seconds.
            </p>
          </div>
          <Workspace />
          <p className={s.aside}>A sample project with invented people and readings. Nothing you type is sent or kept.</p>
        </div>
      </section>

      <section className={s.week}>
        <div className={`${s.wide} ${s.weekGrid}`}>
          <div>
            <h2>There are 168 hours in a week. Most people spend two of them here.</h2>
            <p>
              We used to design for the person who never leaves. Almost nobody is that person. So the two marked squares are the
              visit, and the other 166 are what the product is really for.
            </p>
          </div>
          <div className={s.hours} role="img" aria-label="A grid of 7 days by 24 hours with two hours marked, Tuesday and Thursday at 16:00.">
            {days.map((d, di) => (
              <div key={d}>
                <span>{d}</span>
                {Array.from({ length: 24 }, (_, h) => (
                  <i key={h} data-on={(di === 1 || di === 3) && h === 16} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="changes" className={s.changes}>
        <div className={s.wide}>
          <h2>It marks what matters, and stays quiet about the rest.</h2>
          <div className={s.marks}>
            <div className={s.sheet}>
              <h3>Marked when you return</h3>
              <ul>
                <li>
                  <p>
                    Mean difference <del>1.8 °C</del> <mark>1.4 °C</mark>
                  </p>
                  <span>A number you relied on has moved</span>
                </li>
                <li>
                  <p>
                    <mark>After. They wash at 01:30.</mark>
                  </p>
                  <span>Someone answered your question</span>
                </li>
                <li>
                  <p>
                    City canopy survey, <mark>2024 edition</mark>
                  </p>
                  <span>A source you cited was replaced</span>
                </li>
                <li>
                  <p>
                    <mark>Night four.</mark> 14 readings, clear sky
                  </p>
                  <span>New work next to yours</span>
                </li>
              </ul>
            </div>
            <div className={s.quiet}>
              <h3>Left alone</h3>
              <ul>
                <li>Spelling fixed in the method section</li>
                <li>A heading made bold</li>
                <li>Tobias opened the project</li>
                <li>Cards nudged on the canvas</li>
                <li>Work in projects you do not follow</li>
              </ul>
              <p>All of it is still in the history, if you go looking.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="door" className={s.door}>
        <div className={`${s.wide} ${s.doorGrid}`}>
          <div>
            <h2>The two things you came to do are at the door.</h2>
            <p>
              Log a reading, or carry on writing. Both sit on the first screen, two clicks from done. It used to be seven. Set a
              temperature and try the first one.
            </p>
          </div>
          <Reading />
        </div>
      </section>

      <section className={s.power}>
        <div className={s.wide}>
          <div className={s.pair}>
            <h2>If you do live in here, nothing was taken away.</h2>
            <p>Every advanced tool is one key press from anywhere. It is just no longer the first thing everyone else sees.</p>
          </div>
          <dl className={s.index}>
            {commands.map(([name, key]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <kbd>{key}</kbd>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={s.end}>
        <div className={s.wide}>
          <h2>Go on, close the tab.<br />We will keep your place.</h2>
          <a href="#workspace" className={s.cta}>
            Try leaving a project
          </a>
        </div>
      </section>
      </main>

      <footer className={s.footer}>
        <span className={s.brand}>
          <Mark />
          Parallel Labs
        </span>
        <p>bench@parallellabs.example</p>
        <p>A design concept, not a live product.</p>
      </footer>
    </div>
  );
}
