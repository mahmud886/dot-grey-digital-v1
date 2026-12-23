import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoBar } from "@/demos/DemoBar";
import { Face, Icon, Logo } from "@/demos/workday/art";
import { Prototype } from "@/demos/workday/Prototype";
import { BigButton, Drawer } from "@/demos/workday/Toys";
import s from "@/demos/workday/page.module.css";

// Latin files only (SIL OFL): next/font/google would copy ~500 Japanese slices into the static export.
const rounded = localFont({
  src: [
    { path: "../../../../demos/workday/fonts/mplus-rounded-latin-500.woff2", weight: "500" },
    { path: "../../../../demos/workday/fonts/mplus-rounded-latin-700.woff2", weight: "700" },
    { path: "../../../../demos/workday/fonts/mplus-rounded-latin-800.woff2", weight: "800" },
    { path: "../../../../demos/workday/fonts/mplus-rounded-latin-900.woff2", weight: "900" },
  ],
  variable: "--tt-font",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Twotap — concept by DotGrey Digital" },
  description: "Approvals in two taps. A phone app for answering leave, expense and overtime requests. Try the working prototype.",
};

type Step = { name: string; art: "home" | "menu" | "list" | "form" | "queue" | "card"; x: number; y: number };
const before: Step[] = [
  { name: "Find the menu", art: "home", x: 82, y: 16 },
  { name: "Pick “My inbox (2)”", art: "menu", x: 40, y: 58 },
  { name: "Open the request", art: "list", x: 55, y: 36 },
  { name: "Scroll, then approve", art: "form", x: 30, y: 86 },
];
const after: Step[] = [
  { name: "Pick a person", art: "queue", x: 50, y: 40 },
  { name: "Approve", art: "card", x: 68, y: 84 },
];

function Mini({ step, fresh }: { step: Step; fresh?: boolean }) {
  return (
    <li className={fresh ? s.miniNew : s.mini}>
      <div className={s.miniPhone} aria-hidden="true">
        <svg viewBox="0 0 100 190" width="100%">
          {step.art === "home" && (
            <>
              <rect x="8" y="8" width="60" height="9" rx="4" /><rect x="76" y="8" width="16" height="16" rx="5" />
              {Array.from({ length: 15 }, (_, i) => (
                <rect key={i} x={8 + (i % 3) * 29} y={36 + Math.floor(i / 3) * 29} width="25" height="24" rx="5" opacity={0.35 + ((i * 7) % 5) / 12} />
              ))}
            </>
          )}
          {step.art === "menu" && (
            <>
              <rect x="8" y="8" width="42" height="9" rx="4" />
              {Array.from({ length: 11 }, (_, i) => (
                <g key={i}><rect x="8" y={32 + i * 14} width="7" height="7" rx="2" /><rect x="21" y={33 + i * 14} width={34 + ((i * 13) % 34)} height="5" rx="2.500" opacity="0.6" /></g>
              ))}
            </>
          )}
          {step.art === "list" && (
            <>
              <rect x="8" y="8" width="54" height="9" rx="4" />
              {Array.from({ length: 6 }, (_, i) => (
                <g key={i}><rect x="8" y={34 + i * 25} width="84" height="20" rx="4" opacity="0.3" /><rect x="14" y={39 + i * 25} width="42" height="4" rx="2" /><rect x="14" y={46 + i * 25} width="58" height="3" rx="1.500" opacity="0.6" /></g>
              ))}
            </>
          )}
          {step.art === "form" && (
            <>
              <rect x="8" y="8" width="66" height="9" rx="4" />
              {Array.from({ length: 6 }, (_, i) => (
                <g key={i}><rect x="8" y={32 + i * 21} width="30" height="4" rx="2" opacity="0.6" /><rect x="8" y={39 + i * 21} width="84" height="10" rx="3" opacity="0.3" /></g>
              ))}
              <rect x="8" y="164" width="40" height="13" rx="4" /><rect x="53" y="164" width="39" height="13" rx="4" opacity="0.4" />
            </>
          )}
          {step.art === "queue" && (
            <>
              <rect x="8" y="10" width="62" height="12" rx="6" fill="#3a1020" />
              {["#bfe5f3", "#ffd65c", "#ffc3b3", "#c9ead0"].map((c, i) => (
                <g key={c}><rect x="6" y={34 + i * 36} width="88" height="31" rx="11" fill="#fff" /><rect x="11" y={39 + i * 36} width="21" height="21" rx="7" fill={c} /><rect x="38" y={43 + i * 36} width="34" height="5" rx="2.500" fill="#3a1020" /><rect x="38" y={52 + i * 36} width="44" height="4" rx="2" fill="#3a1020" opacity="0.45" /></g>
              ))}
            </>
          )}
          {step.art === "card" && (
            <>
              <rect x="8" y="12" width="28" height="28" rx="10" fill="#bfe5f3" /><rect x="42" y="18" width="46" height="6" rx="3" fill="#3a1020" /><rect x="42" y="29" width="26" height="5" rx="2.500" fill="#3a1020" opacity="0.45" />
              <rect x="8" y="54" width="68" height="16" rx="8" fill="#3a1020" />
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={8 + i * 17.300} y="84" width="14.500" height="22" rx="5" fill={i > 2 ? "#bfe5f3" : "#eadfd6"} />)}
              <rect x="8" y="118" width="80" height="4" rx="2" fill="#3a1020" opacity="0.45" /><rect x="8" y="126" width="56" height="4" rx="2" fill="#3a1020" opacity="0.45" />
              <rect x="8" y="148" width="36" height="30" rx="11" fill="#fff" stroke="#3a1020" strokeWidth="2" /><rect x="49" y="148" width="43" height="30" rx="11" fill="#0b7a50" />
            </>
          )}
        </svg>
        <i className={s.touch} style={{ left: `${step.x}%`, top: `${step.y}%` }} />
      </div>
      <span>{step.name}</span>
    </li>
  );
}

