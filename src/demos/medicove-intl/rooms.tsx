import s from "./page.module.css";

const A = { className: s.room, viewBox: "0 0 360 300", "aria-hidden": true, focusable: false } as const;
const ink = "#1f3b35";

export function Entrance() {
  return (
    <svg {...A}>
      <path d="M0 0h360v300H0z" fill="#cfe0d6" />
      <circle cx="66" cy="66" r="30" fill="#f3e3b8" />
      <path d="M0 214c50-34 92-30 140-6v60H0Z" fill="#8fb1a0" />
      <path d="M150 40h210v220H150z" fill="#f7f3ec" />
      <path d="M134 34h226v18H134z" fill="#b46c52" />
      <path d="M186 92h112v168H186z" fill="#234a41" />
      <path d="M194 100h30v160h-30zM262 100h28v160h-28z" fill="#a9c9ba" />
      <path d="M224 100h38v160h-38z" fill="#f3e3b8" />
      <path d="M316 108h30v62h-30z" fill="#a9c9ba" />
      <path d="M0 260h360v40H0z" fill="#dcb8a3" />
      <path d="M0 260h360" stroke={ink} strokeWidth="4" />
      <g fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round">
        <circle cx="96" cy="232" r="27" strokeWidth="6" />
        <path d="M66 176v32h48l14 38h14M66 184l-10-4" />
      </g>
      <circle cx="132" cy="250" r="9" fill={ink} />
      <path d="M72 206c-6-50-4-78 20-78s28 24 28 50l-2 28Z" fill="#b46c52" />
      <path d="M84 204h44l10 44h16" fill="none" stroke="#54301f" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 150l14 30 28 2" fill="none" stroke="#7d4e3a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="98" cy="102" r="20" fill="#7d4e3a" />
      <path d="M76 108c-8-42 40-46 44-14-14 2-22 0-28-4-2 10-6 16-16 18Z" fill="#2a1d1b" />
    </svg>
  );
}

export function Desk() {
  return (
    <svg {...A}>
      <path d="M0 0h360v300H0z" fill="#e7c9b8" />
      <path d="M36 40h92v70H36z" fill="#f7f3ec" />
      <path d="M50 62h52M50 80h64" stroke="#b46c52" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 260h360v40H0z" fill="#8f4a35" />
      <circle cx="214" cy="90" r="22" fill="#cf9274" />
      <path d="M190 88c0-34 50-34 48 2-12 0-20-6-26-12-6 8-12 10-22 10Z" fill="#54301f" />
      <path d="M176 190c0-54 14-72 38-72s38 18 38 72Z" fill="#234a41" />
      <path d="M190 160h170v100H190z" fill="#f7f3ec" />
      <path d="M182 150h178v14H182z" fill="#234a41" />
      <path d="M98 204h92v56H98z" fill="#fbf8f2" />
      <path d="M90 194h104v12H90z" fill="#234a41" />
      <circle cx="54" cy="130" r="21" fill="#7d4e3a" />
      <path d="M30 140c-6-44 48-46 48-12-18 2-26-4-32-8 0 12-4 18-16 20Z" fill="#2a1d1b" />
      <path d="M22 300c0-96 6-136 32-136s34 40 34 136Z" fill="#5c8474" />
      <path d="M70 184l30-10 8-26M62 200l40 2 14-22" fill="none" stroke="#7d4e3a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M300 150v-26M300 124c-16-2-20-16-18-26 14 2 20 12 18 26 0-16 8-26 22-26 0 14-8 24-22 26Z" stroke="#5c8474" strokeWidth="4" fill="#5c8474" />
      <path d="M286 134h28v16h-28z" fill="#b46c52" />
    </svg>
  );
}

export function GardenRoom() {
  return (
    <svg {...A}>
      <path d="M0 0h360v300H0z" fill="#f3e6cf" />
      <path d="M40 30h200v150H40z" fill="#bcd6c8" />
      <path d="M40 150c40-40 70-20 96-34 30-16 60-10 104 10v54H40Z" fill="#6f9a86" />
      <path d="M140 30v150M40 104h200" stroke="#f7f3ec" strokeWidth="8" />
      <path d="M40 30h200v150H40z" fill="none" stroke="#f7f3ec" strokeWidth="10" />
      <path d="M0 260h360v40H0z" fill="#234a41" />
      <path d="M112 260c-6-70-2-104 34-104h30c30 0 34 30 34 104Z" fill="#b46c52" />
      <circle cx="162" cy="120" r="21" fill="#cf9274" />
      <path d="M140 118c-4-38 48-36 44 2 6 20 0 26-8 28 4-20-4-30-10-38-6 6-16 8-26 8Z" fill="#e9e6df" />
      <path d="M134 232c0-62 6-86 30-86s30 24 32 58l44 6v50" fill="#f7f3ec" />
      <path d="M196 214h46v46" fill="none" stroke="#5c8474" strokeWidth="22" strokeLinejoin="round" />
      <path d="M160 186l34 4 26-10M194 176l28-2v18l-28 4Z" fill="#234a41" stroke="#234a41" strokeWidth="3" />
      <path d="M100 216h26v44h-26zM204 226h26" fill="#8f4a35" />
      <path d="M306 260V122" stroke={ink} strokeWidth="6" />
      <path d="M278 122l12-40h34l12 40Z" fill="#d9a58f" />
      <path d="M282 260h48" stroke="#f3e3b8" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function Consulting() {
  return (
    <svg {...A}>
      <path d="M0 0h360v300H0z" fill="#9fbfb0" />
      <circle cx="180" cy="66" r="34" fill="#f7f3ec" />
      <path d="M180 46v20l14 8" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M180 32a34 34 0 0 1 29 51l-29-17Z" fill="#d9a58f" opacity=".75" />
      <path d="M0 260h360v40H0z" fill="#f0dccb" />
      <path d="M146 190h72v8h-72zM178 198h8v62h-8zM160 256h44v6h-44z" fill={ink} />
      <path d="M160 180h34v8h-34z" fill="#f7f3ec" />
      <path d="M34 152v108M34 214h66v46" fill="none" stroke="#8f4a35" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M326 152v108M326 214h-66v46" fill="none" stroke="#8f4a35" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 208c0-50 4-72 28-72s28 26 28 72Z" fill="#f3e3b8" />
      <path d="M58 206h60l6 50" fill="none" stroke="#54301f" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 160l28 24 28-2" fill="none" stroke="#cf9274" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="78" cy="106" r="21" fill="#cf9274" />
      <path d="M56 108c-6-38 46-40 44-10-14 0-22-4-26-8-2 12-8 18-18 18Z" fill="#8f4a35" />
      <path d="M316 208c0-50-4-72-28-72s-28 26-28 72Z" fill="#234a41" />
      <path d="M302 206h-60l-6 50" fill="none" stroke="#1f3b35" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M284 160l-28 22-26-10" fill="none" stroke="#7d4e3a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="282" cy="106" r="21" fill="#7d4e3a" />
      <path d="M304 108c6-38-46-40-44-10 14 0 22-4 26-8 2 12 8 18 18 18Z" fill="#2a1d1b" />
      <circle cx="302" cy="84" r="11" fill="#2a1d1b" />
    </svg>
  );
}
