import { useEffect, useMemo, useState } from "react";

// V142 — LO SFONDO VIVO DEL FORNO. Dietro a tutto il sito, leggero e lento, sempre a tema panificio. Cambia da solo:
// ogni 40 secondi una scena (il grano, la farina, il forno, il lievito) e, con l'ora del giorno, la luce
// (alba, giorno, sera, notte del fornaio). Solo CSS (transform e opacity): niente immagini da scaricare, niente dati.
// Chi ha chiesto al telefono «riduci il movimento» vede lo sfondo fermo. Si spegne con localStorage.mikilab_sfondo = "off".

const SCENE = ["grano", "farina", "forno", "lievito"];
const LUCE = {
  alba: ["rgba(255,196,140,.30)", "rgba(255,232,190,.26)"],
  giorno: ["rgba(232,201,119,.24)", "rgba(255,244,220,.30)"],
  sera: ["rgba(214,110,50,.26)", "rgba(201,162,74,.24)"],
  notte: ["rgba(120,70,40,.30)", "rgba(201,120,50,.22)"],
};
function fase(h) { return h >= 5 && h < 9 ? "alba" : h >= 9 && h < 17 ? "giorno" : h >= 17 && h < 21 ? "sera" : "notte"; }

// Numeri pseudo-casuali fissi (stesso disegno a ogni apertura, nessun salto)
function rnd(i, k) { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }

const CSS = `
.mk-sf{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.mk-sf-luce{position:absolute;width:70vmax;height:70vmax;border-radius:50%;filter:blur(60px);animation:mkSfDrift 38s ease-in-out infinite alternate}
.mk-sf-scena{position:absolute;inset:0;opacity:0;transition:opacity 3.5s ease}
.mk-sf-scena.on{opacity:1}
.mk-sf-dot{position:absolute;border-radius:50%;background:rgba(255,250,240,.9);box-shadow:0 0 6px rgba(255,250,240,.6);animation:mkSfFloat linear infinite}
.dark .mk-sf-dot{background:rgba(255,245,225,.75)}
.dark .mk-sf-luce{filter:blur(50px) brightness(1.5) saturate(1.3)}
.mk-sf-brace{position:absolute;bottom:-10px;border-radius:50%;background:radial-gradient(circle,#ffd27a 0%,#ff8a2b 55%,rgba(255,80,20,0) 70%);animation:mkSfRise ease-in infinite}
.mk-sf-bolla{position:absolute;bottom:-40px;border-radius:50%;border:2px solid rgba(201,162,74,.45);background:rgba(255,248,232,.12);animation:mkSfBubble ease-in-out infinite}
.mk-sf-spiga{position:absolute;bottom:-6px;transform-origin:50% 100%;animation:mkSfSway ease-in-out infinite alternate;opacity:.22}
.dark .mk-sf-spiga{opacity:.16}
.mk-sf-bagliore{position:absolute;left:-10%;right:-10%;bottom:-30vh;height:60vh;background:radial-gradient(ellipse at 50% 100%,rgba(255,120,40,.28),rgba(255,120,40,0) 70%);animation:mkSfPulse 6s ease-in-out infinite alternate}
@keyframes mkSfDrift{0%{transform:translate(-10%,-6%) scale(1)}100%{transform:translate(12%,8%) scale(1.15)}}
@keyframes mkSfFloat{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}90%{opacity:.7}100%{transform:translate(var(--dx),-110vh);opacity:0}}
@keyframes mkSfRise{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:.9}100%{transform:translate(var(--dx),-70vh) scale(.3);opacity:0}}
@keyframes mkSfBubble{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:.8}80%{opacity:.6}100%{transform:translate(var(--dx),-105vh) scale(1.1);opacity:0}}
@keyframes mkSfSway{0%{transform:rotate(-3deg)}100%{transform:rotate(3deg)}}
@keyframes mkSfPulse{0%{opacity:.55}100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.mk-sf *{animation:none!important;transition:none!important}}
`;