export default function Page() {
  return (
    <div className={`${s.root} ${rounded.variable}`}>
      <DemoBar slug="workday" note="An unofficial product concept. Not affiliated with Workday, Inc." />

      <div className={s.hero}>
        <header className={s.header}>
          <a href="#top" className={s.brand}>
            <Logo />
            Twotap
          </a>
          <nav aria-label="Main">
            <a href="#before">Before and after</a>
            <a href="#jobs">Three jobs</a>
            <a href="#button">The button</a>
          </nav>
        </header>
        <div id="top">
          <section aria-labelledby="tt-h1">
            <Prototype>
              <h1 id="tt-h1">Approvals in two taps.</h1>
              <p className={s.lead}>
                Someone needs a day off, a refund or an extra shift. Open Twotap, pick the person, answer. This phone works, so
                clear the queue.
              </p>
            </Prototype>
          </section>
        </div>
      </div>

      <main>
      <section id="before" className={s.paths}>
        <div className={s.wide}>
          <h2>It used to take four taps and two screens nobody could name.</h2>
          <div className={s.routes}>
            <div className={s.routeOld}>
              <h3>Before</h3>
              <ol>
                {before.map((b) => (
                  <Mini key={b.name} step={b} />
                ))}
              </ol>
            </div>
            <div className={s.routeNew}>
              <h3>Twotap</h3>
              <ol>
                {after.map((b) => (
                  <Mini key={b.name} step={b} fresh />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="jobs" className={s.jobs}>
        <div className={s.wide}>
          <div className={s.jobsHead}>
            <h2>Three jobs. The whole home screen.</h2>
            <p>We sat with people who approve things for a living. Nobody browsed. Everyone arrived with one of these.</p>
          </div>
          <div className={s.jobGrid}>
            <article className={s.jobApprove}>
              <h3>Approve</h3>
              <p>What you need to decide is already on the card: who else is off, what the limit is, how many hours that makes.</p>
              <div className={s.fan} aria-hidden="true">
                <div>
                  <Face size={56} look={{ bg: "#c9ead0", skin: "#f6d2b5", hair: "#d99a2b", top: "#3a1020", style: "long" }} />
                  <b>$412.00</b>
                  <span>$62 over the limit</span>
                </div>
                <div>
                  <Face size={56} look={{ bg: "#ffc3b3", skin: "#b9764a", hair: "#2b0c18", top: "#ffd65c", style: "bun" }} />
                  <b>3 hours</b>
                  <span>Makes 41 of 45</span>
                </div>
                <div>
                  <Face size={56} look={{ bg: "#bfe5f3", skin: "#f3c9a5", hair: "#a5402a", top: "#f4502f", style: "bob" }} />
                  <b>2 days off</b>
                  <span>Nobody else is away</span>
                </div>
              </div>
            </article>
            <article className={s.jobStatus}>
              <h3>Check</h3>
              <p>Sent, opened, answered. You can see which, so you never have to ask.</p>
              <div className={s.rail} aria-hidden="true">
                <span data-on>Sent</span>
                <span data-on>Opened</span>
                <span>Answered</span>
              </div>
            </article>
            <article className={s.jobSubmit}>
              <h3>Submit</h3>
              <p>Leave, expense or overtime. Pick one, set a number, send.</p>
              <div className={s.plus} aria-hidden="true">
                <i />
                <b>3 days</b>
                <i data-plus />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={s.browse}>
        <div className={s.wide}>
          <div className={s.browseHead}>
            <h2>Everything else lives in a drawer.</h2>
            <p>
              Twenty-eight widgets had no job on the home screen. They are all still here, behind one button called Browse. New
              features go in the drawer first.
            </p>
          </div>
          <Drawer />
        </div>
      </section>

      <section id="button" className={s.button}>
        <div className={s.wide}>
          <h2>One button, and it always tells you the truth.</h2>
          <BigButton />
        </div>
      </section>

      <section className={s.thumb}>
        <div className={`${s.wide} ${s.thumbGrid}`}>
          <svg viewBox="0 0 460 520" className={s.thumbArt} role="img" aria-label="A phone held in one hand. The approve and decline buttons sit inside the arc the thumb can reach.">
            <defs>
              <clipPath id="tt-clip"><rect x="112" y="22" width="236" height="470" rx="34" /></clipPath>
            </defs>
            <rect x="98" y="8" width="264" height="498" rx="48" fill="#f4502f" />
            <rect x="112" y="22" width="236" height="470" rx="34" fill="#fffdf8" />
            <g clipPath="url(#tt-clip)">
              <circle cx="372" cy="470" r="330" fill="#fff3cd" />
              <circle cx="372" cy="470" r="245" fill="#ffd65c" />
            </g>
            <rect x="136" y="52" width="58" height="58" rx="20" fill="#bfe5f3" />
            <rect x="208" y="64" width="104" height="13" rx="6" fill="#3a1020" />
            <rect x="208" y="86" width="60" height="10" rx="5" fill="#3a1020" opacity="0.5" />
            <rect x="136" y="138" width="148" height="30" rx="14" fill="#3a1020" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={136 + i * 39} y="196" width="33" height="48" rx="11" fill={i > 2 ? "#bfe5f3" : "#eadfd6"} />
            ))}
            <rect x="136" y="340" width="82" height="66" rx="23" fill="#fff" stroke="#3a1020" strokeWidth="4" />
            <rect x="228" y="340" width="100" height="66" rx="23" fill="#0b7a50" />
            <path d="m264 373 10 10 20-21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M446 520c14-56 22-118 2-168-13-34-44-44-74-26l-70 42c-25 15-11 51 19 43l44-11c6 40-4 82-24 120Z" fill="#eab68d" />
            <path d="M318 371c-16 11-8 34 12 30l18-5c4-14-4-32-30-25Z" fill="#fbe3d0" />
            <path d="M385 392c4 13 4 26 1 39" fill="none" stroke="#c98a5e" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div>
            <h2>Made for the hand that is not holding the coffee.</h2>
            <dl>
              <div>
                <dt>Both answers sit under your thumb</dt>
                <dd>Reading happens at the top. Tapping happens at the bottom.</dd>
              </div>
              <div>
                <dt>Buttons are 70 points tall</dt>
                <dd>Large enough for gloves, a moving bus, or both.</dd>
              </div>
              <div>
                <dt>Undo stays until you move on</dt>
                <dd>No countdown. It waits until you open the next request.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={s.end}>
        <div className={s.wide}>
          <h2>Six people are waiting.</h2>
          <a href="#top" className={s.cta}>
            <Icon name="approve" size={28} />
            Go and answer them
          </a>
        </div>
      </section>
      </main>

      <footer className={s.footer}>
        <span className={s.brand}>
          <Logo />
          Twotap
        </span>
        <p>hello@twotap.example</p>
        <p>A design concept. It is not in any app store.</p>
      </footer>
    </div>
  );
}
