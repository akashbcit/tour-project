/**
 * Banner animations (pure CSS + inline SVG — no extra dependencies).
 * Each banner gets its own effect. Positions are generated from a deterministic
 * hash so server and client render identical markup (no hydration warnings).
 * All keyframes live in app/globals.css (search for "BANNER FX").
 */
import type { CSSProperties, ReactNode } from "react";

export type BannerEffect =
  | "home" | "snow" | "leaves" | "fireflies" | "birds"
  | "boat" | "road" | "mist" | "plane" | "diyas";

const rnd = (i: number, s = 1) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const rg = (i: number, s: number, a: number, b: number) => Number((a + rnd(i, s) * (b - a)).toFixed(2));
const v = (o: Record<string, string | number>) => o as CSSProperties;
const many = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ───────────── Kashmiri shikara (houseboat-style canopy boat) ───────────── */
function Shikara() {
  const fringe = many(15).map(i => <circle key={i} cx={98 + i * 12} cy={63} r={5} fill="#FFF3E0" />);
  const boat: ReactNode = <>
    {/* hull */}
    <path d="M8 72 Q30 94 70 98 L290 98 Q330 94 352 68 Q348 100 322 114 Q290 120 180 120 Q70 120 38 114 Q12 100 8 72 Z" fill="#4a2f20" />
    <path d="M8 72 Q30 94 70 98 L290 98 Q330 94 352 68" fill="none" stroke="#d9b273" strokeWidth="3" strokeLinecap="round" />
    <path d="M30 106 Q180 114 330 104" fill="none" stroke="#FF6B35" strokeWidth="3" opacity=".85" />
    {/* cushions */}
    <rect x="128" y="84" width="104" height="14" rx="6" fill="#ffd8a8" />
    <rect x="132" y="70" width="96" height="16" rx="7" fill="#c0392b" />
    {/* posts */}
    <rect x="104" y="54" width="4" height="44" fill="#d9b273" />
    <rect x="252" y="54" width="4" height="44" fill="#d9b273" />
    {/* curtains */}
    <path d="M108 60 L128 60 L124 98 L108 98 Z" fill="#f7e3c0" opacity=".92" />
    <path d="M252 60 L232 60 L236 98 L252 98 Z" fill="#f7e3c0" opacity=".92" />
    {/* canopy roof */}
    <path d="M90 54 Q180 28 270 54 L270 62 Q180 40 90 62 Z" fill="#FF6B35" />
    <path d="M90 54 Q180 28 270 54" fill="none" stroke="#ffd2bd" strokeWidth="2" />
    {fringe}
    <path d="M180 34 L180 18" stroke="#d9b273" strokeWidth="2" />
    <path d="M180 18 L198 23 L180 28 Z" fill="#FF6B35" className="fx-flag" />
    {/* boatman */}
    <g transform="translate(24 0)">
      <rect x="293" y="58" width="22" height="42" rx="8" fill="#2f6d6a" />
      <circle cx="304" cy="48" r="8" fill="#d9a27a" />
      <path d="M295 46 Q304 33 313 46 Z" fill="#efe3cc" />
      <g className="fx-paddle">
        <path d="M308 66 L340 124" stroke="#8a5a3b" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="342" cy="128" rx="5" ry="9" transform="rotate(-27 342 128)" fill="#d9b273" />
      </g>
    </g>
  </>;
  return <svg viewBox="0 0 380 210" className="block h-auto w-full" fill="none">
    <g>{boat}</g>
    <g transform="translate(0 236) scale(1 -1)" opacity=".16">{boat}</g>
    {[0, 1.1, 2.2].map(d => <ellipse key={d} cx="185" cy="120" rx="150" ry="7" stroke="#fff" strokeOpacity=".5" className="fx-ripple" style={{ animationDelay: `${d}s` }} />)}
  </svg>;
}

function Boat({ width = 300, bottom = "14%", duration = 75, delay = 18 }: { width?: number; bottom?: string; duration?: number; delay?: number }) {
  return <div className="fx-boat" style={v({ bottom, "--bw": `min(${width}px, 62vw)`, "--bd": `${duration}s`, "--bdl": `-${delay}s` })}><div><Shikara /></div></div>;
}

function Waves() {
  return <div className="fx-waves"><span /><span /></div>;
}

