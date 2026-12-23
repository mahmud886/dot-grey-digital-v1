"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { FEELS, START as START_PLAN, type Plan } from "./routine";
import s from "./page.module.css";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t,tall,glow,patchy,late,dim,breath; uniform vec3 low,high;
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.)*.28+vn(p*4.1+19.)*.17;}
void main(){
  vec2 uv=gl_FragCoord.xy/res; float asp=res.x/res.y;
  vec2 p=vec2(uv.x*max(asp,.9),uv.y);
  vec3 top=mix(vec3(.022,.032,.115),vec3(.010,.012,.055),late);
  vec3 bot=mix(vec3(.075,.150,.265),vec3(.045,.065,.165),late);
  vec3 c=mix(bot,top,smoothstep(.05,.85,uv.y));
  vec3 a=vec3(0.);
  float side=mix(.62,mix(.34,1.,smoothstep(.2,.64,uv.x)),step(1.1,asp));
  for(int i=0;i<3;i++){
    float k=float(i),sd=k*17.3+2.;
    float bend=fbm(vec2(p.x*1.1+sd,t*.05+k));
    float x=p.x+(bend-.5)*.7;
    float base=.24+k*.14+(fbm(vec2(p.x*.8+sd*2.,t*.035))-.5)*.62+.035*sin(p.x*6.+bend*9.+t*.1);
    float d=p.y-base;
    float r=fbm(vec2(x*13.+sd,t*.16+k*3.+p.y*.5));
    float ray=.16+1.35*r*r*(.6+.8*vn(vec2(x*52.+sd,t*.35)));
    float hh=tall*(.42+1.15*r)*(1.+.35*breath);
    float edge=smoothstep(-.03,.022,d);
    float v=edge*exp(-max(d,0.)/hh);
    float rim=edge*exp(-max(d,0.)*30.)*.55;
    float gate=mix(.55,0.,patchy)+smoothstep(.34,.66,vn(vec2(p.x*1.7+sd*3.,t*.05)))*mix(.6,1.25,patchy);
    vec3 col=mix(low,high*1.15,smoothstep(.02,hh*1.15,d));
    a+=(col*v*ray+low*rim*ray)*gate*(1.-k*.22);
  }
  a*=glow*1.25*side*(1.-dim*.84)*(1.+.5*breath);
  a=a/(1.+a*.62);
  c+=a*.86+low*.035*(1.-uv.y)*glow*(1.-dim);
  c+=(h2(gl_FragCoord.xy+fract(t))-.5)/200.;
  gl_FragColor=vec4(c,1.);
}`;

const KEYS = ["tall", "glow", "patchy", "late", "dim"] as const;

function targets(plan: Plan, ahead: number) {
  const f = FEELS[plan.feel];
  return {
    tall: 0.12 + (plan.minutes / 60) * 0.24,
    glow: f.glow,
    patchy: f.patch,
    late: Math.min(1, Math.max(0, (plan.sleep - 1260) / 240)),
    dim: ahead,
    speed: f.speed * (1 - ahead * 0.8),
    low: f.low,
    high: f.high,
  };
}

/** The sky behind the first half of the page. WebGL when there is any, a CSS sky when not. */
export function Sky({ plan, ahead, running, breathRef }: { plan: Plan; ahead: number; running: boolean; breathRef: RefObject<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const goal = useRef(targets(START_PLAN, 0));
  const wake = useRef<() => void>(() => {});
  const play = useRef(running);

  useEffect(() => {
    goal.current = targets(plan, ahead);
    play.current = running;
    wake.current();
  }, [plan, ahead, running]);

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl", { antialias: false, depth: false, alpha: false, powerPreference: "low-power" });
    if (!el || !gl) return;
    const make = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(["res", "t", "breath", "low", "high", ...KEYS].map((k) => [k, gl.getUniformLocation(prog, k)]));

    const now = structuredClone(goal.current);
    let time = 40;
    let last = 0;
    let raf = 0;
    let seen = true;
    let shown = false;

    const size = () => {
      const r = el.getBoundingClientRect();
      const q = Math.min(1, 900 / Math.max(1, r.width));
      el.width = Math.max(1, Math.round(r.width * q));
      el.height = Math.max(1, Math.round(r.height * q));
      gl.viewport(0, 0, el.width, el.height);
    };
    const frame = (ms: number) => {
      raf = 0;
      if (!seen || document.hidden) return;
      if (ms - last < 30) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.06, (ms - last) / 1000);
      last = ms;
      const g = goal.current;
      // Settings ease in while the sky is moving, and apply at once while it is paused.
      const e = play.current ? 1 - Math.exp(-dt * 1.8) : 1;
      for (const k of [...KEYS, "speed"] as const) now[k] += (g[k] - now[k]) * e;
      for (const k of ["low", "high"] as const) for (let i = 0; i < 3; i++) now[k][i] += (g[k][i] - now[k][i]) * e;
      if (play.current) time += dt * now.speed * 2.2;
      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform1f(u.t, time);
      gl.uniform1f(u.breath, breathRef.current);
      gl.uniform3fv(u.low, now.low);
      gl.uniform3fv(u.high, now.high);
      for (const k of KEYS) gl.uniform1f(u[k], now[k]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!shown) {
        shown = true;
        setLive(true);
      }
      if (play.current) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    wake.current = kick;
    const ro = new ResizeObserver(() => {
      size();
      kick();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([x]) => {
      seen = x.isIntersecting;
      kick();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    const lost = (ev: Event) => {
      ev.preventDefault();
      setLive(false);
    };
    el.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      el.removeEventListener("webglcontextlost", lost);
      wake.current = () => {};
    };
  }, [breathRef]);

  const f = FEELS[plan.feel];
  const rgb = (c: number[]) => `rgb(${c.map((v) => Math.round(v * 200)).join(" ")})`;
  return (
    <div className={s.sky} aria-hidden="true" data-live={live} style={{ "--low": rgb(f.low), "--high": rgb(f.high), "--tall": plan.minutes / 60, "--dim": ahead } as React.CSSProperties}>
      <div className={s.flatSky} />
      <div className={s.flatGlow} />
      <canvas ref={canvas} />
      <div className={s.stars} />
      <svg className={s.ridge} viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M0 260V150L90 118 170 136 268 74 330 98 420 44 512 112 604 92 700 140 806 84 890 118 996 58 1090 120 1180 96 1290 134 1440 82V260Z" fill="#0d1838" />
        <path d="M268 74l62 24-30 6-26-8-34 12ZM420 44l92 68-46-14-30 8-22-20-40 10ZM996 58l94 62-52-18-34 12-20-22-46 12ZM806 84l84 34-46-6-38 10-28-10Z" fill="#1c2c57" />
        <path d="M0 260V196C120 170 230 206 360 196s210-34 340-16 220 34 360 14 250-24 380-6V260Z" fill="#070d24" />
        <g fill="#050a1c">
          {[40, 66, 96, 118, 300, 322, 352, 960, 984, 1010, 1040, 1066, 1330, 1356, 1388].map((x, i) => {
            const h = 44 + ((i * 17) % 34);
            const y = 212;
            return <path key={x} d={`M${x} ${y - h}l${h * 0.17} ${h * 0.4}h-${h * 0.07}l${h * 0.16} ${h * 0.34}h-${h * 0.08}l${h * 0.14} ${h * 0.4}h-${h * 0.64}l${h * 0.14}-${h * 0.4}h-${h * 0.08}l${h * 0.16}-${h * 0.34}h-${h * 0.07}Z`} />;
          })}
        </g>
        <path d="M1148 206v-26l26-20 26 20v26Z" fill="#040817" />
        <path d="M1166 184h14v13h-14z" fill="#ffd99a" />
        <path d="M0 260V222c200-20 420 10 640 0s520-16 800 0V260Z" fill="#050a1c" />
      </svg>
    </div>
  );
}
