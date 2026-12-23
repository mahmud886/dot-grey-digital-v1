"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import s from "./page.module.css";

const COUNT = 17;
const f = (n: number) => n.toFixed(1);

/** One strand: gathered at the chopsticks, falling into the bowl. `t` seconds, `lean` -1..1. */
function strand(i: number, t: number, lean: number) {
  const u = i / (COUNT - 1) - 0.5;
  const lift = Math.sin(t * 0.9) * 16;
  const topX = 372 + u * 132;
  const topY = 164 - u * 26 + lift;
  const endX = 340 + u * 300 + Math.sin(i * 2.3) * 14;
  const wob = Math.sin(t * 1.7 + i * 0.55) * 15 + lean * 34;
  const wob2 = Math.sin(t * 1.7 + i * 0.55 - 1.1) * 21 + lean * 18;
  return `M${f(topX)} ${f(topY)}C${f(topX + u * 12 + wob * 0.5)} ${f(topY + 130)} ${f(
    endX - u * 90 + wob,
  )} ${f(390 + lift * 0.4)} ${f(endX + wob2 * 0.35)} 560`;
}

/** The short tails hanging over the back of the chopsticks. */
function tail(i: number, t: number, lean: number) {
  const u = i / (COUNT - 1) - 0.5;
  const lift = Math.sin(t * 0.9) * 16;
  const x = 372 + u * 132;
  const y = 164 - u * 26 + lift;
  const len = 58 + ((i * 37) % 50);
  const w = Math.sin(t * 2 + i) * 7 + lean * 16;
  return `M${f(x)} ${f(y)}c-4-26 14-26 12 2 ${f(-2 + w * 0.3)} ${f(len * 0.5)} ${f(w)} ${f(
    len * 0.7,
  )} ${f(4 + w)} ${f(len)}`;
}

