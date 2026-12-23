import { Drive } from "./Drive";
import { Rail, Road, Sea } from "./Fleet";
import { HUBS, MODES, MODE_NAME } from "./network";
import { Planner } from "./Planner";
import { Tracker } from "./Tracker";
import { Truck } from "./Truck";
import { Wordmark } from "./Wordmark";
import s from "./page.module.css";

const FLEET = [
  { art: Road, name: "Road", text: "One trailer, one driver, door to door. Up to 24 tonnes, collected the same evening you book.", spec: ["13.6 m deck", "33 pallets"] },
  { art: Rail, name: "Rail", text: "For steady volume that can wait a day. Boxes go on in the afternoon and leave in the dark.", spec: ["Up to 36 boxes", "Six nights a week"] },
  { art: Sea, name: "Sea", text: "For weight, and for anything that isn’t in a hurry. Six quays, and one of our own people at each.", spec: ["20 and 40 ft boxes", "Two sailings a week"] },
];

const BARS = "3121142113122141131221143112124113211421131241122131142113".split("").map(Number);

function Barcode() {
  const total = BARS.reduce((a, b) => a + b, 0);
  const bars = BARS.map((w, i) => ({ w, x: BARS.slice(0, i).reduce((a, b) => a + b, 0), ink: i % 2 === 0 }));
  return (
    <svg viewBox={`0 0 ${total} 30`} preserveAspectRatio="none" className={s.barcode} aria-hidden="true">
      {bars.filter((b) => b.ink).map((b) => <path key={b.x} d={`M${b.x} 0h${b.w}v30h-${b.w}z`} fill="currentColor" />)}
    </svg>
  );
}

export function Northline() {
  return (
    <div className={s.root}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <header className={s.header}>
        <a href="#main" aria-label="Northline, top of page">
          <Wordmark line={640} className={s.logo} />
        </a>
        <nav aria-label="Main">
          <a href="#plan">Routes</a>
          <a href="#fleet">Fleet</a>
          <a href="#cutoffs">Cut-offs</a>
          <a href="#track">Track</a>
        </nav>
      </header>

      <main id="main">
        <Drive />

        <section className={s.plan} id="plan" aria-labelledby="plan-h">
          <h2 id="plan-h">Where from, where to</h2>
          <Planner />
        </section>

        <section className={s.livery} aria-labelledby="livery-h">
          <div className={s.liveryHead}>
            <h2 id="livery-h">Read it from the next lane</h2>
            <p>There’s no emblem on our trucks. There’s a name, a line and a number, and each one shows up when you need it.</p>
          </div>
          <div className={s.far} data-d="500">
            <h3>500 m</h3>
            <p>You see a line.</p>
            <Truck className={s.farTruck} />
          </div>
          <div className={s.far} data-d="50">
            <h3>50 m</h3>
            <p>You read the name.</p>
            <Truck className={s.farTruck} />
          </div>
          <div className={s.near}>
            <Truck className={s.nearTruck} view="742 36 628 262" />
            <div>
              <h3>5 m</h3>
              <p>You find the number, and call it in.</p>
            </div>
          </div>
        </section>

        <section className={s.fleet} id="fleet" aria-labelledby="fleet-h">
          <h2 id="fleet-h">Three ways along the line</h2>
          {FLEET.map(({ art: Art, ...f }) => (
            <article key={f.name}>
              <div className={s.fleetText}>
                <h3>{f.name}</h3>
                <p>{f.text}</p>
                <ul>
                  {f.spec.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className={s.fleetRow}>
                <Art />
              </div>
            </article>
          ))}
        </section>

        <section className={s.track} id="track" aria-labelledby="track-h">
          <h2 id="track-h">Where is it now</h2>
          <Tracker />
        </section>

        <section className={s.papers} aria-labelledby="papers-h">
          <div className={s.liveryHead}>
            <h2 id="papers-h">The paperwork keeps to the grid too</h2>
            <p>Twelve columns, one typeface, two weights. The label is read by a scanner, a forklift driver and a customs officer, so the big things are big.</p>
          </div>
          <div className={s.desk} role="group" aria-label="Sample documents">
            <div className={s.note}>
              <header>
                <Wordmark line={760} className={s.noteLogo} />
                <b>NL-48210</b>
              </header>
              <h3>Consignment note</h3>
              <dl>
                <div>
                  <dt>From</dt>
                  <dd>
                    Rotterdam
                    <br />
                    Bay 14, Maasweg 200
                  </dd>
                </div>
                <div>
                  <dt>To</dt>
                  <dd>
                    Hamburg
                    <br />
                    Gate 3, Lagerstraat 11
                  </dd>
                </div>
                <div>
                  <dt>Goods</dt>
                  <dd>Flat-pack shelving</dd>
                </div>
                <div>
                  <dt>Pallets</dt>
                  <dd>26</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd>11,480 kg</dd>
                </div>
                <div>
                  <dt>Seal</dt>
                  <dd>77120</dd>
                </div>
              </dl>
              <div className={s.sign}>
                <span>Sender</span>
                <span>Driver</span>
                <span>Receiver</span>
              </div>
            </div>
            <div className={s.label}>
              <p>
                <span>To</span>
                <strong>HAM</strong>
              </p>
              <p>
                <span>Load</span>
                <b>48210</b>
                <span>Pallet</span>
                <b>7 of 26</b>
              </p>
              <Barcode />
            </div>
            <div className={s.cards}>
              <div className={s.cardFront}>
                <Wordmark line={1000} className={s.cardLogo} />
              </div>
              <div className={s.cardBack}>
                <b>The desk</b>
                <span>Loads, rates and questions</span>
                <span>desk@northline.example</span>
              </div>
            </div>
          </div>
        </section>

        <section className={s.cut} id="cutoffs" aria-labelledby="cut-h">
          <h2 id="cut-h">Load by these times</h2>
          <table>
            <caption>Latest loading, local time. Miss one and your load goes on the next departure, at the same rate.</caption>
            <thead>
              <tr>
                <th scope="col">Hub</th>
                {MODES.map((m) => (
                  <th scope="col" key={m}>
                    {MODE_NAME[m]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.values(HUBS).map((h) => (
                <tr key={h.code}>
                  <th scope="row">{h.name}</th>
                  {MODES.map((m) => (
                    <td key={m}>{h.cut[m] ?? <span>None</span>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <footer className={s.footer}>
        <div>
          <p>One desk answers for every load, at any hour.</p>
          <a href="mailto:desk@northline.example">desk@northline.example</a>
        </div>
        <Wordmark className={s.footMark} title="Northline" />
        <small>A concept identity. The network, load numbers and times on this page are samples.</small>
      </footer>
    </div>
  );
}
