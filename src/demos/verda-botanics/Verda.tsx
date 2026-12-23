"use client";

import { useState } from "react";
import { Bottle } from "./Bottle";
import { order, seasons } from "./data";
import { Finder } from "./Finder";
import { Plant } from "./Plant";
import type { Season } from "./plants";
import s from "./page.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START: Record<Season, number> = { spring: 2, summer: 5, autumn: 8, winter: 11 };
const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(300 + Math.cos(a) * r).toFixed(1)} ${(300 + Math.sin(a) * r).toFixed(1)}`;
};
const wedge = (from: number, to: number, r0: number, r1: number) =>
  `M${pt(from, r1)}A${r1} ${r1} 0 0 1 ${pt(to, r1)}L${pt(to, r0)}A${r0} ${r0} 0 0 0 ${pt(from, r0)}z`;

function Letter({ season, dark }: { season: Season; dark?: boolean }) {
  const d = seasons[season];
  return (
    <figure className={s.letterWrap}>
      <div className={s.letter} data-dark={dark || undefined}>
        <div className={s.letterTop}>
          <b>Verda Botanics</b>
          <span>{d.letter.subject}</span>
        </div>
        <div className={s.letterHero}>
          <Plant season={season} />
        </div>
        <div className={s.letterBody}>
          <p className={s.letterTitle}>{d.letter.subject}</p>
          <p>{d.letter.body}</p>
          <span className={s.letterBtn}>See the {d.name.toLowerCase()} drop</span>
        </div>
      </div>
      <figcaption>{dark ? "The same letter in a dark inbox" : "In a light inbox"}</figcaption>
    </figure>
  );
}

export function Verda() {
  const [season, setSeason] = useState<Season>("spring");
  const [open, setOpen] = useState<string | null>(null);
  const d = seasons[season];
  const start = START[season] * 30;

  const switcher = (name: string, big?: boolean) => (
    <fieldset className={big ? s.switchBig : s.switch}>
      <legend className={big ? s.sr : undefined}>{big ? "Season" : "Change the season"}</legend>
      <div>
        {order.map((k) => (
          <label key={k} data-swatch={k}>
            <input type="radio" name={name} checked={season === k} onChange={() => setSeason(k)} />
            <i aria-hidden="true">
              <b />
              <b />
              <b />
              <b />
            </i>
            <span>{seasons[k].name}</span>
            {big && <small>{seasons[k].plant}</small>}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className={s.root} data-season={season}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Verda<span className={s.sr}> Botanics, top of page</span>
        </a>
        <nav aria-label="Main">
          <a href="#drop">This season</a>
          <a href="#field">How we make it</a>
          <a href="#finder">Find a routine</a>
        </nav>
      </header>

      <main>
        <section className={s.hero} id="top" aria-labelledby="vb-title">
          <h1 id="vb-title">
            <span>Skincare</span> <span>in season</span>
          </h1>
          <div className={s.heroPlant}>
            <Plant key={season} season={season} draw />
          </div>
          <div className={s.heroNote} aria-live="polite">
            <p className={s.plantName}>{d.plant}</p>
            <p className={s.latin} lang="la">
              {d.latin}
            </p>
            <p>{d.line}</p>
            <a className={s.btn} href="#drop">
              See the {d.name.toLowerCase()} drop
            </a>
          </div>
          {switcher("vb-season-hero")}
        </section>

        <section className={s.drop} id="drop" aria-labelledby="vb-drop">
          <div className={s.dropHead}>
            <h2 id="vb-drop" className={s.h2}>
              {d.drop}
            </h2>
            <p>
              Three things for {d.months.replace(" to ", " through ")}. We make one batch, and when it
              is gone the shelf waits for the next plant.
            </p>
          </div>
          <ul className={s.shelf}>
            {d.products.map((p) => (
              <li key={p.name}>
                <Bottle vessel={p.vessel} season={season} name={p.name} />
                <div className={s.info}>
                  <h3>{p.name}</h3>
                  <p className={s.kind}>
                    {p.kind}, {p.size}
                    <b>£{p.price}</b>
                  </p>
                  <p>{p.about}</p>
                  <button
                    type="button"
                    className={s.quiet}
                    aria-expanded={open === p.name}
                    aria-controls={`vb-${p.name.replace(/\s/g, "")}`}
                    onClick={() => setOpen(open === p.name ? null : p.name)}
                  >
                    What is inside
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2 8h12" />
                      {open !== p.name && <path d="M8 2v12" />}
                    </svg>
                  </button>
                  <p id={`vb-${p.name.replace(/\s/g, "")}`} hidden={open !== p.name} className={s.inside}>
                    {p.inside}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.year} aria-labelledby="vb-year">
          <svg viewBox="0 0 600 600" className={s.dial} aria-hidden="true">
            <circle cx="300" cy="300" r="288" className={s.dialLine} />
            <circle cx="300" cy="300" r="236" className={s.dialLine} />
            <circle cx="300" cy="300" r="178" className={s.dialLine} />
            <g style={{ transform: `rotate(${start}deg)` }} className={s.dialArc}>
              <path d={wedge(0, 90, 178, 288)} />
            </g>
            {MONTHS.map((m, i) => (
              <g key={m} transform={`rotate(${i * 30 + 15} 300 300)`}>
                <text x="300" y="46" textAnchor="middle" data-on={(i - START[season] + 12) % 12 < 3 || undefined}>
                  {m}
                </text>
              </g>
            ))}
            {Array.from({ length: 52 }, (_, i) => (
              <path
                key={i}
                d={i % 13 === 0 ? "M300 64v58" : "M300 64v14"}
                className={s.tick}
                transform={`rotate(${((i / 52) * 360).toFixed(2)} 300 300)`}
              />
            ))}
            <svg x="160" y="124" width="280" height="350" viewBox="60 60 580 800">
              <Plant season={season} />
            </svg>
          </svg>
          <div className={s.yearCopy}>
            <h2 id="vb-year" className={s.h2}>
              A calendar with four plants in it
            </h2>
            <p>
              Skin in February and skin in July are not asking for the same thing. So we follow what
              is growing: one plant, one drop, every quarter.
            </p>
            {switcher("vb-season-year", true)}
          </div>
        </section>

        <section className={s.field} id="field" aria-labelledby="vb-field">
          <h2 id="vb-field" className={s.h2}>
            From hedge to bottle, and no faster
          </h2>
          <ol>
            <li>
              <svg viewBox="0 0 320 300" aria-hidden="true">
                <path className={s.fillA} d="M58 156h204l-22 112a18 18 0 0 1-18 14H98a18 18 0 0 1-18-14z" />
                <g className={s.line}>
                  <path d="M58 156h204l-22 112a18 18 0 0 1-18 14H98a18 18 0 0 1-18-14zM50 144h220v14H50z" />
                  <path d="M66 184h188M72 212h176M78 240h164M94 158l14 122M128 158l8 124M160 158v124M192 158l-8 124M226 158l-14 122" />
                  <path d="M78 144C78 20 242 20 242 144" />
                </g>
                <g transform="translate(160 142) rotate(-14)">
                  <path className={s.fillB} d="M-8 0C-50-34-46-86-14-112-2-76 6-40-8 0zM10 0c30-30 58-58 50-104C28-84 6-44 10 0z" />
                  <path className={s.line} d="M-8 0C-50-34-46-86-14-112-2-76 6-40-8 0zM10 0c30-30 58-58 50-104C28-84 6-44 10 0zM-8 0C-20-40-22-70-14-104M10 0C24-40 40-70 56-96" />
                </g>
                <path className={s.line} d="M96 144c-22-20-30-46-24-70 20 14 32 40 30 70M222 144c0-30 18-50 40-56 2 24-10 46-30 58" />
              </svg>
              <h3>Cut before ten</h3>
              <p>While the dew is drying and the oils are still in the leaf. By hand, a third of any plant at most.</p>
            </li>
            <li>
              <svg viewBox="0 0 320 300" aria-hidden="true">
                <path className={s.line} d="M10 34h300M10 42h300" />
                {[62, 160, 258].map((x, i) => (
                  <g key={x} transform={`translate(${x} ${40 + (i % 2) * 10}) rotate(${(i - 1) * 3})`}>
                    <path className={s.fillA} d="M0 40c-46 40-52 120-34 190 20 10 48 10 68 0C52 160 46 80 0 40z" />
                    <g className={s.line}>
                      <path d="M0 0v40M-9 40h18v14H-9zM0 54v176M-4 54c-22 50-30 110-26 168M4 54c22 50 30 110 26 168M-2 54c-10 60-14 120-12 180M2 54c10 60 14 120 12 180" />
                      {[90, 118, 146, 174, 202].map((y) => (
                        <path key={y} d={`M0 ${y}c-10-2-16 6-18 16 10 0 16-6 18-16c2 10 8 16 18 16-2-10-8-18-18-16M-24 ${y + 6}c-10 0-15 6-16 15 9 0 15-6 16-15M24 ${y + 6}c10 0 15 6 16 15-9 0-15-6-16-15`} />
                      ))}
                    </g>
                  </g>
                ))}
              </svg>
              <h3>Dried in the dark</h3>
              <p>Hung in a slatted loft for six days. Sunlight would take the colour, and most of the point.</p>
            </li>
            <li>
              <svg viewBox="0 0 320 300" aria-hidden="true">
                <path className={s.fillB} d="M86 110h148v150a22 22 0 0 1-22 22H108a22 22 0 0 1-22-22z" />
                <g className={s.line}>
                  <path d="M96 62h128M100 40h120v22H100zM104 62c0 18-26 18-26 44v156a30 30 0 0 0 30 30h112a30 30 0 0 0 30-30V106c0-26-26-26-26-44" />
                  <path d="M86 110q18-8 37 0t37 0 37 0 37 0" />
                  <path d="M96 40v-8h128v8" />
                </g>
                {[[124, 160, 20], [190, 150, -30], [156, 206, 60], [206, 226, 10], [116, 238, -40], [166, 252, 100], [212, 186, 130], [140, 134, 150]].map(([x, y, a]) => (
                  <g key={`${x}`} transform={`translate(${x} ${y}) rotate(${a})`}>
                    <path className={s.fillA} d="M-20 0C-8-16 12-14 22 0 12 14-8 16-20 0z" />
                    <path className={s.line} d="M-20 0C-8-16 12-14 22 0 12 14-8 16-20 0zM-20 0h36M-6 0l6-7M-6 0l6 7M4 0l6-6M4 0l6 6" />
                  </g>
                ))}
              </svg>
              <h3>Steeped, turned, strained</h3>
              <p>Twenty-eight days in oil or glycerin. Someone turns each jar every morning. Then linen, then glass.</p>
            </li>
          </ol>
        </section>

        <Finder onSeason={setSeason} />

        <section className={s.letters} id="letters" aria-labelledby="vb-letters">
          <div className={s.lettersCopy}>
            <h2 id="vb-letters" className={s.h2}>
              Four letters a year, readable at midnight
            </h2>
            <p>
              Each drop comes with one letter about the plant. Most of them get opened in bed, so
              the greens are chosen twice: once for paper white, once for the dark.
            </p>
            <ul className={s.chips} aria-label={`${d.name} colours`}>
              {["Ground", "Leaf", "Petal", "Ink"].map((c) => (
                <li key={c}>
                  <i data-c={c} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className={s.inboxes}>
            <Letter season={season} />
            <Letter season={season} dark />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p className={s.footMark} aria-hidden="true">
          Verda
        </p>
        <div>
          <p>Send the glass back empty and we will send it out full.</p>
          <nav aria-label="Footer">
            <a href="#drop">This season</a>
            <a href="#finder">Find a routine</a>
            <a href="mailto:hello@verdabotanics.example">hello@verdabotanics.example</a>
          </nav>
          <p className={s.small}>
            Products, prices and ingredients on this page are samples. Cosmetics, not medicine.
          </p>
        </div>
      </footer>
    </div>
  );
}
