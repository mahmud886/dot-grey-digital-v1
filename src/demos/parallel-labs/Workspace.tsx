"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import s from "./space.module.css";

type Pane = "notes" | "sources" | "canvas";
type Phase = "working" | "away" | "back" | "resumed";
type Change = { id: string; pane: Pane; target: string; who: string; when: string; text: string };

const changes: Change[] = [
  { id: "c1", pane: "notes", target: "n-mean", who: "Tobias", when: "Wed 09:20", text: "The mean difference is now 1.4 °C. You were writing with 1.8." },
  { id: "c2", pane: "notes", target: "n-ask", who: "Ines", when: "Wed 11:05", text: "Answered your question about 02:00." },
  { id: "c3", pane: "notes", target: "n-four", who: "Ines", when: "Thu 08:10", text: "Added the readings from night four." },
  { id: "c4", pane: "sources", target: "s-canopy", who: "Tobias", when: "Thu 10:30", text: "Replaced the canopy survey with the 2024 edition." },
  { id: "c5", pane: "canvas", target: "k-wind", who: "Ines", when: "Thu 14:45", text: "Added a card: wind, not shade?" },
];

const START = "The curve flattens after 02:00. If the trees were doing the cooling, the gap should keep growing until dawn, so perhaps";

type Card = { id: string; text: string; x: number; y: number };
const cards: Card[] = [
  { id: "k-q", text: "Do street trees cool a road at night?", x: 5, y: 5 },
  { id: "k-shade", text: "Less heat stored by day", x: 50, y: 25 },
  { id: "k-evap", text: "Leaves stop evaporating after dark", x: 4, y: 43 },
  { id: "k-flat", text: "Flat after 02:00", x: 52, y: 58 },
];
const wind: Card = { id: "k-wind", text: "Wind, not shade?", x: 9, y: 77 };
const links = [["k-q", "k-shade"], ["k-q", "k-evap"], ["k-shade", "k-flat"], ["k-evap", "k-flat"]];

const panes: { id: Pane; name: string }[] = [
  { id: "notes", name: "Notes" },
  { id: "sources", name: "Sources" },
  { id: "canvas", name: "Canvas" },
];

