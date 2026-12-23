"use client";

import { useRef, useState } from "react";
import { Face, Icon, type Look } from "./art";
import s from "./proto.module.css";

type Kind = "Leave" | "Expense" | "Overtime";
type Request = { id: string; who: string; first: string; look: Look; kind: Kind; what: string; when: string; note: string; flag?: string };

const queue: Request[] = [
  {
    id: "maya", who: "Maya Lindqvist", first: "Maya", kind: "Leave", what: "Thu 12 and Fri 13 June", when: "2 days", note: "Nobody else is off. 11 days left this year.",
    look: { bg: "#bfe5f3", skin: "#f3c9a5", hair: "#a5402a", top: "#f4502f", style: "bob" },
  },
  {
    id: "tomasz", who: "Tomasz Bielak", first: "Tomasz", kind: "Expense", what: "Client lunch, Fern & Barrel", when: "$84.20", note: "Under the $100 lunch limit. Receipt matches.",
    look: { bg: "#ffd65c", skin: "#eab68d", hair: "#3a1020", top: "#2e7f9f", style: "crop" },
  },
  {
    id: "priya", who: "Priya Raman", first: "Priya", kind: "Overtime", what: "Saturday stock count", when: "3 hours", note: "Takes her week to 41 hours. The cap is 45.",
    look: { bg: "#ffc3b3", skin: "#b9764a", hair: "#2b0c18", top: "#ffd65c", style: "bun" },
  },
  {
    id: "lena", who: "Lena Fischer", first: "Lena", kind: "Expense", what: "Train and hotel, trade fair", when: "$412.00", note: "The travel limit is $350.", flag: "$62 over the limit",
    look: { bg: "#c9ead0", skin: "#f6d2b5", hair: "#d99a2b", top: "#3a1020", style: "long" },
  },
  {
    id: "kofi", who: "Kofi Mensah", first: "Kofi", kind: "Leave", what: "Mon 23 to Fri 27 June", when: "5 days", note: "Maya and Sam are in all week.",
    look: { bg: "#ffd65c", skin: "#7d4a2c", hair: "#22090f", top: "#0b7a50", style: "curls" },
  },
  {
    id: "sam", who: "Sam Okafor", first: "Sam", kind: "Overtime", what: "Late delivery, Tuesday", when: "1.5 hours", note: "Takes the week to 39 hours. The cap is 45.",
    look: { bg: "#bfe5f3", skin: "#945a35", hair: "#f4502f", top: "#fffdf8", style: "cap" },
  },
];

type Tab = "approve" | "status" | "submit";
type Verdict = "approved" | "declined";
type Mine = { id: number; kind: Kind; what: string; step: 1 | 2 | 3 };

function Context({ r }: { r: Request }) {
  if (r.kind === "Leave") {
    const off = r.id === "maya" ? [3, 4] : [0, 1, 2, 3, 4];
    return (
      <div className={s.cal} aria-hidden="true">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
          <span key={d} data-off={off.includes(i)}>
            {d}
            <b>{(r.id === "maya" ? 9 : 23) + i}</b>
          </span>
        ))}
      </div>
    );
  }
  if (r.kind === "Expense") {
    const rows = r.id === "tomasz" ? [["2 set lunches", "58.00"], ["Coffee", "9.20"], ["Service", "17.00"]] : [["Return train", "148.00"], ["Hotel, 2 nights", "264.00"]];
    return (
      <div className={s.receipt} aria-hidden="true">
        {rows.map(([a, b]) => (
          <span key={a}>
            {a}
            <b>{b}</b>
          </span>
        ))}
      </div>
    );
  }
  const [base, add] = r.id === "priya" ? [38, 3] : [37.5, 1.5];
  return (
    <div className={s.hours} aria-hidden="true">
      <div>
        <i style={{ width: `${(base / 48) * 100}%` }} />
        <i data-add style={{ width: `${(add / 48) * 100}%` }} />
        <u style={{ left: `${(45 / 48) * 100}%` }} />
      </div>
      <span>
        {base} h <b>+{add} h</b>
        <em>45 h cap</em>
      </span>
    </div>
  );
}