export function HeroBowl() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const time = useRef(0.6);
  const still = reduced || paused;

  useEffect(() => {
    const el = svg.current;
    if (!el || still) return;
    const strands = Array.from(el.querySelectorAll<SVGPathElement>("[data-strand]"));
    const tails = Array.from(el.querySelectorAll<SVGPathElement>("[data-tail]"));
    const sticks = el.querySelector<SVGGElement>("[data-sticks]");
    let raf = 0;
    let last = 0;
    let target = 0;
    let lean = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      target = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / b.width));
    };
    window.addEventListener("pointermove", move, { passive: true });
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!visible) return;
      time.current += dt;
      lean += (target - lean) * 0.05;
      const t = time.current;
      strands.forEach((p) => p.setAttribute("d", strand(Number(p.dataset.strand), t, lean)));
      tails.forEach((p) => p.setAttribute("d", tail(Number(p.dataset.tail), t, lean)));
      sticks?.setAttribute("transform", `translate(0 ${f(Math.sin(t * 0.9) * 16)})`);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [still]);

  const idx = Array.from({ length: COUNT }, (_, i) => i);
  const lift0 = Math.sin(0.6 * 0.9) * 16;

  return (
    <div className={s.bowl} data-still={still || undefined}>
      <svg
        ref={svg}
        viewBox="0 0 760 860"
        role="img"
        aria-label="Chopsticks lifting a tangle of hand-pulled noodles out of a steaming bowl"
      >
        <circle className={s.sun} cx="380" cy="430" r="330" />
        <g className={s.steam} fill="none" strokeLinecap="round">
          <path d="M150 520c-60-70 50-110 0-190s40-110 6-170" />
          <path d="M624 520c60-80-46-120 4-200s-30-100 4-160" />
          <path d="M70 560c-40-50 30-80 0-140" />
          <path d="M706 540c36-50-30-80 2-140" />
        </g>

        {/* back wall of the bowl and what is in it */}
        <ellipse cx="380" cy="560" rx="318" ry="84" fill="#2a120b" />
        <ellipse cx="380" cy="566" rx="296" ry="70" fill="#8f1a0c" />
        <ellipse cx="380" cy="574" rx="280" ry="58" fill="#d9481c" />
        <g fill="none" strokeLinecap="round">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const d = `M${140 + i * 24} ${566 + (i % 3) * 14}c60 ${-46 + (i % 4) * 10} 150 ${-30 + i * 3} ${
              260 + (i % 2) * 40
            } ${8 - (i % 3) * 6}`;
            return (
              <g key={i}>
                <path d={d} stroke="#a2430c" strokeWidth="15" />
                <path d={d} stroke={i % 2 ? "#ffd98a" : "#ffe9b8"} strokeWidth="10" />
              </g>
            );
          })}
        </g>

        <g fill="none" strokeLinecap="round">
          {idx.map((i) => (
            <g key={i}>
              <path data-strand={i} d={strand(i, 0.6, 0)} stroke="#a2430c" strokeWidth="15" />
              <path
                data-strand={i}
                d={strand(i, 0.6, 0)}
                stroke={["#ffe9b8", "#ffd98a", "#fff3d2"][i % 3]}
                strokeWidth="10.5"
              />
            </g>
          ))}
        </g>

        {/* toppings around where the strands meet the broth */}
        <g>
          <path d="M96 566c10-52 92-66 130-30 14 20-2 52-40 58-46 8-88-4-90-28z" fill="#fffaf0" />
          <ellipse cx="160" cy="560" rx="38" ry="25" fill="#f79a14" />
          <ellipse cx="150" cy="552" rx="14" ry="7" fill="#ffd377" />
          <path d="M508 548c30-34 110-30 136 6 6 24-30 44-70 42-44-2-78-22-66-48z" fill="#4c170c" />
          <path d="M516 546c30-26 96-24 118 6 2 16-28 28-60 26-36-2-66-14-58-32z" fill="#93402a" />
          <path d="M536 548c24-12 56-10 78 4M540 562c18-6 40-4 54 2" stroke="#dc9270" strokeWidth="5" fill="none" />
          <path d="M452 606c20-40 80-44 112-14-24 28-84 38-112 14z" fill="#1f8f5f" />
          <path d="M462 604c30-12 60-16 92-12" stroke="#a9e3bd" strokeWidth="4" fill="none" />
          {[[262, 606], [310, 596], [406, 612], [366, 624], [230, 622]].map(([x, y], i) => (
            <g key={x} transform={`translate(${x} ${y})`} fill="none">
              <ellipse rx="15" ry="9" stroke={i % 2 ? "#d61a1a" : "#1d7a48"} strokeWidth="8" />
              <ellipse rx="10" ry="5" stroke={i % 2 ? "#ffb27a" : "#c4ea9a"} strokeWidth="3" />
            </g>
          ))}
        </g>

        {/* bowl front */}
        <path d="M62 560c0 150 112 256 232 270h172c120-14 232-120 232-270-20 106-616 106-636 0z" fill="#fff1d3" />
        <path d="M62 560c0 150 112 256 232 270h60C230 800 140 700 120 604c-34-12-54-26-58-44z" fill="#f0cf96" />
        <path d="M62 560c20 106 616 106 636 0l-2 28c-34 100-598 100-632 0z" fill="#17765b" />
        <g className={s.bowlPattern}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d="M-34 20v-40h68v30H-14V-4h24"
              transform={`translate(${170 + i * 84} ${[704, 726, 736, 736, 726, 704][i]}) rotate(${
                [14, 8, 3, -3, -8, -14][i]
              })`}
            />
          ))}
        </g>
        <path d="M286 830h188l-10 26H296z" fill="#d9ab66" />

        {/* chopsticks and the noodles folded over them */}
        <g data-sticks="" transform={`translate(0 ${f(lift0)})`}>
          <path d="M286 176L1300-199l10 22-1018 369z" fill="#2a120b" />
          <path d="M286 176L1300-199l3 7-1016 373z" fill="#7c3a22" />
        </g>
        <g fill="none" strokeLinecap="round">
          {idx.map((i) => (
            <g key={i}>
              <path data-tail={i} d={tail(i, 0.6, 0)} stroke="#a2430c" strokeWidth="14" />
              <path
                data-tail={i}
                d={tail(i, 0.6, 0)}
                stroke={["#ffd98a", "#ffe9b8", "#fff3d2"][i % 3]}
                strokeWidth="10"
              />
            </g>
          ))}
        </g>
      </svg>
      {!reduced && (
        <button type="button" className={s.pause} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {paused ? <path d="M5 3l12 7-12 7z" /> : <path d="M4 3h4v14H4zM12 3h4v14h-4z" />}
          </svg>
          {paused ? "Play" : "Pause"} animation
        </button>
      )}
    </div>
  );
}
