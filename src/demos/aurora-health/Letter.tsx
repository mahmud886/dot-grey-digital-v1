"use client";

import { useId, useState } from "react";
import { clock, FEELS, routine, type Plan } from "./routine";
import s from "./page.module.css";

const MODULES = [
  { id: "mast", name: "Masthead", kb: 5, fixed: "Always first" },
  { id: "hello", name: "Hello", kb: 3 },
  { id: "essay", name: "The long read", kb: 9 },
  { id: "wind", name: "Tonight’s wind-down", kb: 7 },
  { id: "breath", name: "One slow breath", kb: 5 },
  { id: "recipe", name: "Something warm", kb: 11 },
  { id: "sky", name: "The week’s moon", kb: 8 },
  { id: "sound", name: "A sound for the night", kb: 6 },
  { id: "ask", name: "A reader asks", kb: 5 },
  { id: "reads", name: "Three small links", kb: 6 },
  { id: "shop", name: "From the shop", kb: 12 },
  { id: "foot", name: "Goodnight", kb: 4, fixed: "Always last" },
] as const;
type Id = (typeof MODULES)[number]["id"];

const LISTS: { name: string; subject: string; hello: string; when: string; on: Id[] }[] = [
  { name: "New here", subject: "Start with one quiet evening", hello: "Welcome. There’s nothing to catch up on.", when: "Sunday, 19:00", on: ["hello", "wind", "breath", "sky"] },
  { name: "Night shift", subject: "For when your evening is a morning", hello: "Good morning, or whatever this is for you.", when: "Sunday, 07:30", on: ["hello", "wind", "sound", "recipe"] },
  { name: "New parents", subject: "Ten minutes, if you get them", hello: "Read this one-handed. It’s built for that.", when: "Sunday, 20:30", on: ["hello", "breath", "sound", "ask"] },
  { name: "Early risers", subject: "Going to bed at nine, happily", hello: "You’ll be asleep before most people eat.", when: "Sunday, 17:00", on: ["hello", "essay", "wind", "recipe"] },
  { name: "Long readers", subject: "On leaving a lamp on", hello: "Put the kettle on. This is a long one.", when: "Sunday, 18:00", on: ["hello", "essay", "recipe", "sky", "ask", "reads"] },
  { name: "Shop customers", subject: "The linen is back, and a letter", hello: "One new thing, then the usual quiet.", when: "Sunday, 18:30", on: ["hello", "shop", "wind", "reads"] },
];
const CLIP = 102;

function Pic({ off, alt, children, h }: { off: boolean; alt: string; children: React.ReactNode; h: number }) {
  return off ? (
    <div className={s.alt} style={{ minHeight: h * 0.4 }}>
      {alt}
    </div>
  ) : (
    <svg viewBox={`0 0 600 ${h}`} role="img" aria-label={alt} className={s.pic}>
      {children}
    </svg>
  );
}

