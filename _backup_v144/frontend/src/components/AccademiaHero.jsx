import { useEffect, useState } from "react";
import { GraduationCap, Target, MapPin, ArrowRight, LifeBuoy, Sparkles, Newspaper } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { rLoc } from "@/lib/loc";
import { LIVELLI, leggiAccademia } from "@/lib/accademia";
import { ricetteLucane } from "@/lib/lucania";

// V142 — IN CIMA ALLA HOME. Chi entra capisce in cinque secondi cos'è MikiLab: un'accademia dell'arte bianca con
// radici lucane. Tre porte grandi (Accademia, Prova della settimana, Sapori di Lucania), due scorciatoie
// (Dillo a Sitor, Pronto soccorso) e la striscia delle ricette lucane.

const PUB = process.env.PUBLIC_URL || "";

export default function AccademiaHero({ onNav, recipes }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const st = leggiAccademia();
  const fatti = LIVELLI.filter((l) => st[l.k] && st[l.k].passed).length;
  const lucane = ricetteLucane(recipes).slice(0, 8);
  const [notizie, setNotizie] = useState([]);
  useEffect(() => { let ok = true; api.get("/giornale", { params: { limit: 3 } }).then((r) => { if (ok) setNotizie((r.data && r.data.items) || []); }).catch(() => { /* */ }); return () => { ok = false; }; }, []);
  const tit = (n) => (n.title && (n.title[lang] || n.title.it)) || "";
  const apri = (r) => {
    window.__mikilabPendingRecipe = r.id;
    onNav("recipes");
    setTimeout(() => window.dispatchEvent(new CustomEvent("mikilab-open-recipe", { detail: { id: r.id } })), 150);
  };

  const porte = [
    { r: "accademia", I: GraduationCap, t: tri("Accademia", "Akademie", "Academy"), s: fatti ? tri(`${fatti} livelli su 4 superati`, `${fatti} von 4 Stufen bestanden`, `${fatti} of 4 levels passed`) : tri("Da zero a maestro, in 4 livelli", "Von null zum Meister, in 4 Stufen", "From zero to master, in 4 levels") },
    { r: "sfida", I: Target, t: tri("Prova della settimana", "Wochenprobe", "Weekly trial"), s: tri("Una ricetta, un compito, la tua scheda", "Ein Rezept, eine Aufgabe, dein Bogen", "One recipe, one task, your scorecard") },
    { r: "lucania", I: MapPin, t: tri("Sapori di Lucania", "Aromen Lukaniens", "Flavours of Lucania"), s: tri("Le radici di MikiLab", "Die Wurzeln von MikiLab", "MikiLab's roots") },
  ];

  return (
    <section data-testid="accademia-hero" className="space-y-3">
      <div className="rounded-3xl bg-[#12211c] text-[#f4efe6] overflow-hidden relative">
        <div className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: "linear-gradient(90deg,#7a3b1d,#c9a24a,#e8c977,#c9a24a,#7a3b1d)" }} />
        <div className="p-5 sm:p-6 flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a24a]">{tri("Arte bianca · dalla Basilicata", "Bäckerhandwerk · aus der Basilikata", "The art of bread · from Basilicata")}</p>
            <h1 className="font-display text-[30px] sm:text-4xl font-black leading-[1.05] mt-1.5">{tri("Impara il pane da un fornaio lucano.", "Lerne Brot von einem lukanischen Bäcker.", "Learn bread from a Lucanian baker.")}</h1>
            <p className="text-[14px] text-[#f4efe6]/80 mt-2 leading-snug">{tri(
              "Vent'anni di forno tra la Basilicata e la Germania, ricette provate, un'accademia per studiare e Sitor che ti guida passo per passo.",
              "Zwanzig Jahre Backstube zwischen der Basilikata und Deutschland, erprobte Rezepte, eine Akademie zum Lernen und Sitor, der dich Schritt für Schritt führt.",
              "Twenty years at the oven between Basilicata and Germany, tested recipes, an academy to study in, and Sitor guiding you step by step.")}</p>
          </div>
          <img src={`${PUB}/sitor_official.webp`} alt={tri("Sitor, la guida IA di MikiLab", "Sitor, der KI-Guide von MikiLab", "Sitor, MikiLab's AI guide")} className="hidden sm:block w-24 h-24 rounded-2xl object-cover object-top border-2 border-[#c9a24a]/60 shrink-0" />
        </div>
        <div className="grid sm:grid-cols-3 gap-2 px-4 pb-5 sm:px-6">
          {porte.map(({ r, I, t, s }) => (
            <button key={r} data-testid={`hero-${r}`} onClick={() => onNav(r)} className="text-left rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 p-3.5 flex items-center gap-3 active:scale-[0.98] transition-all">
              <span className="w-10 h-10 rounded-xl bg-[#c9a24a] text-[#12211c] flex items-center justify-center shrink-0"><I className="w-5 h-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-black text-[15px] leading-tight">{t}</span><span className="block text-[12px] text-[#f4efe6]/70 leading-snug mt-0.5">{s}</span></span>
              <ArrowRight className="w-4 h-4 text-[#c9a24a] shrink-0" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button data-testid="hero-dillo" onClick={() => onNav("dillo")} className="rounded-2xl border border-border bg-card px-3 py-3 text-left flex items-center gap-2 hover:border-primary">
          <Sparkles className="w-5 h-5 text-primary shrink-0" /><span className="text-[13px] font-bold leading-tight">{tri("Cosa inforniamo? Dillo a Sitor", "Was backen wir? Sag es Sitor", "What shall we bake? Tell Sitor")}</span>
        </button>
        <button data-testid="hero-soccorso" onClick={() => onNav("officina:soccorso")} className="rounded-2xl border border-border bg-card px-3 py-3 text-left flex items-center gap-2 hover:border-primary">
          <LifeBuoy className="w-5 h-5 text-primary shrink-0" /><span className="text-[13px] font-bold leading-tight">{tri("Il pane è venuto male? Pronto soccorso", "Brot misslungen? Erste Hilfe", "Bread went wrong? First aid")}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">{/* V143: il cuore di MikiLab */}
        <button data-testid="hero-lievito" onClick={() => onNav("lievitomichele")} className="text-left rounded-2xl border-2 border-[#c9a24a]/60 bg-[#c9a24a]/10 p-3.5 hover:border-[#c9a24a]">
          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#8a6d2b] dark:text-[#e0c27a]">{tri("Il cuore di MikiLab", "Das Herz von MikiLab", "The heart of MikiLab")}</span>
          <span className="block font-display text-[17px] font-black leading-tight mt-0.5">{tri("Il lievito madre di Michele", "Micheles Sauerteig", "Michele's starter")}</span>
        </button>
        <button data-testid="hero-panettone" onClick={() => onNav("panettonemichele")} className="text-left rounded-2xl border-2 border-[#7a3b1d]/40 bg-[#7a3b1d]/10 p-3.5 hover:border-[#7a3b1d]">
          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#7a3b1d] dark:text-[#e0a36a]">{tri("Guidato da Sitor", "Mit Sitor", "Guided by Sitor")}</span>
          <span className="block font-display text-[17px] font-black leading-tight mt-0.5">{tri("Il panettone di Michele", "Micheles Panettone", "Michele's panettone")}</span>
        </button>
      </div>

      <button data-testid="hero-giornale" onClick={() => onNav("giornale")} className="w-full text-left rounded-2xl border border-border bg-card p-3.5 hover:border-primary">
        <span className="flex items-center gap-2 text-[12px] font-black uppercase tracking-wider text-foreground"><Newspaper className="w-4 h-4 text-primary" />{tri("Il Giornale del Forno", "Die Ofenzeitung", "The Oven Gazette")}<ArrowRight className="w-4 h-4 ml-auto text-muted-foreground" /></span>
        {notizie.length ? (
          <span className="block mt-1.5 space-y-1">{notizie.map((n) => <span key={n.id} className="block text-[13.5px] font-semibold text-foreground/90 leading-snug line-clamp-2">• {tit(n)}</span>)}</span>
        ) : <span className="block mt-1 text-[13px] text-foreground/75">{tri("Le notizie del mondo del pane, ogni settimana.", "Die Nachrichten aus der Welt des Brotes, jede Woche.", "News from the world of bread, every week.")}</span>}
      </button>

      {lucane.length > 0 && (
        <div data-testid="hero-lucania">
          <div className="flex items-baseline justify-between px-0.5">
            <p className="text-[12px] font-black uppercase tracking-wider text-[#9a4a22] dark:text-[#e0a36a]">{tri("Dalla Basilicata", "Aus der Basilikata", "From Basilicata")}</p>
            <button onClick={() => onNav("lucania")} className="text-[12px] font-bold text-primary">{tri("Tutte", "Alle", "All")} →</button>
          </div>
          <div className="mt-1.5 flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
            {lucane.map((r) => (
              <button key={r.id} onClick={() => apri(r)} className="snap-start shrink-0 w-36 text-left rounded-2xl border border-border bg-card overflow-hidden hover:border-primary">
                <div className="aspect-[4/3] bg-muted">{r.image_url && <img src={r.image_url} alt="" loading="lazy" className="w-full h-full object-cover" />}</div>
                <p className="px-2 py-2 text-[12.5px] font-bold leading-snug line-clamp-2">{rLoc(r, "name", lang)}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