function Status({ mine }: { mine: Mine[] }) {
  return (
    <div className={s.screen}>
      <h3 className={s.title}>Your requests</h3>
      <ul className={s.mine}>
        {mine.map((m) => (
          <li key={m.id}>
            <b>{m.what}</b>
            <span>{m.kind}</span>
            <div className={s.steps} data-step={m.step} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span>{m.step === 1 ? "Sent, not opened yet" : m.step === 2 ? "Opened by Ingrid at 9:12" : "Approved by Ingrid"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Submit({ onSend }: { onSend: (kind: Kind, what: string) => void }) {
  const [kind, setKind] = useState<Kind>("Leave");
  const [n, setN] = useState(1);
  const unit = { Leave: n === 1 ? "day" : "days", Expense: "dollars", Overtime: n === 1 ? "hour" : "hours" }[kind];
  const amount = kind === "Expense" ? n * 10 : n;
  const what = kind === "Expense" ? `$${amount} expense` : `${amount} ${unit} ${kind === "Leave" ? "off" : "overtime"}`;
  return (
    <form
      className={s.screen}
      onSubmit={(e) => {
        e.preventDefault();
        onSend(kind, what);
      }}
    >
      <h3 className={s.title}>Ask for something</h3>
      <div className={s.kinds} role="group" aria-label="Type of request">
        {(["Leave", "Expense", "Overtime"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className={s.stepper}>
        <button type="button" aria-label="Less" disabled={n === 1} onClick={() => setN(n - 1)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <output aria-live="polite">
          <b>{amount}</b> {unit}
        </output>
        <button type="button" aria-label="More" disabled={n === 20} onClick={() => setN(n + 1)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
        </button>
      </div>
      <button type="submit" className={s.send}>
        Send to Ingrid
      </button>
      <p className={s.small}>Demo only, nothing is sent.</p>
    </form>
  );
}

export function Prototype({ children }: { children: React.ReactNode }) {
  const [tab, setTab] = useState<Tab>("approve");
  const [done, setDone] = useState<{ id: string; verdict: Verdict }[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [taps, setTaps] = useState(0);
  const [undoable, setUndoable] = useState(false);
  const [mine, setMine] = useState<Mine[]>([
    { id: 1, kind: "Leave", what: "3 days off, 7 to 9 July", step: 2 },
    { id: 2, kind: "Expense", what: "$36 taxi, May", step: 3 },
  ]);
  const phone = useRef<HTMLDivElement>(null);

  const left = queue.filter((r) => !done.some((d) => d.id === r.id));
  const current = left.find((r) => r.id === open);
  const last = done[done.length - 1];
  const lastReq = last && queue.find((r) => r.id === last.id);
  const old = done.length * 4;

  const focusOn = (sel: string) =>
    requestAnimationFrame(() => phone.current?.querySelector<HTMLElement>(sel)?.focus({ preventScroll: true }));

  const openOne = (id: string) => {
    setOpen(id);
    setTaps(taps + 1);
    setUndoable(false);
    focusOn("[data-approve]");
  };
  const back = () => {
    setOpen(null);
    setTaps(taps + 1);
    focusOn("[data-row]");
  };
  const decide = (verdict: Verdict) => {
    if (!current) return;
    setDone([...done, { id: current.id, verdict }]);
    setOpen(null);
    setTaps(taps + 1);
    setUndoable(true);
    focusOn(left.length > 1 ? "[data-row]" : "[data-again]");
  };
  const undo = () => {
    setDone(done.slice(0, -1));
    setTaps(Math.max(0, taps - 2));
    setUndoable(false);
    focusOn("[data-row]");
  };
  const reset = () => {
    setDone([]);
    setTaps(0);
    setUndoable(false);
    focusOn("[data-row]");
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (tab !== "approve" || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (current && (k === "a" || k === "d")) {
      e.preventDefault();
      decide(k === "a" ? "approved" : "declined");
    } else if (current && k === "escape") back();
    else if (!current && k === "u" && undoable) undo();
    else if (!current && (k === "arrowdown" || k === "arrowup")) {
      const rows = [...(phone.current?.querySelectorAll<HTMLElement>("[data-row]") ?? [])];
      const i = rows.indexOf(document.activeElement as HTMLElement);
      const next = rows[Math.max(0, Math.min(rows.length - 1, i + (k === "arrowdown" ? 1 : -1)))];
      if (next) {
        e.preventDefault();
        next.focus();
      }
    }
  };

  return (
    <div className={s.stage}>
      <div className={s.copy}>{children}</div>

      <div className={s.phone} ref={phone} onKeyDown={onKey} role="group" aria-label="Twotap, working prototype">
        <div className={s.glass}>
          <div className={s.bar} aria-hidden="true">
            <span>9:41</span>
            <i />
            <svg viewBox="0 0 40 14" width="40" height="14">
              <path d="M1 12h2V9H1zM5 12h2V7H5zM9 12h2V4H9zM13 12h2V1h-2z" fill="currentColor" />
              <rect x="20" y="2" width="16" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.500" />
              <rect x="22" y="4" width="9" height="6" rx="1.500" fill="currentColor" />
              <path d="M38 5.500v3" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" />
            </svg>
          </div>

          <div className={s.view}>
            {tab === "status" && <Status mine={mine} />}
            {tab === "submit" && (
              <Submit
                onSend={(kind, what) => {
                  setMine([{ id: mine.length + 1, kind, what, step: 1 }, ...mine]);
                  setTab("status");
                }}
              />
            )}
            {tab === "approve" && current && (
              <div className={`${s.screen} ${s.detail}`} key={current.id}>
                <button type="button" className={s.back} onClick={back}>
                  <Icon name="back" size={22} />
                  Queue
                </button>
                <div className={s.who}>
                  <Face look={current.look} size={64} />
                  <div>
                    <b>{current.who}</b>
                    <span>{current.kind}</span>
                  </div>
                </div>
                <p className={s.big}>{current.when}</p>
                <p className={s.what}>{current.what}</p>
                <Context r={current} />
                {current.flag && (
                  <p className={s.flag}>
                    <Icon name="alert" size={18} weight={3.2} />
                    {current.flag}
                  </p>
                )}
                <p className={s.note}>{current.note}</p>
                <div className={s.verbs}>
                  <button type="button" className={s.no} onClick={() => decide("declined")}>
                    <Icon name="decline" />
                    Decline
                  </button>
                  <button type="button" className={s.yes} data-approve onClick={() => decide("approved")}>
                    <Icon name="approve" />
                    Approve
                  </button>
                </div>
              </div>
            )}
            {tab === "approve" && !current && left.length > 0 && (
              <div className={s.screen}>
                <h3 className={s.title}>{left.length === 1 ? "1 person is waiting" : `${left.length} people are waiting`}</h3>
                <ul className={s.queue}>
                  {left.map((r) => (
                    <li key={r.id}>
                      <button type="button" data-row onClick={() => openOne(r.id)}>
                        <Face look={r.look} />
                        <span>
                          <b>{r.first}</b>
                          {r.kind}, {r.when}
                        </span>
                        {r.flag && (
                          <i className={s.dot}>
                            <Icon name="alert" size={14} weight={3.6} />
                            <span className={s.sr}>{r.flag}</span>
                          </i>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tab === "approve" && left.length === 0 && (
              <div className={`${s.screen} ${s.empty}`}>
                <svg viewBox="0 0 240 170" aria-hidden="true">
                  <circle cx="176" cy="46" r="28" fill="#ffd65c" />
                  <path d="M0 150c40-16 80-16 120-6s80 6 120-4v30H0Z" fill="#c9ead0" />
                  <path d="M38 150V62M202 146V62" stroke="#3a1020" strokeWidth="7" strokeLinecap="round" />
                  <path d="M38 74c30 62 134 62 164 0-22 24-142 24-164 0Z" fill="#f4502f" />
                  <path d="M38 74c30 62 134 62 164 0" fill="none" stroke="#3a1020" strokeWidth="3" />
                  <circle cx="82" cy="86" r="12" fill="#eab68d" />
                  <path d="M71 83c2-13 21-12 22 1-7 0-12-1-14-4Z" fill="#3a1020" />
                  <path d="M94 94c18 10 44 12 64 0" stroke="#2e7f9f" strokeWidth="13" strokeLinecap="round" fill="none" />
                </svg>
                <h3 className={s.title}>Everyone has an answer</h3>
                <p>New requests land here. Until one does, there is nothing to look at.</p>
                <button type="button" className={s.again} data-again onClick={reset}>
                  Bring the queue back
                </button>
              </div>
            )}
          </div>

          {tab === "approve" && !current && undoable && lastReq && (
            <div className={s.toast} key={done.length}>
              <span data-v={last.verdict}>
                <Icon name={last.verdict === "approved" ? "approve" : "decline"} size={16} weight={3.4} />
              </span>
              {lastReq.first} {last.verdict}
              <button type="button" onClick={undo}>
                <Icon name="undo" size={18} />
                Undo
              </button>
            </div>
          )}

          <div className={s.tabs} role="group" aria-label="App sections">
            {(["approve", "status", "submit"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => {
                  setTab(t);
                  setOpen(null);
                }}
              >
                <Icon name={t} />
                {t === "approve" ? "Approve" : t === "status" ? "Status" : "Submit"}
                {t === "approve" && left.length > 0 && <i>{left.length}</i>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className={s.sr} aria-live="polite">
        {undoable && lastReq ? `${lastReq.first} ${last.verdict}. ${left.length} left.` : ""}
      </p>

      <div className={s.counter}>
        <div className={s.score}>
          <b>{taps}</b>
          <span>{taps === 1 ? "tap" : "taps"} so far</span>
        </div>
        <div className={s.score} data-old>
          <b>{old}</b>
          <span>the old way</span>
        </div>
        <ol className={s.log} aria-hidden="true">
          {queue.map((r, i) => {
            const d = done[i];
            const name = d && queue.find((q) => q.id === d.id)?.first;
            return (
              <li key={r.id} data-on={!!d}>
                <span>{name ?? ""}</span>
                <i data-new /><i data-new /><i /><i />
              </li>
            );
          })}
        </ol>
        <p>
          {done.length === 0
            ? "Pick anyone in the queue, then answer. Each filled dot is a tap you made; each ring is one you did not."
            : old > taps
              ? `${old - taps} taps saved on ${done.length} ${done.length === 1 ? "request" : "requests"}.`
              : "Looking around counts too. Answer one more."}
        </p>
        <p className={s.keys}>
          On a keyboard: <kbd>Enter</kbd> opens, <kbd>A</kbd> approves, <kbd>D</kbd> declines, <kbd>U</kbd> undoes.
        </p>
      </div>
    </div>
  );
}