function Module({ id, plan, off, hello }: { id: Id; plan: Plan; off: boolean; hello: string }) {
  switch (id) {
    case "mast":
      return (
        <div className={s.mMast}>
          <Pic off={off} alt="Green and violet northern lights over a dark ridge" h={170}>
            <defs>
              <linearGradient id="au-m1" x1="0" y1="1" x2="0" y2="0">
                <stop stopColor="#4fe3a5" />
                <stop offset=".5" stopColor="#6f63e8" stopOpacity=".75" />
                <stop offset="1" stopColor="#6f63e8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 0h600v170H0z" fill="#0c1536" />
            <path d="M0 122C90 70 150 150 260 104S430 70 600 112V20C470 0 400 30 280 14S100 6 0 34Z" fill="url(#au-m1)" opacity=".9" />
            <path d="M0 170v-34l70-20 60 14 80-40 74 44 90-20 80 26 66-24 80 20v34Z" fill="#070d24" />
          </Pic>
          <p>
            <b>aurora</b>
            <span>The Sunday letter, no. 48</span>
          </p>
        </div>
      );
    case "hello":
      return (
        <div>
          <h3>{hello}</h3>
          <p>It’s dark by five here and the windows are fogging up. A good week to do less in the evening, and to do it on purpose.</p>
        </div>
      );
    case "essay":
      return (
        <div>
          <h3>On leaving a lamp on</h3>
          <p>My grandmother kept one lamp lit in the hall. It wasn’t for burglars, and it wasn’t for us. She said a house needs somewhere for the day to end up.</p>
          <p>I’ve started doing the same. At ten I turn off everything but the small one by the coats, and the rooms seem to take the hint.</p>
          <span className={s.fake}>Read the rest</span>
        </div>
      );
    case "wind":
      return (
        <div className={s.mWind}>
          <h3>Tonight, from {clock(plan.sleep - plan.minutes)}</h3>
          <ul>
            {routine(plan).map((x) => (
              <li key={x.title}>
                <b>{clock(x.at)}</b> <span>{x.title}</span>
              </li>
            ))}
            <li>
              <b>{clock(plan.sleep)}</b> <span>Lights out</span>
            </li>
          </ul>
          <small>Built for feeling {FEELS[plan.feel].name.toLowerCase()}. Change it above and this changes too.</small>
        </div>
      );
    case "breath":
      return (
        <div className={s.mBreath}>
          <h3>Before you scroll on</h3>
          <p>In while you read this line.</p>
          <p>And out, more slowly, all the way to the end of this one.</p>
        </div>
      );
    case "recipe":
      return (
        <div>
          <Pic off={off} alt="A mug of oat milk with chamomile flowers" h={230}>
            <path d="M0 0h600v230H0z" fill="#d9d3f3" />
            <path d="M0 176h600v54H0z" fill="#bdb3e6" />
            <path d="M218 78h150v78c0 34-24 52-52 52h-46c-28 0-52-18-52-52Z" fill="#23305f" />
            <path d="M366 100c52-10 58 68-6 66" fill="none" stroke="#23305f" strokeWidth="16" />
            <ellipse cx="293" cy="80" rx="75" ry="16" fill="#fbf5e6" />
            <path d="M270 52c-10-14 10-18 0-34M308 54c-10-14 10-18 0-34" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
            {[
              [120, 170],
              [160, 190],
              [452, 188],
              [496, 168],
              [284, 80],
            ].map(([x, y]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                {[0, 60, 120, 180, 240, 300].map((r) => (
                  <ellipse key={r} rx="6" ry="13" cy="-13" transform={`rotate(${r})`} fill="#fff" />
                ))}
                <circle r="8" fill="#f2bf4b" />
              </g>
            ))}
          </Pic>
          <h3>Chamomile oat milk</h3>
          <p>Warm a mug of oat milk with a spoon of dried chamomile and a little honey. Don’t let it boil. Strain, sit down, drink it before it cools.</p>
        </div>
      );
    case "sky":
      return (
        <div className={s.mSky}>
          <h3>The moon this week</h3>
          <div>
            {(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const).map((d, i) => (
              <span key={d}>
                <svg viewBox="-11 -11 22 22" aria-hidden="true">
                  <circle r="10" fill="#26346a" />
                  <path d={`M0-10A10 10 0 0 1 0 10A${Math.abs(1 - 2 * (0.4 + i * 0.1)) * 10} 10 0 0 ${i > 1 ? 1 : 0} 0-10Z`} fill="#f4f0dc" />
                </svg>
                {d}
              </span>
            ))}
          </div>
          <p>Nearly full by Sunday. If the sky is clear, leave the curtains open.</p>
        </div>
      );
    case "sound":
      return (
        <div className={s.mSound}>
          <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <circle cx="24" cy="24" r="24" fill="currentColor" />
            <path d="M19 15l15 9-15 9Z" className={s.tri} />
          </svg>
          <div>
            <h3>Rain on a tin roof</h3>
            <p>Forty minutes, recorded in a shed near the coast.</p>
          </div>
        </div>
      );
    case "ask":
      return (
        <div>
          <h3>“Does it count if I fall asleep halfway?”</h3>
          <p>Yes. That’s the best way to not finish something.</p>
        </div>
      );
    case "reads":
      return (
        <div>
          <h3>Three small links</h3>
          <ul className={s.links}>
            <li>How to darken a room with things you own</li>
            <li>A radio play about a lighthouse</li>
            <li>Why old hotels have good chairs</li>
          </ul>
        </div>
      );
    case "shop":
      return (
        <div className={s.mShop}>
          <Pic off={off} alt="A folded linen eye pillow in sage green" h={260}>
            <path d="M0 0h600v260H0z" fill="#cfe6dc" />
            <path d="M120 96c60-22 300-26 360 0 18 24 18 58 0 84-60 20-300 20-360 0-18-26-18-60 0-84Z" fill="#6fa891" />
            <path d="M136 108c80-16 250-18 328 0M136 168c80 14 250 14 328 0" stroke="#e8f5ee" strokeWidth="3" strokeDasharray="9 7" fill="none" />
            <path d="M480 122h34v32h-34z" fill="#fbf5e6" />
          </Pic>
          <h3>Linen eye pillow, €24</h3>
          <p>Filled with flax seed. Sage or midnight. Back after three months.</p>
          <span className={s.fake}>See the pillow</span>
        </div>
      );
    case "foot":
      return (
        <div className={s.mFoot}>
          <p>Goodnight. See you next Sunday.</p>
          <small>You get this because you asked for it. One tap and you won’t.</small>
        </div>
      );
  }
}