/* ───────────── Snowfall ───────────── */
function Snow({ count = 70 }: { count?: number }) {
  return <>{many(count).map(i => {
    const size = rg(i, 1, 2, 7);
    return <span key={i} className="fx-snow" style={v({
      left: `${rg(i, 2, 0, 100)}%`, width: size, height: size, opacity: rg(i, 3, .35, .95),
      animationDuration: `${rg(i, 4, 9, 20)}s`, animationDelay: `-${rg(i, 5, 0, 20)}s`, "--drift": `${rg(i, 6, 20, 90)}px`,
      filter: size > 5 ? "blur(1px)" : "none",
    })} />;
  })}</>;
}

/* ───────────── Falling chinar leaves ───────────── */
const leafColors = ["#FF6B35", "#E8501A", "#F59E0B", "#C2410C", "#B91C1C"];
function Leaves({ count = 22 }: { count?: number }) {
  return <>{many(count).map(i => {
    const size = rg(i, 1, 16, 32);
    return <span key={i} className="fx-leaf" style={v({
      left: `${rg(i, 2, 0, 100)}%`, width: size, height: size, animationDuration: `${rg(i, 3, 10, 22)}s`,
      animationDelay: `-${rg(i, 4, 0, 22)}s`, "--drift": `${rg(i, 5, -120, 120)}px`, "--sp": `${rg(i, 6, 3, 7)}s`,
    })}>
      <svg viewBox="0 0 24 26" className="fx-leaf-spin" style={{ animationDuration: `${rg(i, 6, 3, 7)}s` }}>
        <path d="M12 1 L14.6 8 L21.5 6.6 L17.4 12.4 L23 16 L15.6 16.6 L12.8 22 L12 25 L11.2 22 L8.4 16.6 L1 16 L6.6 12.4 L2.5 6.6 L9.4 8 Z" fill={leafColors[i % leafColors.length]} opacity=".92" />
        <path d="M12 6 L12 24" stroke="#7c2d12" strokeWidth=".8" opacity=".5" />
      </svg>
    </span>;
  })}</>;
}

/* ───────────── Fireflies ───────────── */
function Fireflies({ count = 30 }: { count?: number }) {
  return <>{many(count).map(i => {
    const s = rg(i, 1, 3, 6);
    return <span key={i} className="fx-firefly" style={v({
      left: `${rg(i, 2, 2, 98)}%`, top: `${rg(i, 3, 18, 92)}%`, width: s, height: s,
      "--dx": `${rg(i, 4, -90, 90)}px`, "--dy": `${rg(i, 5, -70, 70)}px`,
      "--d": `${rg(i, 6, 8, 18)}s`, "--b": `${rg(i, 7, 2, 5)}s`, "--dl": `-${rg(i, 8, 0, 12)}s`,
    })} />;
  })}</>;
}

