"use client";

import { useState } from "react";
import { MarkShape } from "./Mark";
import s from "./page.module.css";

const POINTS = [
  {
    x: 39,
    y: 21,
    name: "Collar",
    text: "Cut low at the ankle and padded only where the heel lifts. No pull tab to fold under on a fast transition.",
  },
  {
    x: 51.5,
    y: 31,
    name: "Lacing",
    text: "Six eyelets, offset towards the little toe, so pressure runs along the foot and not across the top of it.",
  },
  {
    x: 47,
    y: 58,
    name: "The mark",
    text: "Welded film in the print weight: feather gaps wide enough that the bird still reads when the shoe is moving.",
  },
  {
    x: 72,
    y: 77,
    name: "Plate",
    text: "A curved plate between two layers of foam. It stores the bend at the toe and gives it back on the way off.",
  },
  {
    x: 21,
    y: 82,
    name: "Heel",
    text: "Bevelled 12 mm further back than our trainers. It only touches when you are tired, which is when it matters.",
  },
];

const WAYS = [
  { id: "signal", name: "Signal", upper: "#ff4b0a", dark: "#b52d00", foam: "#f7f5ee", mark: "#16181a", lace: "#f7f5ee", pop: "#dfff3a" },
  { id: "volt", name: "Volt", upper: "#dfff3a", dark: "#93ab08", foam: "#f7f5ee", mark: "#16181a", lace: "#16181a", pop: "#ff4b0a" },
  { id: "chalk", name: "Chalk", upper: "#f4f2ea", dark: "#b9b6ab", foam: "#ff4b0a", mark: "#ff4b0a", lace: "#16181a", pop: "#16181a" },
];