function Spiga({ h }) {
  // Una spiga di grano disegnata a mano: stelo e chicchi
  const chicchi = [];
  for (let i = 0; i < 9; i += 1) {
    const y = 18 + i * 9;
    chicchi.push(<ellipse key={`l${i}`} cx="16" cy={y} rx="4.2" ry="8" transform={`rotate(-28 16 ${y})`} />);
    chicchi.push(<ellipse key={`r${i}`} cx="24" cy={y} rx="4.2" ry="8" transform={`rotate(28 24 ${y})`} />);
  }
  return (
    <svg width={h * 0.22} height={h} viewBox="0 0 40 180" fill="#b8892f" aria-hidden>
      <rect x="19" y="20" width="2" height="160" rx="1" />
      {chicchi}
      <line x1="20" y1="14" x2="20" y2="0" stroke="#b8892f" strokeWidth="1" />
    </svg>
  );
}

export default function SfondoForno() {
  const [scena, setScena] = useState(0);
  const [ora, setOra] = useState(() => new Date().getHours());
  const spento = (() => { try { return localStorage.getItem("mikilab_sfondo") === "off"; } catch { return false; } })();

  useEffect(() => {
    if (spento) return undefined;
    const t = setInterval(() => { setScena((s) => (s + 1) % SCENE.length); setOra(new Date().getHours()); }, 40000);
    return () => clearInterval(t);
  }, [spento]);

  const dots = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    left: `${rnd(i, 1) * 100}%`, top: `${60 + rnd(i, 2) * 50}%`, s: 2 + rnd(i, 3) * 4, d: 18 + rnd(i, 4) * 22, del: -rnd(i, 5) * 30, dx: `${(rnd(i, 6) - 0.5) * 120}px`,
  })), []);
  const braci = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    left: `${rnd(i, 7) * 100}%`, s: 3 + rnd(i, 8) * 5, d: 7 + rnd(i, 9) * 8, del: -rnd(i, 10) * 12, dx: `${(rnd(i, 11) - 0.5) * 80}px`,
  })), []);
  const bolle = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    left: `${rnd(i, 12) * 100}%`, s: 10 + rnd(i, 13) * 34, d: 16 + rnd(i, 14) * 18, del: -rnd(i, 15) * 30, dx: `${(rnd(i, 16) - 0.5) * 60}px`,
  })), []);
  const spighe = useMemo(() => Array.from({ length: 9 }, (_, i) => ({
    left: `${(i / 8) * 100 + (rnd(i, 17) - 0.5) * 6}%`, h: 150 + rnd(i, 18) * 160, d: 5 + rnd(i, 19) * 4, del: -rnd(i, 20) * 5,
  })), []);

  if (spento) return null;
  const [c1, c2] = LUCE[fase(ora)];
  const k = SCENE[scena];

  return (
    <div className="mk-sf" aria-hidden data-testid="sfondo-forno" data-scena={k}>
      <style>{CSS}</style>
      <div className="mk-sf-luce" style={{ left: "-20vmax", top: "-20vmax", background: c1 }} />
      <div className="mk-sf-luce" style={{ right: "-25vmax", bottom: "-25vmax", background: c2, animationDelay: "-19s" }} />

      <div className={`mk-sf-scena ${k === "grano" ? "on" : ""}`}>
        {spighe.map((p, i) => <div key={i} className="mk-sf-spiga" style={{ left: p.left, animationDuration: `${p.d}s`, animationDelay: `${p.del}s` }}><Spiga h={p.h} /></div>)}
      </div>
      <div className={`mk-sf-scena ${k === "farina" ? "on" : ""}`}>
        {dots.map((p, i) => <span key={i} className="mk-sf-dot" style={{ left: p.left, top: p.top, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.del}s`, "--dx": p.dx }} />)}
      </div>
      <div className={`mk-sf-scena ${k === "forno" ? "on" : ""}`}>
        <div className="mk-sf-bagliore" />
        {braci.map((p, i) => <span key={i} className="mk-sf-brace" style={{ left: p.left, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.del}s`, "--dx": p.dx }} />)}
      </div>
      <div className={`mk-sf-scena ${k === "lievito" ? "on" : ""}`}>
        {bolle.map((p, i) => <span key={i} className="mk-sf-bolla" style={{ left: p.left, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.del}s`, "--dx": p.dx }} />)}
      </div>
    </div>
  );
}
