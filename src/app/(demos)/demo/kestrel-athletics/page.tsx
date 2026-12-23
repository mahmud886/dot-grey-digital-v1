import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Bib } from "@/demos/kestrel-athletics/Bib";
import { Kit } from "@/demos/kestrel-athletics/Kit";
import { Mark } from "@/demos/kestrel-athletics/Mark";
import { Pace } from "@/demos/kestrel-athletics/Pace";
import { Shoe } from "@/demos/kestrel-athletics/Shoe";
import { Weights } from "@/demos/kestrel-athletics/Weights";
import s from "@/demos/kestrel-athletics/page.module.css";

// One variable family, used across its whole width axis.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--ka-font",
});

export const metadata: Metadata = {
  title: { absolute: "Kestrel Athletics — concept by DotGrey Digital" },
  description:
    "Concept site for Kestrel Athletics, a running brand whose mark was drawn to be read on a race bib from ten metres away.",
};

export default function KestrelAthleticsPage() {
  return (
    <div className={`${s.root} ${archivo.variable}`}>
      <DemoBar slug="kestrel-athletics" />

      <header className={s.header}>
        <a href="#top" className={s.logo} aria-label="Kestrel Athletics, top of page">
          <Mark weight="print" />
          <span>Kestrel</span>
        </a>
        <nav aria-label="Main">
          <a href="#shoe">Shoe</a>
          <a href="#bib">Bib</a>
          <a href="#pace">Pace</a>
          <a href="#kit">Kit</a>
        </nav>
      </header>

      <main>
        <section className={s.hero} id="top" aria-labelledby="ka-title">
          <div className={s.lines} aria-hidden="true">
            {[8, 21, 30, 46, 58, 67, 81, 92].map((y, i) => (
              <i key={y} style={{ top: `${y}%`, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <Mark weight="print" className={s.heroBird} />
          <h1 id="ka-title" className={s.h1}>
            <span>Read at</span> <span>ten metres.</span> <span>Gone at</span> <span>eleven.</span>
          </h1>
          <div className={s.heroFoot}>
            <p>
              Running shoes and race kit for people who would like to be a blur, by a brand that
              refuses to be one.
            </p>
            <a className={s.btn} href="#shoe">
              See the Stoop 1
            </a>
            <a className={s.btnGhost} href="#bib">
              Make a race bib
            </a>
          </div>
        </section>

        <section className={s.shoe} id="shoe" aria-labelledby="ka-shoe">
          <h2 id="ka-shoe" className={s.h2}>
            Stoop 1
          </h2>
          <p className={s.shoeLede}>
            A racing shoe named after the dive. Tap a point to see why it is there.
          </p>
          <Shoe />
        </section>

        <section className={s.bib} id="bib" aria-labelledby="ka-bib">
          <div className={s.head}>
            <h2 id="ka-bib" className={s.h2}>
              Walk backwards from your own name
            </h2>
            <p>
              A bib is the hardest place a running brand has to work: creased, sweaty and leaving.
              Make one, then step away from it.
            </p>
          </div>
          <Bib />
        </section>

        <section className={s.mark} aria-labelledby="ka-mark">
          <div className={s.head}>
            <h2 id="ka-mark" className={s.h2}>
              One bird, four weights
            </h2>
            <p>
              Thread swells and ink spreads. So the bird is redrawn for each material instead of
              being shrunk to fit, and factories get the right drawing the first time.
            </p>
          </div>
          <Weights />
          <div className={s.sizes} role="img" aria-label="The mark at seven sizes, from a stadium banner to a lace tag">
            {[430, 250, 150, 92, 58, 36, 24].map((w, i) => (
              <div key={w} style={{ "--w": w } as React.CSSProperties}>
                <Mark weight={i > 4 ? "thread" : i > 2 ? "foil" : "print"} />
              </div>
            ))}
          </div>
        </section>

        <section className={s.paceSec} id="pace" aria-labelledby="ka-pace-h">
          <h2 id="ka-pace-h" className={s.h2}>
            How long until you are a dot?
          </h2>
          <Pace />
        </section>

        <section className={s.kit} id="kit" aria-labelledby="ka-kit">
          <div className={s.head}>
            <h2 id="ka-kit" className={s.h2}>
              Wear it where it moves
            </h2>
            <p>Four pieces for race week. The bird goes on the parts of you that people see leaving.</p>
          </div>
          <Kit />
        </section>
      </main>

      <footer className={s.footer}>
        <Mark weight="thread" className={s.footBird} />
        <div className={s.footRow}>
          <p className={s.footName}>Kestrel Athletics</p>
          <nav aria-label="Footer">
            <a href="#shoe">Stoop 1</a>
            <a href="#bib">Make a bib</a>
            <a href="#pace">Work out a pace</a>
            <a href="mailto:start@kestrelathletics.example">start@kestrelathletics.example</a>
          </nav>
          <p>Products, prices and measurements on this page are samples.</p>
        </div>
      </footer>
    </div>
  );
}
