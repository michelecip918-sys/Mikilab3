import { useEffect, useState } from "react";
import SitorPolpo from "@/components/SitorPolpo";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";

// V144 — APPENA APRI MIKILAB: l'avatar di Michele, grande, col suo polpo acceso sull'avambraccio.
// Una volta per sessione, 2,8 secondi (un tocco la chiude prima). Prima c'era il logo piccolo, dove il polpo non si vedeva.
export default function SplashScreen() {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem("mikilab_splash_shown"); } catch { return true; }
  });
  const dismiss = () => {
    try { sessionStorage.setItem("mikilab_splash_shown", "1"); } catch { /* */ }
    setShow(false);
  };
  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(dismiss, 2800);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;
  return (
    <div data-testid="splash-screen" onClick={dismiss}
      className="splash-wrap fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6"
      style={{ background: "radial-gradient(ellipse at 50% 38%,#33240f 0%,#15110c 58%,#0c0a07 100%)" }}>
      <div className="relative w-[min(78vw,340px)]">
        <div className="absolute -inset-3 rounded-[2.4rem] mk-brace-alone" aria-hidden />
        <SitorPolpo testid="splash-avatar" fade={false} className="relative rounded-[2rem] border-2 border-[#e9a23b]/70 shadow-[0_20px_60px_rgba(217,130,43,.35)]"
          alt={tri("Sitor, l'avatar IA di Michele", "Sitor, Micheles KI-Avatar", "Sitor, Michele's AI avatar")}
          etichetta={tri("Il polpo: la firma di Michele", "Der Oktopus: Micheles Zeichen", "The octopus: Michele's signature")} />
      </div>
      <h1 className="splash-title mt-6 font-display text-4xl sm:text-5xl font-black tracking-[0.16em] uppercase mk-brace-text">MikiLab</h1>
      <p className="font-mono-data text-[10.5px] sm:text-[11px] uppercase tracking-[0.34em] text-[#f4e3c8]/75 mt-2 text-center">
        {tri("Pane, pizza e dolci passo per passo", "Brot, Pizza und Süßes Schritt für Schritt", "Bread, pizza and pastry step by step")}
      </p>
    </div>
  );
}
