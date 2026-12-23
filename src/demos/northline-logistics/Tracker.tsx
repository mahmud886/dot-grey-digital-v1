"use client";

import { useId, useState } from "react";
import { HUBS, LOADS, MODE_NAME, type Load } from "./network";
import s from "./page.module.css";

export function Tracker() {
  const id = useId();
  const [text, setText] = useState(LOADS[0].ref);
  const [load, setLoad] = useState<Load | null>(LOADS[0]);
  const [missed, setMissed] = useState("");

  const find = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    const hit = LOADS.find((l) => l.ref.endsWith(digits) && digits.length === 5);
    setLoad(hit ?? null);
    setMissed(hit ? "" : raw.trim());
    if (hit) setText(hit.ref);
  };

  return (
    <div className={s.tracker}>
      <form
        className={s.trackForm}
        onSubmit={(e) => {
          e.preventDefault();
          find(text);
        }}
      >
        <label htmlFor={`${id}-ref`}>Load number</label>
        <div className={s.trackRow}>
          <input id={`${id}-ref`} value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck={false} aria-invalid={load ? undefined : true} aria-describedby={`${id}-msg`} />
          <button type="submit" className={s.btn}>
            Track
          </button>
        </div>
        <div className={s.samples}>
          <span id={`${id}-msg`}>Demo only, nothing is sent. Try a sample:</span>
          {LOADS.map((l) => (
            <button
              key={l.ref}
              type="button"
              aria-pressed={load?.ref === l.ref}
              onClick={() => {
                setText(l.ref);
                find(l.ref);
              }}
            >
              {l.ref}
            </button>
          ))}
        </div>
      </form>

      <div aria-live="polite">
        {load ? (
          <div className={s.load}>
            <p className={s.state}>{load.state}</p>
            <p className={s.stateNote}>{load.note}</p>
            <div className={s.run} style={{ "--at": load.at } as React.CSSProperties}>
              <span>{HUBS[load.from].name}</span>
              <i aria-hidden="true">
                <b />
              </i>
              <span>{HUBS[load.to].name}</span>
            </div>
            <div className={s.loadGrid}>
              <dl>
                <div>
                  <dt>Load</dt>
                  <dd>{load.goods}</dd>
                </div>
                <div>
                  <dt>Going by</dt>
                  <dd>{MODE_NAME[load.mode]}</dd>
                </div>
              </dl>
              <ol>
                {load.events.map(([t, what, where]) => (
                  <li key={t}>
                    <time>{t}</time>
                    <b>{what}</b>
                    <span>{where}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className={s.load}>
            <p className={s.state}>{missed ? `We can’t find ${missed}` : "Enter a load number"}</p>
            <p className={s.stateNote}>Load numbers are five digits, like 48210. You’ll find yours at the top right of the consignment note.</p>
          </div>
        )}
      </div>
    </div>
  );
}
