"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./art";
import s from "./page.module.css";

const drawer = [
  "Payslips", "Org chart", "Tax forms", "Learning", "Shift swap", "Room booking", "Policies",
  "Team goals", "Org news", "Birthdays", "Surveys", "Benefits", "Pension", "Referrals",
  "Travel desk", "Equipment", "Parking", "Lunch menu", "Handbook", "Badges", "Reports",
  "Delegates", "Archive", "Letters", "Visas", "Feedback", "Mentors", "Settings",
];

/** The browse mode as a real drawer: shut by default, everything inside when you want it. */
export function Drawer() {
  const [open, setOpen] = useState(false);
  return (
    <div className={s.chest} data-open={open}>
      <div className={s.inside} id="tt-drawer" inert={!open}>
        <ul>
          {drawer.map((d, i) => (
            <li key={d} data-c={i % 4}>
              {d}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className={s.drawerFront} aria-expanded={open} aria-controls="tt-drawer" onClick={() => setOpen(!open)}>
        <span>Browse</span>
        <i aria-hidden="true" />
        <span>{open ? "Close the drawer" : "Open the drawer"}</span>
      </button>
    </div>
  );
}

const states = [
  { id: "ready", name: "Ready", note: "Says what it does, sits where your thumb is." },
  { id: "sending", name: "Sending", note: "Keeps its size, so nothing jumps under your finger." },
  { id: "done", name: "Done", note: "Changes word, shape and colour. Undo appears beside it." },
  { id: "offline", name: "Offline", note: "Still works. The answer goes out when the signal is back." },
] as const;
type StateId = (typeof states)[number]["id"];

/** One button, pressed for real, walking through every state the component library ships. */
export function BigButton() {
  const [at, setAt] = useState<StateId>("ready");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const go = (id: StateId) => {
    clearTimeout(timer.current);
    setAt(id);
  };
  const press = () => {
    if (at === "sending") return;
    if (at === "done") return go("ready");
    go("sending");
    timer.current = setTimeout(() => setAt("done"), 1100);
  };
  const word = { ready: "Approve", sending: "Approving", done: "Approved", offline: "Approve later" }[at];
  return (
    <div className={s.buttonDemo}>
      <div className={s.buttonStage}>
        <button type="button" className={s.mega} data-state={at} onClick={press} aria-disabled={at === "sending"}>
          {at === "sending" ? <i className={s.dots}><b /><b /><b /></i> : <Icon name={at === "offline" ? "offline" : "approve"} size={64} weight={3.4} />}
          <span aria-live="polite">{word}</span>
        </button>
      </div>
      <ul className={s.stateList}>
        {states.map((x) => (
          <li key={x.id}>
            <button type="button" aria-pressed={x.id === at} onClick={() => go(x.id)}>
              <b>{x.name}</b>
              <span>{x.note}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
