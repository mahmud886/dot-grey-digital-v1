import s from "./page.module.css";

/** The patient, on the left of the desk, looking right. */
export function Patient({ met }: { met: boolean }) {
  return (
    <svg viewBox="0 0 300 420" className={s.person} data-side="left" data-met={met} aria-hidden="true" focusable="false">
      <path d="M-20 420C-14 318 34 268 120 262c86 4 128 62 134 158Z" fill="#c4826a" />
      <path d="M-20 416h274v220H-20z" fill="#c4826a" />
      <path d="M92 214h62v52c-14 26-48 26-62 0Z" fill="#b97a5c" />
      <path d="M78 262c22 34 72 36 94 2l22 10c-22 52-108 54-138-4Z" fill="#f2dfd2" />
      <g className={s.head}>
        <path d="M62 150c-14-72 28-112 76-110 54 2 78 40 70 88-6 40-120 96-146 22Z" fill="#e9e6df" />
        <circle cx="62" cy="78" r="30" fill="#e9e6df" />
        <path d="M80 140c0-44 24-66 58-66s58 26 58 72c0 48-24 82-56 82-36 0-60-38-60-88Z" fill="#cf9274" />
        <path d="M78 146c2-46 30-62 60-60 24 2 46 12 58 34-4-46-26-66-60-66-42 0-66 38-58 92Z" fill="#f4f2ec" />
        <path d="M84 146c-12-6-20 2-18 14s12 20 22 14Z" fill="#c08264" />
        <g fill="none" stroke="#3a2a24" strokeWidth="4" strokeLinecap="round">
          <circle cx="136" cy="146" r="17" />
          <circle cx="180" cy="146" r="15" />
          <path d="M153 144h12M119 144l-30 2" />
        </g>
        <g fill="#3a2a24">
          <ellipse cx="141" cy="147" rx="4.5" ry="5.5" />
          <ellipse cx="184" cy="147" rx="4.5" ry="5.5" />
        </g>
        <path d="M163 156c8 12 8 18-4 20" fill="none" stroke="#9a5f45" strokeWidth="4" strokeLinecap="round" />
        <path className={s.flat} d="M144 198h28" fill="none" stroke="#6b3526" strokeWidth="5" strokeLinecap="round" />
        <path className={s.smile} d="M138 192c10 14 28 14 38-1" fill="none" stroke="#6b3526" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M44 420c-2-62 24-84 60-62l84 50" fill="none" stroke="#b06f58" strokeWidth="46" strokeLinecap="round" />
      <path d="M176 402c22 0 50 0 62 10v12h-64Z" fill="#cf9274" />
    </svg>
  );
}

/** The clinician, on the right, looking left. */
export function Clinician({ met }: { met: boolean }) {
  return (
    <svg viewBox="0 0 300 420" className={s.person} data-side="right" data-met={met} aria-hidden="true" focusable="false">
      <g className={s.wave}>
        <path d="M250 400c26-40 30-86 14-142" fill="none" stroke="#2f5f54" strokeWidth="44" strokeLinecap="round" />
        <path d="M244 236c-10-26-8-52 6-56 10-2 12 8 12 18 2-18 24-18 24 2 10 14 6 40-6 48Z" fill="#6f4433" />
      </g>
      <path d="M42 420c6-98 48-150 132-158 88 6 132 64 134 158Z" fill="#234a41" />
      <path d="M42 416h266v220H42z" fill="#234a41" />
      <path d="M148 212h60v54c-14 26-46 26-60 0Z" fill="#5d3728" />
      <path d="M136 264l40 62 44-62 18 8-62 100-58-102Z" fill="#a9c3b5" />
      <g className={s.head}>
        <path d="M104 116c0-60 38-88 84-84 52 4 74 48 62 98-8 34-22 54-34 60L112 150Z" fill="#2a1d1b" />
        <circle cx="232" cy="46" r="32" fill="#2a1d1b" />
        <path d="M104 144c0-46 26-68 60-68s58 24 58 70c0 50-26 84-60 84s-58-36-58-86Z" fill="#7d4e3a" />
        <path d="M100 132c8-40 34-60 66-60 34 0 58 24 58 66-18-6-36-20-46-40-18 20-46 32-78 34Z" fill="#2a1d1b" />
        <path d="M218 146c12-6 20 2 18 14s-12 20-22 14Z" fill="#6f4433" />
        <g fill="#1d1413">
          <ellipse cx="122" cy="152" rx="5" ry="6" />
          <ellipse cx="164" cy="152" rx="5" ry="6" />
        </g>
        <path d="M112 134c6-5 14-5 19-1M154 133c7-5 16-4 21 1" fill="none" stroke="#1d1413" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M140 156c-8 12-9 19 4 21" fill="none" stroke="#54301f" strokeWidth="4" strokeLinecap="round" />
        <path className={s.flat} d="M132 200h26" fill="none" stroke="#f0d9cd" strokeWidth="5" strokeLinecap="round" />
        <path className={s.smile} d="M126 194c8 16 30 17 40 1Z" fill="#fbf3ee" stroke="#fbf3ee" strokeWidth="4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
