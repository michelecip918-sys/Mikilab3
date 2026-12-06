import { useEffect, useState } from "react";

const PUB = process.env.PUBLIC_URL;

// V147 — Avvio (una volta per sessione): solo il logo MikiLab, su fondo caldo. Niente avatar, niente polpo.
export default function SplashScreen() {
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem("mikilab_splash_shown"); } catch { return true; }
  });
  const dismiss = () => {
    try { sessionStorage.setItem("mikilab_splash_shown", "1"); } catch { /* */ }
    setShow(false);
  };
  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(dismiss, 2200);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;
  return (
    <div data-testid="splash-screen" onClick={dismiss}
      className="splash-wrap fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "radial-gradient(ellipse at 50% 42%, #2a2117 0%, #17130f 70%)" }}>
      <div className="splash-logo w-32 h-32 rounded-[2rem] overflow-hidden border border-[#e2b26a]/40 shadow-[0_18px_50px_rgba(0,0,0,.45)]">
        <img src={`${PUB}/logo-emblem.webp?v=116`} alt="MikiLab" className="w-full h-full object-contain" />
      </div>
      <h1 className="mt-6 font-display text-3xl sm:text-4xl font-black tracking-[0.18em] uppercase text-[#f4e8d4]">MikiLab</h1>
      <p className="font-mono-data text-[10.5px] uppercase tracking-[0.32em] text-[#e2b26a]/80 mt-2">Il Manuale di Sitor</p>
    </div>
  );
}
