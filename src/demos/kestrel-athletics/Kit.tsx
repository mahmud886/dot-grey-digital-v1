import { MarkShape } from "./Mark";
import s from "./page.module.css";

const bird = (t: string, color: string, weight: "print" | "thread" | "foil" = "print") => (
  <g transform={t} color={color}>
    <MarkShape weight={weight} />
  </g>
);

export function Kit() {
  return (
    <ul className={s.kitGrid}>
      <li>
        <svg viewBox="0 0 520 620" aria-hidden="true">
          <path d="M150 60C160 160 90 190 82 260L70 560C180 590 340 590 450 560L438 260C430 190 360 160 370 60L322 46C318 130 202 130 198 46z" fill="#16181a" />
          <path d="M198 46C202 130 318 130 322 46L338 51C338 156 182 156 182 51z" fill="#ff4b0a" />
          <path d="M150 60C160 160 90 190 82 260L81 284C104 206 172 170 166 55zM370 60C360 160 430 190 438 260L439 284C416 206 348 170 354 55z" fill="#ff4b0a" />
          <path d="M74 470L446 360 450 560C340 590 180 590 70 560z" fill="#ff4b0a" />
          <path d="M75 440L445 330V346L75 456z" fill="#f4f3ee" />
          <path d="M120 300c10 80 4 180-14 260M396 290c-8 60 0 90 14 130" stroke="#000" strokeOpacity=".35" strokeWidth="7" fill="none" strokeLinecap="round" />
          {bird("translate(116 188) rotate(-8) scale(.94)", "#f4f3ee")}
        </svg>
        <h3>Backmarker singlet</h3>
        <p>The bird sits between the shoulder blades, where it gets seen most.</p>
        <b>£48</b>
      </li>
      <li>
        <svg viewBox="0 0 420 300" aria-hidden="true">
          <path d="M70 190C60 80 150 40 226 44C306 48 350 110 346 188z" fill="#dfff3a" />
          <path d="M70 190C60 80 150 40 226 44C190 80 176 130 178 190z" fill="#b3cf1c" />
          <path d="M60 184L346 180C390 184 414 204 412 222C330 206 220 206 70 212z" fill="#16181a" />
          <path d="M226 44v-8M226 44C262 80 276 130 274 184" stroke="#16181a" strokeOpacity=".5" strokeWidth="3" fill="none" />
          <g fill="#16181a" opacity=".35">
            {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={104 + c * 18 + r * 4} cy={96 + r * 18} r="4" />))}
          </g>
          {bird("translate(192 86) scale(.37)", "#16181a", "thread")}
        </svg>
        <h3>Tailwind cap</h3>
        <p>Thread weight, one shape and an eye.</p>
        <b>£26</b>
      </li>
      <li>
        <svg viewBox="0 0 420 380" aria-hidden="true">
          <path d="M120 20h120v170c0 30 40 60 90 82 50 20 44 78-10 78H180c-50 0-66-30-62-70z" fill="#f4f3ee" />
          <path d="M120 20h120v20H120zM120 52h120v14H120z" fill="#ff4b0a" />
          <path d="M118 236c30 0 50 20 52 54 0 30-12 48-26 54-26-14-30-40-26-74zM300 258l30 14c50 20 44 78-10 78h-24c-16-30-14-64 4-92z" fill="#ff4b0a" />
          <path d="M132 80v130M150 80v130M168 80v130M186 80v130M204 80v130M222 80v120" stroke="#16181a" strokeOpacity=".12" strokeWidth="4" />
          {bird("translate(128 108) scale(.34)", "#16181a", "foil")}
        </svg>
        <h3>Heel-strike sock</h3>
        <p>Left and right are different. The orange goes at the back.</p>
        <b>£16</b>
      </li>
      <li>
        <svg viewBox="0 0 560 360" aria-hidden="true">
          <path d="M40 130L330 60 526 120 526 280 236 344 40 280z" fill="#16181a" opacity=".25" transform="translate(8 12)" />
          <path d="M40 130L236 196V344L40 276z" fill="#b52d00" />
          <path d="M236 196L526 122V268L236 344z" fill="#ff4b0a" />
          <path d="M30 104L328 34 536 96 236 172z" fill="#ff6a30" />
          <path d="M30 104L236 172V212L30 142zM236 172L536 96V134L236 212z" fill="#16181a" />
          <g transform="matrix(.62 -.158 0 .46 272 236)" color="#16181a">
            <MarkShape weight="print" />
          </g>
          <g transform="matrix(.5 .165 0 .5 62 170)" color="#ffd3bf">
            <MarkShape weight="foil" />
          </g>
          <path d="M470 244v36M478 242v36M489 239v36M494 238v36M504 235v36" stroke="#16181a" strokeWidth="4" />
        </svg>
        <h3>The box</h3>
        <p>Comes with every pair. Fits a year of race numbers afterwards.</p>
        <b>Free</b>
      </li>
    </ul>
  );
}