export function Workspace() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("working");
  const [pane, setPane] = useState<Pane>("notes");
  const [seen, setSeen] = useState<string[]>([]);
  const [draft, setDraft] = useState(START);
  const [caret, setCaret] = useState(START.length);
  const [place, setPlace] = useState<{ pane: Pane; id: string; text: string }>({ pane: "notes", id: "n-draft", text: "" });
  const [arrived, setArrived] = useState(0);
  const [flash, setFlash] = useState("");
  const [pos, setPos] = useState<Card[]>(cards);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);
  useEffect(() => () => clearInterval(timer.current), []);

  const after = phase === "back" || phase === "resumed";
  const board = after ? (pos.some((c) => c.id === wind.id) ? pos : [...pos, wind]) : pos;
  const isNew = (target: string) => after && changes.some((c) => c.target === target && !seen.includes(c.id));
  const unread = changes.length - seen.length;

  const come = () => {
    clearInterval(timer.current);
    setPhase("back");
    setSeen([]);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-continue]")?.focus({ preventScroll: true }));
  };
  const leave = () => {
    clearInterval(timer.current);
    setArrived(0);
    setFlash("");
    setPhase("away");
    if (reduced) {
      setArrived(changes.length);
      timer.current = setInterval(come, 1200);
      return;
    }
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      if (n > changes.length + 1) come();
      else setArrived(Math.min(n, changes.length));
    }, 560);
  };

  /** Shows the pane, scrolls only inside it, and puts focus on the exact thing. */
  const jump = (to: Pane, id: string, resume = false) => {
    setPane(to);
    setFlash(id);
    setPhase("resumed");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = root.current?.querySelector<HTMLElement>(`[data-id="${id}"]`);
        const scroller = el?.closest<HTMLElement>("[data-scroll]");
        if (!el || !scroller) return;
        const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
        scroller.scrollTo({ top: top - 90, behavior: reduced ? "auto" : "smooth" });
        el.focus({ preventScroll: true });
        if (resume && el instanceof HTMLTextAreaElement) el.setSelectionRange(caret, caret);
      }),
    );
  };
  const read = (c: Change) => {
    setSeen((list) => (list.includes(c.id) ? list : [...list, c.id]));
    jump(c.pane, c.target);
  };
  const again = () => {
    setPhase("working");
    setSeen([]);
    setFlash("");
    setPos(cards);
  };

  const mark = (p: Pane, id: string, text: string) => ({
    "data-id": id,
    "data-new": isNew(id) || undefined,
    "data-flash": flash === id || undefined,
    "data-place": place.id === id || undefined,
    onFocus: () => {
      if (!after || phase === "resumed") setPlace({ pane: p, id, text });
    },
  });

  const move = (id: string, x: number, y: number) =>
    setPos(board.map((c) => (c.id === id ? { ...c, x: Math.max(0, Math.min(52, x)), y: Math.max(0, Math.min(86, y)) } : c)));
  const at = (id: string) => board.find((c) => c.id === id);

  const stopped = place.id === "n-draft" ? draft.slice(Math.max(0, caret - 74), caret) : place.text;
  const where = { notes: "in Notes", sources: "in Sources", canvas: "on the canvas" }[place.pane];

  return (
    <div className={s.space} ref={root} data-phase={phase}>
      <div className={s.top}>
        <h3>Marl Street, night cooling</h3>
        <span className={s.clock}>{after ? "Thu 12 June, 16:00" : "Tue 10 June, 17:00"}</span>
        {after ? (
          <button type="button" className={s.leave} onClick={again}>
            Start over
          </button>
        ) : (
          <button type="button" className={s.leave} disabled={phase === "away"} onClick={leave}>
            Leave for two days
          </button>
        )}
      </div>

      <div className={s.switcher} role="group" aria-label="Pane">
        {panes.map((p) => {
          const n = after ? changes.filter((c) => c.pane === p.id && !seen.includes(c.id)).length : 0;
          return (
            <button key={p.id} type="button" aria-pressed={pane === p.id} onClick={() => setPane(p.id)}>
              {p.name}
              {n > 0 && <mark>{n} new</mark>}
            </button>
          );
        })}
      </div>

      <div className={s.panes} inert={phase === "away" || phase === "back"}>
        <section className={s.pane} data-on={pane === "sources"} aria-label="Sources">
          <h4>Sources</h4>
          <div className={s.scroll} data-scroll>
            {[
              { id: "s-canopy", t: after ? "City canopy survey, 2024 edition" : "City canopy survey, 2019 edition", d: after ? "41 trees on Marl Street, up from 36" : "36 trees on Marl Street" },
              { id: "s-asphalt", t: "Heat stored in asphalt", d: "Tables 3 and 4 used in Notes" },
              { id: "s-sensor", t: "Sensor sheet, model T4", d: "Accurate to 0.2 °C" },
              { id: "s-weather", t: "Airfield weather, June", d: "Hourly wind and cloud" },
              { id: "s-interview", t: "Talk with the night cleaners", d: "“The far end is always warmer.”" },
            ].map((x) => (
              <button key={x.id} type="button" className={s.source} {...mark("sources", x.id, x.t)}>
                <b>{x.t}</b>
                <span>{x.d}</span>
              </button>
            ))}
          </div>
        </section>

        <section className={`${s.pane} ${s.notes}`} data-on={pane === "notes"} aria-label="Notes">
          <h4>Notes</h4>
          <div className={s.scroll} data-scroll>
            <p tabIndex={0} {...mark("notes", "n-why", "Two halves of the same road, one planted, one bare.")}>
              Two halves of the same road, one planted, one bare. Six sensors at knee height. We read them hourly from 21:00 to
              05:00, on clear nights only.
            </p>
            <p tabIndex={0} {...mark("notes", "n-mean", "The planted half is cooler on every night so far.")}>
              The planted half is cooler on every night so far. Mean difference{" "}
              {after ? (
                <>
                  <del>1.8 °C</del> <ins>1.4 °C</ins>
                </>
              ) : (
                <b>1.8 °C</b>
              )}
              , largest just after sunset.
            </p>
            <figure tabIndex={0} {...mark("notes", "n-chart", "The chart of the gap by hour")}>
              <svg viewBox="0 0 424 130" role="img" aria-label="The gap between the two halves falls from sunset and flattens after 02:00.">
                {[20, 55, 90].map((y) => (
                  <path key={y} d={`M30 ${y}H396`} stroke="#c3d5d1" />
                ))}
                <path d="M34 24 80 34l46 14 46 15 46 13 46 5 46 1 46-1 40 1" fill="none" stroke="#17212b" strokeWidth="2.500" />
                {[34, 80, 126, 172, 218, 264, 310, 356, 396].map((x, i) => (
                  <circle key={x} cx={x} cy={[24, 34, 48, 63, 76, 81, 82, 81, 82][i]} r="3.500" fill="#17212b" />
                ))}
                {["21", "23", "01", "03", "05"].map((h, i) => (
                  <text key={h} x={34 + i * 90.500} y="118" textAnchor="middle" fontSize="13" fill="#17212b">{h}:00</text>
                ))}
                <text x="24" y="24" textAnchor="end" fontSize="13" fill="#17212b">3</text>
                <text x="24" y="94" textAnchor="end" fontSize="13" fill="#17212b">1</text>
              </svg>
              <figcaption>Gap between the two halves, °C</figcaption>
            </figure>
            <div tabIndex={0} className={s.ask} {...mark("notes", "n-ask", "Is the 02:00 reading taken before or after the street is washed?")}>
              <p>Is the 02:00 reading taken before or after the street is washed?</p>
              {after && (
                <p className={s.reply}>
                  <b>Ines</b> After. They wash at 01:30, both halves.
                </p>
              )}
            </div>
            <label className={s.draftLabel} htmlFor="pl-draft">
              Your draft. Type in it, or click anywhere to change your place.
            </label>
            <textarea
              id="pl-draft"
              rows={5}
              value={draft}
              spellCheck={false}
              onChange={(e) => {
                setDraft(e.target.value);
                setCaret(e.target.selectionStart);
              }}
              onSelect={(e) => setCaret(e.currentTarget.selectionStart)}
              {...mark("notes", "n-draft", "")}
            />
            {after && (
              <p tabIndex={0} {...mark("notes", "n-four", "Night four")}>
                <b>Night four.</b> 14 readings, clear sky, light wind from the west until 02:00 and then still. Gap at dawn 0.9 °C.
              </p>
            )}
            <p tabIndex={0} {...mark("notes", "n-next", "Next: borrow a wind meter.")}>
              Next: borrow a wind meter, and move sensor C back to the south kerb.
            </p>
          </div>
        </section>

        <section className={s.pane} data-on={pane === "canvas"} aria-label="Canvas">
          <h4>Canvas</h4>
          <div className={`${s.scroll} ${s.board}`} data-scroll data-clip>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {[...links, ...(after ? [["k-wind", "k-flat"]] : [])].map(([a, b]) => {
                const p = at(a);
                const q = at(b);
                return p && q && <line key={a + b} x1={p.x + 23} y1={p.y + 6} x2={q.x + 23} y2={q.y + 6} vectorEffect="non-scaling-stroke" />;
              })}
            </svg>
            {board.map((c) => (
              <button
                key={c.id}
                type="button"
                className={s.card}
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                aria-describedby="pl-hint"
                {...mark("canvas", c.id, c.text)}
                onPointerDown={(e) => {
                  const b = e.currentTarget.getBoundingClientRect();
                  drag.current = { id: c.id, dx: e.clientX - b.left, dy: e.clientY - b.top };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const d = drag.current;
                  const area = e.currentTarget.parentElement?.getBoundingClientRect();
                  if (d?.id === c.id && area)
                    move(c.id, ((e.clientX - d.dx - area.left) / area.width) * 100, ((e.clientY - d.dy - area.top) / area.height) * 100);
                }}
                onPointerUp={() => {
                  drag.current = null;
                }}
                onPointerCancel={() => {
                  drag.current = null;
                }}
                onKeyDown={(e) => {
                  const step = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
                  if (step) {
                    e.preventDefault();
                    move(c.id, c.x + step[0], c.y + step[1]);
                  }
                }}
              >
                {c.text}
              </button>
            ))}
            <p className={s.hint} id="pl-hint">
              Drag a card, or move it with the arrow keys.
            </p>
          </div>
        </section>
      </div>

      {phase === "away" && (
        <div className={s.away}>
          <p className={s.awayTitle}>You are away</p>
          <ol>
            {changes.map((c, i) => (
              <li key={c.id} data-in={i < arrived}>
                <span>{c.when}</span>
                {c.who}
              </li>
            ))}
          </ol>
          <button type="button" onClick={come}>
            Come back now
          </button>
        </div>
      )}

      {phase === "back" && (
        <div className={s.welcome} role="dialog" aria-labelledby="pl-welcome">
          <div className={s.resume}>
            <h3 id="pl-welcome">Welcome back. It has been two days.</h3>
            <p className={s.stopped}>You stopped {where}, at:</p>
            <blockquote>
              {place.id === "n-draft" && caret > 74 && "… "}
              <mark>{stopped || "The top of your draft"}</mark>
              <i aria-hidden="true" />
            </blockquote>
            <button type="button" className={s.primary} data-continue onClick={() => jump(place.pane, place.id, true)}>
              Continue there
            </button>
          </div>
          <div className={s.changed}>
            <h4>Five things changed</h4>
            <ul>
              {changes.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => read(c)}>
                    <span>{c.text}</span>
                    <small>
                      {c.who}, {c.when}
                    </small>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {phase === "resumed" && (
        <div className={s.strip}>
          <span aria-live="polite">{unread ? `${unread} of 5 changes unread` : "You are up to date"}</span>
          {unread > 0 && (
            <button type="button" onClick={() => read(changes.filter((c) => !seen.includes(c.id))[0])}>
              Next change
            </button>
          )}
          <button type="button" onClick={() => jump("notes", "n-draft", true)}>
            Back to my sentence
          </button>
        </div>
      )}
      {(phase === "working" || phase === "away") && (
        <div className={s.strip}>
          <span>
            Your place: {place.id === "n-draft" ? "your draft" : `“${place.text.slice(0, 44)}${place.text.length > 44 ? "…" : ""}”`}, {where}
          </span>
        </div>
      )}
    </div>
  );
}
