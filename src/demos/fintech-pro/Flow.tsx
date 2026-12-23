"use client";

import { useState } from "react";
import { money, type Slice } from "./data";
import { useWidth } from "./useWidth";
import s from "./dash.module.css";

type Node = Slice & { y: number; h: number; hubY: number };

/** Height the column needs before any spare room is shared out. */
const need = (slices: Slice[], total: number, inner: number, minStep: number) =>
  slices.reduce((n, it) => n + Math.max((it.value / total) * inner + 10, minStep), 0);

function stack(slices: Slice[], total: number, inner: number, minStep: number, height: number): Node[] {
  // Nodes keep their true height; the gaps stretch so every label has room.
  const scale = inner / total;
  const hubTop = (height - inner) / 2;
  const out: Node[] = [];
  let hub = hubTop;
  let y = 0;
  for (const it of slices) {
    const h = Math.max(it.value * scale, 1.5);
    out.push({ ...it, y, h, hubY: hub });
    hub += it.value * scale;
    y += Math.max(h + 10, minStep);
  }
  const last = out[out.length - 1];
  const used = last.y + Math.max(last.h, minStep - 10);
  const spare = Math.max(0, height - used);
  const extra = out.length > 1 ? Math.min(spare / (out.length - 1), 22) : 0;
  const top = (spare - extra * (out.length - 1)) / 2;
  return out.map((n, i) => ({ ...n, y: n.y + top + extra * i }));
}

/** On phones a long merchant name takes two lines. */
function lines(name: string, wrap: boolean) {
  const cut = name.lastIndexOf(" ", 15);
  return wrap && name.length > 16 && cut > 0 ? [name.slice(0, cut), name.slice(cut + 1)] : [name];
}

function ribbon(x0: number, y0: number, h0: number, x1: number, y1: number, h1: number) {
  const c = (x1 - x0) * 0.5;
  return `M${x0} ${y0}C${x0 + c} ${y0} ${x1 - c} ${y1} ${x1} ${y1}V${y1 + h1}C${x1 - c} ${y1 + h1} ${x0 + c} ${y0 + h0} ${x0} ${y0 + h0}Z`;
}

export function Flow({
  left,
  right,
  hub,
  lit,
  label,
  onPick,
}: {
  left: Slice[];
  right: Slice[];
  hub: string;
  /** The node that is lit when nobody is pointing at anything. */
  lit?: string;
  label: string;
  onPick?: (id: string) => void;
}) {
  const [ref, w] = useWidth<HTMLDivElement>(1180);
  const [hover, setHover] = useState<string | null>(null);
  const compact = w < 640;
  const total = right.reduce((n, r) => n + r.value, 0);
  const inner = compact ? 270 : 330;
  const stepL = compact ? 58 : 62;
  const stepR = compact ? 52 : 47;
  const H = Math.max(compact ? 470 : 440, need(left, total, inner, stepL), need(right, total, inner, stepR));
  const L = stack(left, total, inner, stepL, H);
  const R = stack(right, total, inner, stepR, H);
  const hubTop = (H - inner) / 2;
  const bar = compact ? 6 : 10;
  const labelW = compact ? 138 : 230;
  const xR = w - labelW;
  const xHub = compact ? Math.round(xR * 0.5) : Math.round(xR * 0.46);
  const active = hover ?? lit;
  const cls = (id: string) => (id === active ? s.ribbonLit : id === "left" ? s.ribbonLeft : s.ribbon);

  return (
    <div ref={ref} className={s.flow}>
      <svg viewBox={`0 0 ${w} ${H}`} width="100%" role="group" aria-label={label} className={s.flowSvg}>
        {L.map((n) => (
          <g key={n.id} onPointerEnter={() => setHover(n.id)} onPointerLeave={() => setHover(null)}>
            <path className={cls(n.id)} d={ribbon(bar, n.y, n.h, xHub, n.hubY, n.h)} />
            <rect className={n.id === active ? s.nodeLit : s.node} x={0} y={n.y} width={bar} height={n.h} rx={2} />
            <text className={s.flowName} x={bar + 10} y={n.h > 44 ? n.y + n.h / 2 - 3 : n.y + n.h + 17}>
              {n.name}
              <tspan className={s.flowValue} x={n.h > 44 ? bar + 10 : undefined} dx={n.h > 44 ? 0 : 7} dy={n.h > 44 ? 19 : 0}>
                {money(n.value)}
              </tspan>
            </text>
          </g>
        ))}
        {R.map((n) => {
          const pickable = !!onPick && n.id !== "left";
          const cy = n.y + n.h / 2;
          const words = lines(n.name, compact);
          return (
            <g
              key={n.id}
              className={pickable ? s.pick : undefined}
              role={pickable ? "button" : undefined}
              tabIndex={pickable ? 0 : undefined}
              aria-label={pickable ? `${n.name}, ${money(n.value)}. Open the breakdown` : undefined}
              onPointerEnter={() => setHover(n.id)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              onClick={() => pickable && onPick(n.id)}
              onKeyDown={(e) => {
                if (pickable && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onPick(n.id);
                }
              }}
            >
              <path className={cls(n.id)} d={ribbon(xHub + bar, n.hubY, n.h, xR, n.y, n.h)} />
              <rect className={s.hit} x={xR} y={cy - 23} width={labelW} height={46} rx={6} />
              <rect className={n.id === active ? s.nodeLit : s.node} x={xR} y={n.y} width={bar} height={n.h} rx={2} />
              <text className={n.id === active ? s.flowNameLit : s.flowName} x={xR + bar + 12} y={cy - 2 - (words.length - 1) * 9}>
                {words[0]}
                {words[1] && (
                  <tspan x={xR + bar + 12} dy={17}>
                    {words[1]}
                  </tspan>
                )}
                <tspan className={s.flowValue} x={xR + bar + 12} dy={18}>
                  {money(n.value)}
                  {compact ? "" : `, ${Math.round((n.value / total) * 100)}%`}
                </tspan>
              </text>
            </g>
          );
        })}
        <rect className={s.hub} x={xHub} y={hubTop} width={bar} height={inner} rx={3} />
        {R.filter((n) => n.id === active).map((n) => (
          <rect key={n.id} className={s.nodeLit} x={xHub} y={n.hubY} width={bar} height={n.h} />
        ))}
        <text className={s.hubName} x={xHub + bar / 2} y={hubTop - 32} textAnchor="middle">
          {hub}
          <tspan className={s.hubValue} x={xHub + bar / 2} dy={20}>
            {money(total)}
          </tspan>
        </text>
      </svg>
    </div>
  );
}
