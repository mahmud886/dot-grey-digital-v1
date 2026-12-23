"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { DishArt } from "./Dish";
import { categories, dishById, taka, type Dish } from "./menu";
import s from "./page.module.css";

const AREAS = [
  { name: "Dhanmondi", fee: 40, mins: 25 },
  { name: "Mohammadpur", fee: 50, mins: 30 },
  { name: "Gulshan", fee: 90, mins: 45 },
  { name: "Uttara", fee: 140, mins: 65 },
];
const HOUSE_DINNER = { dandan: 1, chillichicken: 1, duckbao: 1, limesoda: 2 };
const HEAT = ["No chilli", "Mild", "Hot", "Naga hot"];

type Basket = Record<string, number>;
type Mode = "delivery" | "pickup";

function Heat({ level }: { level: Dish["heat"] }) {
  return (
    <span className={s.heat}>
      {level > 0 && (
        <svg viewBox={`0 0 ${level * 16} 20`} width={level * 16} height="20" aria-hidden="true">
          {Array.from({ length: level }, (_, i) => (
            <g key={i} transform={`translate(${i * 16} 0)`}>
              <path d="M3 6c0 7 4 12 11 12-3-2-4-5-4-9 0-4-7-6-7-3z" fill="#c2141b" />
              <path d="M6 5c0-2 1-3 3-4" stroke="#17765b" strokeWidth="2" fill="none" />
            </g>
          ))}
        </svg>
      )}
      {HEAT[level]}
    </span>
  );
}

