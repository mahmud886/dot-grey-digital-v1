"use client";

import { useEffect, useState } from "react";
import { Clinician, Patient } from "./figures";
import s from "./page.module.css";

/** `into`: the new step this old screen ended up in. `head` carries that step's name. */
const OLD: { old: string; into?: number; head?: { title: string; body: string } }[] = [
  { old: "Create an account" },
  { old: "Department code" },
  { old: "Preferred language", into: 1, head: { title: "Language and needs", body: "How to talk, what helps" } },
  { old: "Access needs", into: 1 },
  { old: "Full name", into: 2, head: { title: "About you", body: "Name and date of birth" } },
  { old: "Date of birth", into: 2 },
  { old: "How did you hear of us?" },
  { old: "Region and referral source" },
  { old: "Reason for visit", into: 3, head: { title: "Your visit", body: "What you’d like to talk about" } },
  { old: "Baseline survey" },
  { old: "Choose a time", into: 4, head: { title: "A time that suits", body: "Pick one, and you’re booked" } },
];

export function Stack() {
  const [four, setFour] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setFour(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className={s.scene} data-four={four}>
      <div className={s.desk}>
        <Patient met={four} />
        <Clinician met={four} />
        <ol className={s.stack} aria-label={four ? "The four steps" : "The old eleven steps"}>
          {OLD.map((o, i) => (
            <li
              key={o.old}
              className={s.slab}
              data-keep={o.head ? "" : undefined}
              data-tone={o.into ?? 0}
              style={{ "--i": i, "--shift": `${[0, 7, -5, 3, -8, 5, -3, 9, -6, 2, -4][i]}px` } as React.CSSProperties}
              aria-hidden={four && !o.head ? true : undefined}
            >
              <span className={s.slabOld} aria-hidden={four && o.head ? true : undefined}>
                <b>{i + 1}</b>
                {o.old}
              </span>
              {o.head && (
                <span className={s.slabNew} aria-hidden={four ? undefined : true}>
                  <b>{o.into}</b>
                  <span>
                    <strong>{o.head.title}</strong>
                    <small>{o.head.body}</small>
                  </span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className={s.deskTop}>
        <div className={s.seg} role="group" aria-label="Compare the two versions">
          <button type="button" aria-pressed={!four} onClick={() => setFour(false)}>
            The old 11
          </button>
          <button type="button" aria-pressed={four} onClick={() => setFour(true)}>
            The new 4
          </button>
        </div>
        <p>{four ? "Four things to fill in. Now you can see each other." : "Eleven screens between a patient and a clinician."}</p>
      </div>
    </div>
  );
}