export function Shoe() {
  const [way, setWay] = useState(0);
  const [at, setAt] = useState(2);
  const c = WAYS[way];
  const p = POINTS[at];
  const lace: [number, number, number, number][] = [
    [398, 122, 446, 92],
    [424, 146, 474, 116],
    [452, 168, 502, 138],
    [482, 188, 532, 158],
    [514, 205, 562, 176],
    [546, 220, 594, 192],
  ];
  return (
    <div className={s.shoeWrap}>
      <div className={s.shoeStage}>
        <svg viewBox="0 0 1040 500" role="img" aria-label={`Stoop 1 racing shoe in ${c.name}, side view`}>
          <defs>
            <pattern id="ka-mesh" width="13" height="11" patternUnits="userSpaceOnUse" patternTransform="skewX(-22)">
              <ellipse cx="4" cy="3" rx="2.7" ry="1.6" fill="#000" opacity=".2" />
              <ellipse cx="10.5" cy="8.5" rx="2.7" ry="1.6" fill="#000" opacity=".2" />
            </pattern>
            <clipPath id="ka-upper">
              <path d="M122 332C104 262 124 194 124 138C124 106 150 88 180 100C214 116 250 152 302 148C334 145 352 112 374 82L432 74C452 112 478 138 520 162C612 212 700 230 790 258C872 284 940 306 956 350z" />
            </clipPath>
          </defs>
          <ellipse cx="520" cy="470" rx="400" ry="13" fill="#000" opacity=".35" />

          {/* foam, plate, rubber */}
          <path
            d="M96 316C78 356 92 416 146 432L320 446C500 450 660 450 742 442C836 432 922 396 966 344C940 336 900 342 850 344C660 340 540 318 400 318C280 318 170 332 96 316z"
            fill={c.foam}
          />
          <path
            d="M96 316C78 356 92 416 146 432L320 446C500 450 660 450 742 442C836 432 922 396 966 344C900 392 780 408 640 408C440 408 200 404 96 316z"
            fill="#000"
            opacity=".12"
          />
          <path d="M150 378C300 366 400 418 560 408C720 398 820 356 930 350" fill="none" stroke={c.pop} strokeWidth="9" />
          <path d="M150 378C300 366 400 418 560 408C720 398 820 356 930 350" fill="none" stroke="#16181a" strokeWidth="2.5" />
          <g stroke="#000" strokeOpacity=".2" strokeWidth="3" fill="none">
            <path d="M118 352l58-10M126 398l70 6M214 344l64-8M230 420l84 6M640 366l70 2M600 432l90-2M760 424l60-10" />
          </g>
          <path d="M146 432L320 446C360 447 390 448 420 448L410 462C300 462 210 458 176 452C160 448 150 442 146 432z" fill="#16181a" />
          <path d="M560 450C640 450 700 447 742 442C836 432 922 396 966 344C972 380 890 440 770 456C700 464 620 464 566 463z" fill="#16181a" />
          <g stroke="#f7f5ee" strokeOpacity=".5" strokeWidth="3">
            <path d="M600 451l-6 12M640 450l-6 13M680 448l-5 14M720 445l-4 14M760 440l-2 15M800 431l2 16M840 418l6 15M880 400l9 13M916 378l11 11M200 437l-4 16M250 441l-4 17M300 445l-3 16M350 447l-3 15" />
          </g>

          {/* tongue and inside of the collar */}
          <path d="M344 156L368 44C382 32 424 32 438 46L470 150z" fill={c.dark} />
          <path d="M376 54C392 46 416 46 430 56L434 72 372 78z" fill={c.pop} />
          <path d="M180 100C214 116 250 152 302 148C334 145 352 112 374 82L352 164C300 196 224 184 176 132z" fill="#16181a" />

          {/* upper */}
          <path d="M122 332C104 262 124 194 124 138C124 106 150 88 180 100C214 116 250 152 302 148C334 145 352 112 374 82L432 74C452 112 478 138 520 162C612 212 700 230 790 258C872 284 940 306 956 350C900 358 850 350 800 346C640 336 520 322 400 322C280 322 180 342 122 332z" fill={c.upper} />
          <g clipPath="url(#ka-upper)">
            <path d="M330 90L560 160 960 280 960 360 380 330z" fill="url(#ka-mesh)" />
            <path d="M100 80L190 96C204 190 244 262 300 340L100 340z" fill={c.dark} />
            <path d="M104 270C190 276 250 300 290 340L100 340z" fill="#000" opacity=".18" />
            <path d="M826 262C796 290 796 326 812 356L970 360 960 300z" fill={c.dark} />
            <path d="M122 336C240 344 330 326 400 326C520 326 640 340 800 350L960 356 960 336C880 334 640 316 400 306C280 304 180 322 118 314z" fill="#000" opacity=".16" />
          </g>
          {/* eyestay and laces */}
          <path d="M372 88L396 80C420 124 458 152 500 174C540 196 586 210 634 222L618 244C560 232 500 208 452 180C414 158 388 126 372 88z" fill={c.dark} />
          <g strokeLinecap="round">
            {lace.map(([x1, y1, x2, y2]) => (
              <g key={x1}>
                <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#000" strokeOpacity=".3" strokeWidth="15" transform="translate(2 5)" />
                <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={c.lace} strokeWidth="11" />
                <circle cx={x1} cy={y1} r="4" fill="#16181a" />
              </g>
            ))}
            <path d="M446 92C486 54 520 70 500 92C486 106 462 98 446 92C424 62 398 62 404 84" stroke={c.lace} strokeWidth="8" fill="none" />
          </g>
          {/* seams */}
          <g fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2.5" strokeDasharray="7 5">
            <path d="M196 116C212 196 250 266 302 322M816 268C790 292 790 320 802 342" />
          </g>
          <path d="M136 122C150 108 168 106 184 116" stroke="#fff" strokeOpacity=".5" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* the bird, bent around the midfoot */}
          <g transform="translate(300 178) rotate(5) skewX(-6) scale(1.02 .74)" color={c.mark}>
            <MarkShape weight="print" />
          </g>
          <path d="M650 246C740 262 800 280 846 300" stroke="#fff" strokeOpacity=".4" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
        {POINTS.map((q, i) => (
          <button
            key={q.name}
            type="button"
            className={s.spot}
            style={{ left: `${q.x}%`, top: `${q.y}%` }}
            aria-label={q.name}
            aria-pressed={i === at}
            onClick={() => setAt(i)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className={s.shoeInfo}>
        <div className={s.spotText} aria-live="polite">
          <h3>{p.name}</h3>
          <p>{p.text}</p>
        </div>
        <fieldset className={s.ways}>
          <legend>Colour</legend>
          {WAYS.map((w, i) => (
            <label key={w.id}>
              <input type="radio" name="ka-way" checked={way === i} onChange={() => setWay(i)} />
              <i style={{ background: `linear-gradient(105deg, ${w.upper} 58%, ${w.foam} 58%)` }} aria-hidden="true" />
              {w.name}
            </label>
          ))}
        </fieldset>
        <dl className={s.spec}>
          <div>
            <dt>Weight</dt>
            <dd>198 g</dd>
          </div>
          <div>
            <dt>Drop</dt>
            <dd>7 mm</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>£165</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
