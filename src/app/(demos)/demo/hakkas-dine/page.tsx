import type { Metadata } from "next";
import { Hind_Siliguri, Londrina_Solid } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Booking } from "@/demos/hakkas-dine/Booking";
import { HeroBowl } from "@/demos/hakkas-dine/HeroBowl";
import { Order } from "@/demos/hakkas-dine/Order";
import { Pull } from "@/demos/hakkas-dine/Pull";
import { Street } from "@/demos/hakkas-dine/Street";
import s from "@/demos/hakkas-dine/page.module.css";

const display = Londrina_Solid({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--hd-display",
});
const body = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--hd-body",
});

export const metadata: Metadata = {
  title: { absolute: "Hakka's Dine — concept by DotGrey Digital" },
  description:
    "Concept site for Hakka's Dine, a Hakka-Chinese restaurant in Dhaka that takes its own table bookings and delivery orders.",
};

export default function HakkasDinePage() {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <DemoBar slug="hakkas-dine" />

        <header className={s.header}>
          <a className={s.logo} href="#top" aria-label="Hakka's Dine, top of page">
            <span>Hakka&rsquo;s</span>
            <span>Dine</span>
          </a>
          <nav className={s.nav} aria-label="Main">
            <a href="#menu">Menu</a>
            <a href="#pull">Our noodles</a>
            <a href="#visit">Visit</a>
            <a className={s.navBook} href="#book">
              Book a table
            </a>
          </nav>
        </header>

      <main className={s.main}>
        <div className={s.heroWrap}>
        <section className={s.hero} id="top" aria-labelledby="hd-title">
          <div className={s.heroCopy}>
            <h1 id="hd-title" className={s.h1}>
              <span>Pulled</span> <span>by hand,</span> <span>sent by us.</span>
            </h1>
            <p className={s.heroText}>
              Hakka-Chinese cooking on Satmasjid Road. Order for tonight or hold a table, both from
              this page and both straight to our kitchen.
            </p>
            <div className={s.heroCtas}>
              <a className={s.btnGold} href="#menu">
                Start an order
              </a>
              <a className={s.btnLine} href="#book">
                Book a table
              </a>
            </div>
          </div>
          <HeroBowl />
        </section>
      </div>

        <Order />
        <Pull />

        <section className={s.route} aria-labelledby="hd-route">
          <div className={s.routeCopy}>
            <h2 id="hd-route" className={s.h2}>
              A long way to come for dinner
            </h2>
            <p>
              Hakka means guest family. Hakka cooks carried their woks from southern China to
              Kolkata, met green chilli, and built a kitchen that belongs to both places. Dhaka took
              one bite and asked for more heat.
            </p>
          </div>
          <ol className={s.routeStops}>
            <li>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path d="M34 44h52l8 58a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#2a120b" />
                <path d="M30 26h60l-4 18H34z" fill="#c2141b" />
                <path d="M31 72h58l3 24H28z" fill="#ffefcf" />
                <path d="M40 84h40M46 90h28" stroke="#c2141b" strokeWidth="4" />
                <path d="M44 26c0-10 32-10 32 0" fill="none" stroke="#2a120b" strokeWidth="5" />
              </svg>
              <h3>Meizhou</h3>
              <p>Soy, ginger, preserved greens, and noodles worked by hand.</p>
            </li>
            <li>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path
                  d="M18 34c20 46 48 66 86 62-30 20-86 0-94-50-2-10 4-18 8-12z"
                  fill="#17765b"
                />
                <path d="M22 44c18 34 42 48 68 50" stroke="#7fd3b3" strokeWidth="4" fill="none" />
                <path
                  d="M20 38c-6-8-2-18 8-24"
                  stroke="#2a120b"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <h3>Kolkata</h3>
              <p>Green chilli, coriander and gravy. Chilli chicken is born.</p>
            </li>
            <li>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path
                  d="M60 8c8 24 36 34 36 66a36 36 0 0 1-72 0c0-18 12-24 14-40 10 6 12 14 12 20 8-10 12-26 10-46z"
                  fill="#c2141b"
                />
                <path
                  d="M61 56c4 12 17 18 17 34a18 18 0 0 1-36 0c0-10 6-12 8-20 5 4 6 8 6 10 4-6 6-14 5-24z"
                  fill="#f7a61c"
                />
              </svg>
              <h3>Dhaka</h3>
              <p>Naga in the oil, lime on the side, and a rickshaw waiting outside.</p>
            </li>
          </ol>
        </section>

        <Booking />

        <section className={s.visit} id="visit" aria-labelledby="hd-visit">
          <div className={s.visitCopy}>
            <h2 id="hd-visit" className={s.h2}>
              Follow the lanterns
            </h2>
            <dl className={s.visitFacts}>
              <div>
                <dt>Find us</dt>
                <dd>Satmasjid Road, Dhanmondi, Dhaka</dd>
              </div>
              <div>
                <dt>Kitchen open</dt>
                <dd>Noon to 11 pm, every day. Friday from 2 pm.</dd>
              </div>
              <div>
                <dt>Write to us</dt>
                <dd>
                  <a href="mailto:table@hakkasdine.example">table@hakkasdine.example</a>
                </dd>
              </div>
            </dl>
          </div>
          <Street />
        </section>
      </main>

      <footer className={s.footer}>
        <p className={s.footerMark}>Hakka&rsquo;s Dine</p>
        <nav aria-label="Footer">
          <a href="#menu">Order</a>
          <a href="#book">Book a table</a>
          <a href="#top">Back to top</a>
        </nav>
        <p>Prices include VAT. Menu, prices and tables on this page are samples.</p>
      </footer>
    </div>
  );
}