function Stepper({
  dish,
  qty,
  change,
  small,
}: {
  dish: Dish;
  qty: number;
  change: (id: string, by: number) => void;
  small?: boolean;
}) {
  if (!qty && !small) {
    return (
      <button type="button" className={s.add} onClick={() => change(dish.id, 1)}>
        Add<span className={s.sr}> {dish.name}</span>
      </button>
    );
  }
  return (
    <span className={s.stepper} role="group" aria-label={`${dish.name} quantity`}>
      <button type="button" onClick={() => change(dish.id, -1)} aria-label={`One less ${dish.name}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10" />
        </svg>
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" onClick={() => change(dish.id, 1)} aria-label={`One more ${dish.name}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10M8 3v10" />
        </svg>
      </button>
    </span>
  );
}

export function Order() {
  const [tab, setTab] = useState(0);
  const [basket, setBasket] = useState<Basket>({});
  const [mode, setMode] = useState<Mode>("delivery");
  const [area, setArea] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [bumped, setBumped] = useState<string[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const docket = useRef<HTMLDivElement>(null);

  const lines = Object.entries(basket).flatMap(([id, qty]) => {
    const dish = dishById.get(id);
    return dish && qty > 0 ? [{ dish, qty }] : [];
  });
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.dish.price, 0);
  const fee = mode === "delivery" ? AREAS[area].fee : 0;
  const mins = mode === "delivery" ? AREAS[area].mins : 20;
  const total = subtotal + fee;

  const change = (id: string, by: number) => {
    setPlaced(false);
    setBasket((b) => {
      const next = { ...b, [id]: Math.max(0, (b[id] ?? 0) + by) };
      if (!next[id]) delete next[id];
      return next;
    });
  };

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === "ArrowRight"
        ? (tab + 1) % categories.length
        : e.key === "ArrowLeft"
          ? (tab + categories.length - 1) % categories.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? categories.length - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    setTab(to);
    tabs.current[to]?.focus();
  };

  const [lead, ...rest] = categories[tab].dishes;
  const samples = [
    { no: "041", kind: "Table 6", age: 12, lines: ["dandan:2", "potsticker:1", "milktea:2"] },
    { no: "042", kind: "Delivery, Gulshan", age: 7, lines: ["chowmein:1", "chillichicken:2", "eggrice:2"] },
    { no: "043", kind: "Pick-up", age: 3, lines: ["nagabao:3"] },
  ];

  return (
    <>
      <section className={s.order} id="menu" aria-labelledby="hd-menu">
        <div className={s.menuCol}>
          <h2 id="hd-menu" className={s.h2}>
            What are you eating?
          </h2>
          <div className={s.tabs} role="tablist" aria-label="Menu" onKeyDown={onKey}>
            {categories.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`hd-tab-${c.id}`}
                aria-selected={i === tab}
                aria-controls="hd-panel"
                tabIndex={i === tab ? 0 : -1}
                onClick={() => setTab(i)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="hd-panel"
            aria-labelledby={`hd-tab-${categories[tab].id}`}
            className={s.panel}
          >
            <article className={s.lead} key={lead.id}>
              <DishArt art={lead.art} className={s.leadArt} />
              <div className={s.leadText}>
                <h3>{lead.name}</h3>
                <p>{lead.about}</p>
                <Heat level={lead.heat} />
                <div className={s.buy}>
                  <b>{taka(lead.price)}</b>
                  <Stepper dish={lead} qty={basket[lead.id] ?? 0} change={change} />
                </div>
              </div>
            </article>
            <div className={s.dishes}>
              {rest.map((d) => (
                <article className={s.dish} key={d.id}>
                  <DishArt art={d.art} className={s.dishArt} />
                  <div className={s.dishText}>
                    <h3>{d.name}</h3>
                    <p>{d.about}</p>
                    <Heat level={d.heat} />
                  </div>
                  <div className={s.buy}>
                    <b>{taka(d.price)}</b>
                    <Stepper dish={d} qty={basket[d.id] ?? 0} change={change} />
                  </div>
                </article>
              ))}
            </div>
          </div>
          {count > 0 && (
            <button
              type="button"
              className={s.peek}
              onClick={() => {
                docket.current?.scrollIntoView({ block: "start" });
                docket.current?.focus({ preventScroll: true });
              }}
            >
              <span>
                {count} {count === 1 ? "item" : "items"}
              </span>
              <span>See your order</span>
              <b>{taka(total)}</b>
            </button>
          )}
        </div>

        <div className={s.docketCol}>
          <div className={s.docket} ref={docket} tabIndex={-1} role="region" aria-label="Your order">
            {placed ? (
              <div className={s.done} role="status">
                <span className={s.stamp}>On the pass</span>
                <h3>Order 044 is with the kitchen</h3>
                <p>
                  {mode === "delivery"
                    ? `On its way to ${AREAS[area].name} in about ${mins} minutes.`
                    : `Ready at the counter in about ${mins} minutes.`}{" "}
                  {count} {count === 1 ? "item" : "items"}, {taka(total)}.
                </p>
                <p className={s.demo}>Demo only, nothing is sent.</p>
                <a className={s.place} href="#kitchen">
                  Watch it reach the kitchen
                </a>
                <button
                  type="button"
                  className={s.text}
                  onClick={() => {
                    setBasket({});
                    setPlaced(false);
                  }}
                >
                  Start a new order
                </button>
              </div>
            ) : (
              <>
                <h3>Your order</h3>
                <fieldset className={s.toggle}>
                  <legend className={s.sr}>How would you like it?</legend>
                  {(["delivery", "pickup"] as const).map((m) => (
                    <label key={m}>
                      <input
                        type="radio"
                        name="hd-mode"
                        checked={mode === m}
                        onChange={() => setMode(m)}
                      />
                      <span>{m === "delivery" ? "Delivery" : "Pick-up"}</span>
                    </label>
                  ))}
                </fieldset>
                {mode === "delivery" ? (
                  <label className={s.area}>
                    <span>Deliver to</span>
                    <select value={area} onChange={(e) => setArea(Number(e.target.value))}>
                      {AREAS.map((a, i) => (
                        <option key={a.name} value={i}>
                          {a.name}, about {a.mins} min
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <p className={s.pick}>Collect from the counter on Satmasjid Road in about 20 min.</p>
                )}
                {lines.length === 0 ? (
                  <div className={s.empty}>
                    <p>Add a dish and it prints here. Not sure where to begin?</p>
                    <button type="button" className={s.add} onClick={() => setBasket(HOUSE_DINNER)}>
                      Add dinner for two
                    </button>
                  </div>
                ) : (
                  <ul className={s.lines}>
                    {lines.map(({ dish, qty }) => (
                      <li key={dish.id}>
                        <span>
                          {dish.name}
                          <small>{taka(dish.price * qty)}</small>
                        </span>
                        <Stepper small dish={dish} qty={qty} change={change} />
                      </li>
                    ))}
                  </ul>
                )}
                <dl className={s.sums}>
                  <div>
                    <dt>Food</dt>
                    <dd>{taka(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>{mode === "delivery" ? "Our rider" : "Pick-up"}</dt>
                    <dd>{fee && count ? taka(fee) : fee ? `from ${taka(fee)}` : "Free"}</dd>
                  </div>
                  <div className={s.total} aria-live="polite">
                    <dt>Total</dt>
                    <dd>{taka(count ? total : 0)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className={s.place}
                  disabled={!count}
                  onClick={() => {
                    setPlaced(true);
                    setBumped((b) => b.filter((x) => !x.startsWith("044")));
                  }}
                >
                  Send to the kitchen
                </button>
                <p className={s.demo}>Demo only, nothing is sent.</p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className={s.kitchen} id="kitchen" aria-labelledby="hd-kitchen">
        <div className={s.kitchenHead}>
          <h2 id="hd-kitchen" className={s.h2}>
            Nobody stands between you and the wok
          </h2>
          <p>
            Your order goes to the screen above our pass, not through a delivery app. Tap a line to
            mark it cooked, the way the team does at eight on a Friday.
          </p>
        </div>
        <div className={s.rail}>
          {[
            ...samples.map((t) => ({
              no: t.no,
              kind: t.kind,
              age: `${t.age} min`,
              mine: false,
              items: t.lines.map((l) => {
                const [id, q] = l.split(":");
                return { dish: dishById.get(id)!, qty: Number(q) };
              }),
            })),
            {
              no: "044",
              kind: mode === "delivery" ? `Delivery, ${AREAS[area].name}` : "Pick-up",
              age: placed ? "Just in" : "Being written",
              mine: true,
              items: lines,
            },
          ].map((t) => (
            <article key={t.no} className={s.ticket} data-mine={t.mine || undefined} data-sent={(t.mine && placed) || undefined}>
              <header>
                <h3>{t.mine ? "Yours" : t.no}</h3>
                <span>{t.age}</span>
              </header>
              <p>{t.kind}</p>
              {t.items.length === 0 ? (
                <p className={s.ticketEmpty}>
                  Waiting for your first dish. <a href="#menu">Pick one</a>
                </p>
              ) : (
                <ul>
                  {t.items.map(({ dish, qty }) => {
                    const key = `${t.no}-${dish.id}`;
                    const off = bumped.includes(key);
                    return (
                      <li key={dish.id}>
                        <button
                          type="button"
                          aria-pressed={off}
                          onClick={() =>
                            setBumped((b) => (off ? b.filter((x) => x !== key) : [...b, key]))
                          }
                        >
                          <b>{qty}</b>
                          <span>
                            {dish.name}
                            <small>{off ? "Cooked" : dish.station}</small>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