export function Letter({ plan }: { plan: Plan }) {
  const id = useId();
  const [list, setList] = useState(0);
  const [on, setOn] = useState<Id[]>(LISTS[0].on);
  const [dark, setDark] = useState(false);
  const [off, setOff] = useState(false);
  const [phone, setPhone] = useState(false);

  const used = MODULES.filter((m) => "fixed" in m || on.includes(m.id));
  const kb = used.reduce((a, m) => a + m.kb, 0);
  const l = LISTS[list];

  return (
    <div className={s.letter}>
      <div className={s.build}>
        <fieldset className={s.lists}>
          <legend>Who is it for?</legend>
          <div>
            {LISTS.map((x, i) => (
              <label key={x.name}>
                <input
                  type="radio"
                  name={`${id}-list`}
                  checked={list === i}
                  onChange={() => {
                    setList(i);
                    setOn(x.on);
                  }}
                />
                {x.name}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className={s.mods}>
          <legend>What goes in it?</legend>
          <div>
            {MODULES.map((m) => {
              const fixed = "fixed" in m ? m.fixed : null;
              return (
                <label key={m.id} data-fixed={fixed ? "" : undefined}>
                  <input
                    type="checkbox"
                    checked={fixed ? true : on.includes(m.id)}
                    disabled={!!fixed}
                    onChange={() => setOn(on.includes(m.id) ? on.filter((x) => x !== m.id) : [...on, m.id])}
                  />
                  <i aria-hidden="true" />
                  <span>{m.name}</span>
                  {fixed && <small>{fixed}</small>}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className={s.weight} role="status">
          <p>
            <b>{used.length} of 12 modules</b> {kb} KB. Gmail cuts letters off at {CLIP} KB.
          </p>
          <span aria-hidden="true">
            <i style={{ width: `${(kb / CLIP) * 100}%` }} />
          </span>
        </div>
      </div>

      <div className={s.mail} data-dark={dark} data-phone={phone}>
        <div className={s.views} role="group" aria-label="Check the letter">
          {(
            [
              ["Dark mode", dark, setDark],
              ["Images off", off, setOff],
              ["Phone width", phone, setPhone],
            ] as const
          ).map(([name, v, set]) => (
            <button key={name} type="button" aria-pressed={v} onClick={() => set(!v)}>
              {name}
            </button>
          ))}
        </div>
        <div className={s.inbox}>
          <header>
            <b>{l.subject}</b>
            <span>Aurora, to {l.name.toLowerCase()}. {l.when}</span>
          </header>
          <div className={s.body} tabIndex={0} role="region" aria-label="Letter preview">
            <div>
              {used.map((m) => (
                <section key={m.id} data-m={m.id}>
                  <Module id={m.id} plan={plan} off={off} hello={l.hello} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