/* ───────────── Birds in V formation ───────────── */
function Bird() {
  return <svg viewBox="0 0 40 20" className="fx-bird"><path d="M2 12 Q10 0 20 11 Q30 0 38 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
const formation = [[0, 0, 1], [-30, -14, .85], [-30, 14, .85], [-60, -28, .7], [-60, 28, .7]];
function Birds({ flocks = 3 }: { flocks?: number }) {
  return <>{many(flocks).map(f => <div key={f} className="fx-flock" style={v({
    top: `${rg(f, 1, 8, 38)}%`, "--fd": `${rg(f, 2, 26, 42)}s`, "--fdl": `-${rg(f, 3, 0, 30)}s`, "--rise": `${rg(f, 4, -50, 30)}px`,
  })}>
    {formation.map(([x, y, s], k) => <span key={k} style={{ transform: `translate(${x}px,${y}px) scale(${s})`, animationDelay: `-${k * .12}s` }}><Bird /></span>)}
  </div>)}</>;
}

/* ───────────── Drifting mist + golden dust ───────────── */
function Mist() {
  return <>
    {many(5).map(i => <span key={i} className="fx-mist" style={v({
      bottom: `${rg(i, 1, -5, 45)}%`, width: `${rg(i, 2, 55, 90)}%`, left: `${rg(i, 3, -20, 40)}%`,
      "--md": `${rg(i, 4, 38, 70)}s`, "--mdl": `-${rg(i, 5, 0, 40)}s`, opacity: rg(i, 6, .5, 1),
    })} />)}
    {many(22).map(i => <span key={`m${i}`} className="fx-ember" style={v({
      left: `${rg(i, 7, 0, 100)}%`, "--e": `${rg(i, 8, 12, 26)}s`, "--edl": `-${rg(i, 9, 0, 26)}s`, "--drift": `${rg(i, 10, -40, 40)}px`,
      width: rg(i, 11, 2, 4), height: rg(i, 11, 2, 4),
    })} />)}
  </>;
}

/* ───────────── Paper plane ───────────── */
function Plane() {
  return <>
    <Mist />
    <div className="fx-plane"><svg viewBox="0 0 130 44" fill="none">
      <path d="M2 38 Q40 34 74 24" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
      <path d="M74 24 L124 6 L94 34 Z" fill="#fff" />
      <path d="M94 34 L89 24 L124 6 Z" fill="#FFC9B0" />
    </svg></div>
  </>;
}

/* ───────────── Floating diyas on water ───────────── */
function Diyas({ count = 9 }: { count?: number }) {
  return <>
    {many(count).map(i => {
      const s = rg(i, 1, 22, 40);
      return <span key={i} className="fx-diya-track" style={v({
        bottom: `${rg(i, 2, 10, 120)}px`, "--s": `${s}px`, "--dd": `${rg(i, 3, 55, 100)}s`, "--ddl": `-${rg(i, 4, 0, 90)}s`,
      })}>
        <span className="fx-diya"><i className="fx-flame" style={{ animationDelay: `-${rg(i, 5, 0, 2)}s` }} /><b className="fx-bowl" /><u className="fx-diya-glow" /></span>
      </span>;
    })}
    {many(24).map(i => <span key={`e${i}`} className="fx-ember fx-ember-warm" style={v({
      left: `${rg(i, 7, 0, 100)}%`, "--e": `${rg(i, 8, 9, 20)}s`, "--edl": `-${rg(i, 9, 0, 20)}s`, "--drift": `${rg(i, 10, -50, 50)}px`,
      width: rg(i, 11, 2, 5), height: rg(i, 11, 2, 5),
    })} />)}
  </>;
}

/* ───────────── Road + travelling van (fleet) ───────────── */
function Van() {
  return <svg viewBox="0 0 340 90" className="block h-auto w-full" fill="none">
    <path d="M214 56 L336 36 L336 82 Z" fill="#fff" fillOpacity=".09" />
    <path d="M10 66 L10 30 Q10 22 18 22 L150 22 Q166 22 176 38 L204 48 Q214 50 214 58 L214 66 Z" fill="#f4f6f8" />
    <path d="M10 56 L214 56 L214 66 L10 66 Z" fill="#FF6B35" />
    {[22, 62, 102].map(x => <rect key={x} x={x} y="30" width="30" height="18" rx="3" fill="#0c2032" opacity=".85" />)}
    <path d="M142 30 L156 30 Q164 32 170 42 L142 42 Z" fill="#0c2032" opacity=".85" />
    <rect x="206" y="50" width="8" height="5" rx="2" fill="#ffe27a" />
    {[56, 170].map(cx => <g key={cx}>
      <circle cx={cx} cy="68" r="11" fill="#10161d" />
      <g className="fx-wheel" style={{ transformOrigin: `${cx}px 68px` }}>
        <circle cx={cx} cy="68" r="6" fill="#aab4bd" />
        <path d={`M${cx - 6} 68 H${cx + 6} M${cx} 62 V74`} stroke="#10161d" strokeWidth="1.6" />
      </g>
    </g>)}
  </svg>;
}
function Road() {
  return <>
    <div className="fx-road"><span /></div>
    <div className="fx-van"><div><Van /></div></div>
  </>;
}

/* ───────────── Entry point ───────────── */
export function BannerFX({ effect }: { effect: BannerEffect }) {
  let inner: ReactNode = null;
  switch (effect) {
    case "home": inner = <Boat width={400} bottom="clamp(120px, 16%, 190px)" duration={80} delay={20} />; break;
    case "snow": inner = <Snow />; break;
    case "leaves": inner = <Leaves />; break;
    case "fireflies": inner = <Fireflies />; break;
    case "birds": inner = <><Mist /><Birds /></>; break;
    case "boat": inner = <><Waves /><Boat width={320} bottom="30px" duration={60} delay={14} /></>; break;
    case "road": inner = <Road />; break;
    case "mist": inner = <Mist />; break;
    case "plane": inner = <Plane />; break;
    case "diyas": inner = <Diyas />; break;
  }
  return <div className="fx-layer" aria-hidden="true">{inner}</div>;
}
