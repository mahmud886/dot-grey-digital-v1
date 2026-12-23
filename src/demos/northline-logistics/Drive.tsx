"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Truck } from "./Truck";
import s from "./page.module.css";

const POSTS = [
  ["Rotterdam", 0],
  ["Utrecht", 60],
  ["Osnabrück", 265],
  ["Bremen", 385],
  ["Hamburg", 500],
] as const;

/** Hero. The truck runs along the horizon with the scroll, or under your hand. */
export function Drive() {
  const [p, setP] = useState(0);
  const outer = useRef<HTMLDivElement>(null);
  const grab = useRef<{ x: number; p: number } | null>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (still) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = outer.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const room = Math.max(el.offsetHeight - window.innerHeight, window.innerHeight * 0.5);
        if (r.bottom > 0) setP(Math.min(1, Math.max(0, -r.top / room)));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [still]);

  const km = Math.round(p * 500);
  return (
    <div className={s.hero} ref={outer} style={{ "--p": p } as React.CSSProperties}>
      <div className={s.heroStick}>
        <div className={s.heroText}>
          <h1>It gets there.</h1>
          <div className={s.heroSub}>
            <p>Northline moves full loads between nine European hubs by road, rail and sea. You get a cut-off, a day and a number. Then you get your freight.</p>
            <div>
              <a className={s.btn} href="#plan">
                Plan a route
              </a>
              <a className={s.btnLine} href="#track">
                Track a load
              </a>
            </div>
          </div>
        </div>
        <div className={s.road}>
          <div
            className={s.truckWrap}
            onPointerDown={(e) => {
              grab.current = { x: e.clientX, p };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const g = grab.current;
              if (g) setP(Math.min(1, Math.max(0, g.p + (e.clientX - g.x) / (window.innerWidth * 0.62))));
            }}
            onPointerUp={() => {
              grab.current = null;
            }}
            onPointerCancel={() => {
              grab.current = null;
            }}
          >
            <Truck className={s.truck} />
          </div>
          <div className={s.horizon}>
            <input
              type="range"
              min={0}
              max={500}
              step={5}
              value={km}
              onChange={(e) => setP(Number(e.target.value) / 500)}
              aria-label="Drive the truck from Rotterdam to Hamburg"
              aria-valuetext={`Kilometre ${km} of 500`}
            />
            <ol className={s.posts} aria-hidden="true">
              {POSTS.map(([name, at]) => (
                <li key={name} data-on={km >= at} style={{ "--at": at / 500 } as React.CSSProperties}>
                  <b>{at}</b> <span>{name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
