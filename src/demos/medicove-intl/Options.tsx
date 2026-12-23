"use client";

import { useId } from "react";
import s from "./page.module.css";

export type Settings = { size: 0 | 1 | 2 | 3; contrast: boolean; still: boolean; spacing: boolean };
export const DEFAULTS: Settings = { size: 0, contrast: false, still: false, spacing: false };
const SIZES = ["Standard", "Large", "Larger", "Largest"] as const;

/** Reading options. Rendered in the header panel and in the page; both drive the same state. */
export function Options({ value, onChange }: { value: Settings; onChange: (v: Settings) => void }) {
  const id = useId();
  const toggles = [
    ["contrast", "High contrast", "Black on white, solid outlines"],
    ["spacing", "Reading spacing", "More room between lines and words"],
    ["still", "Reduce motion", "Nothing slides or fades"],
  ] as const;

  return (
    <div className={s.options}>
      <fieldset className={s.sizes}>
        <legend>Text size</legend>
        <div>
          {SIZES.map((name, i) => (
            <label key={name} style={{ "--a": 1 + i * 0.22 } as React.CSSProperties}>
              <input
                type="radio"
                name={`${id}-size`}
                checked={value.size === i}
                onChange={() => onChange({ ...value, size: i as Settings["size"] })}
              />
              <span aria-hidden="true">Aa</span>
              <em>{name}</em>
            </label>
          ))}
        </div>
      </fieldset>
      {toggles.map(([key, label, hint]) => (
        <button
          key={key}
          type="button"
          role="switch"
          aria-checked={value[key]}
          aria-describedby={`${id}-${key}`}
          aria-label={label}
          className={s.switch}
          onClick={() => onChange({ ...value, [key]: !value[key] })}
        >
          <span>
            {label}
            <small id={`${id}-${key}`}>{hint}</small>
          </span>
          <i aria-hidden="true" />
        </button>
      ))}
      <button type="button" className={s.textBtn} onClick={() => onChange(DEFAULTS)}>
        Reset reading options
      </button>
    </div>
  );
}
