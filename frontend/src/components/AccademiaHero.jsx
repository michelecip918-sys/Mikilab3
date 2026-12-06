import { useEffect, useState } from "react";
import { GraduationCap, Target, MapPin, ArrowRight, LifeBuoy, Sparkles, Newspaper, Volume2, Share2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { rLoc } from "@/lib/loc";
import { LIVELLI, leggiAccademia } from "@/lib/accademia";
import { ricetteLucane } from "@/lib/lucania";
import { playTTSLong, stopTTS } from "@/lib/tts";
import SitorPolpo from "@/components/SitorPolpo";

// V142 — IN CIMA ALLA HOME. Chi entra capisce in cinque secondi cos'è MikiLab: un'accademia dell'arte bianca con
// radici lucane. V143: il lievito e il panettone di Michele.
// V144 — «BRACE LUCANA»: l'avatar di Michele grande, col polpo acceso, in cima a tutto (anche sul telefono);
// colori di brace e grano; «Ascolta Sitor» e «Passa MikiLab a un amico» (gratis, un tocco).

export default function AccademiaHero({ onNav, recipes }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const st = leggiAccademia();
  const fatti = LIVELLI.filter((l) => st[l.k] && st[l.k].passed).length;
  const lucane = ricetteLucane(recipes).slice(0, 8);
  const [notizie, setNotizie] = useState([]);
  const [parla, setParla] = useState(false);
  useEffect(() => { let ok = true; api.get("/giornale", { params: { limit: 3 } }).then((r) => { if (ok) setNotizie((r.data && r.data.items) || []); }).catch(() => { /* */ }); return () => { ok = false; }; }, []);
  useEffect(() => () => stopTTS(), []);
  const tit = (n) => (n.title && (n.title[lang] || n.title.it)) || "";
  const apri = (r) => {
    window.__mikilabPendingRecipe = r.id;
    onNav("recipes");
    setTimeout(() => window.dispatchEvent(new CustomEvent("mikilab-open-recipe", { detail: { id: r.id } })), 150);
  };

  const saluto = tri(
    "Ciao, sono Sitor, la guida di MikiLab. Qui trovi ricette provate, la calcolatrice dell'impasto, il lievito madre e un'accademia per imparare da zero fino a maestro. È tutto gratis. Dimmi cosa vuoi infornare e ti guido passo per passo, con i tuoi attrezzi e il tuo forno.",
    "Hallo, ich bin Sitor, der Guide von MikiLab. Hier findest du erprobte Rezepte, den Teigrechner, den Sauerteig und eine Akademie, um von null bis zum Meister zu lernen. Alles kostenlos. Sag mir, was du backen willst, und ich führe dich Schritt für Schritt, mit deinen Geräten und deinem Ofen.",
    "Hi, I'm Sitor, MikiLab's guide. Here you'll find tested recipes, the dough calculator, sourdough and an academy to learn from zero to master. It's all free. Tell me what you want to bake and I'll guide you step by step, with your own equipment and oven.");
  const ascolta = () => {
    if (parla) { stopTTS(); setParla(false); return; }
    setParla(true);
    playTTSLong(saluto, { lang, onEnded: () => setParla(false) });
  };
  const passa = async () => {
    const url = `https://mikilab.de/${lang === "de" || lang === "en" ? lang : "it"}/`;
    const testo = tri("Ti passo MikiLab: ricette di pane, pizza e dolci provate, calcoli e una guida passo per passo, gratis.", "Ich schicke dir MikiLab: erprobte Rezepte für Brot, Pizza und Süßes, Berechnungen und eine Anleitung Schritt für Schritt, kostenlos.", "Here's MikiLab: tested bread, pizza and pastry recipes, calculators and a step-by-step guide, for free.");
    try {
      if (navigator.share) { await navigator.share({ title: "MikiLab", text: testo, url }); return; }
      await navigator.clipboard.writeText(`${testo} ${url}`);
      toast.success(tri("Link copiato: incollalo dove vuoi", "Link kopiert: füge ihn ein, wo du willst", "Link copied: paste it anywhere"));
    } catch { /* annullato */ }
  };

  const porte = [
    { r: "accademia", I: GraduationCap, t: tri("Accademia", "Akademie", "Academy"), s: fatti ? tri(`${fatti} livelli su 4 superati`, `${fatti} von 4 Stufen bestanden`, `${fatti} of 4 levels passed`) : tri("Da zero a maestro, in 4 livelli", "Von null zum Meister, in 4 Stufen", "From zero to master, in 4 levels") },
    { r: "sfida", I: Target, t: tri("Prova della settimana", "Wochenprobe", "Weekly trial"), s: tri("Una ricetta, un compito, la tua scheda", "Ein Rezept, eine Aufgabe, dein Bogen", "One recipe, one task, your scorecard") },
    { r: "lucania", I: MapPin, t: tri("Sapori di Lucania", "Aromen Lukaniens", "Flavours of Lucania"), s: tri("Le radici di MikiLab", "Die Wurzeln von MikiLab", "MikiLab's roots") },
  ];

  return (
    <section data-testid="accademia-hero" className="space-y-3">
      <div className="mk-hero-brace rounded-[1.75rem] text-[#f8ead6] overflow-hidden relative">
        <div className="sm:grid sm:grid-cols-[1fr_320px] sm:items-stretch">
          <div className="relative sm:order-2">
            <SitorPolpo testid="hero-avatar" className="w-full"
              alt={tri("Sitor, l'avatar IA di Michele, con il polpo tatuato sull'avambraccio sinistro", "Sitor, Micheles KI-Avatar, mit dem Oktopus-Tattoo am linken Unterarm", "Sitor, Michele's AI avatar, with the octopus tattoo on his left forearm")}
              etichetta={tri("Il polpo: la firma di Michele", "Der Oktopus: Micheles Zeichen", "The octopus: Michele's signature")} />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#140d09]/80 border border-[#ffc247]/50 px-2.5 py-1 text-[10.5px] font-black uppercase tracking-[0.14em] text-[#ffc247] backdrop-blur">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] animate-pulse" />Sitor · {tri("avatar IA di Michele", "Micheles KI-Avatar", "Michele's AI avatar")}
            </span>
          </div>
          <div className="relative p-5 sm:p-7 sm:order-1 -mt-10 sm:mt-0 z-[2]">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#ffc247]">{tri("Arte bianca · dalla Basilicata", "Bäckerhandwerk · aus der Basilikata", "The art of bread · from Basilicata")}</p>
            <h1 className="font-display text-[31px] sm:text-[42px] font-black leading-[1.04] mt-1.5">
              {tri("Il pane, ", "Brot backen, ", "Bread, ")}<span className="mk-brace-text">{tri("da zero a maestro.", "von null bis zum Meister.", "from zero to master.")}</span>
            </h1>
            <p className="text-[14.5px] text-[#f8ead6]/85 mt-2 leading-snug">{tri(
              "Ricette provate, calcoli dell'impasto, lievito madre, accademia con esami e Sitor che ti guida passo per passo con i tuoi attrezzi. Tutto gratis.",
              "Erprobte Rezepte, Teigberechnung, Sauerteig, eine Akademie mit Prüfungen und Sitor, der dich Schritt für Schritt mit deinen Geräten führt. Alles kostenlos.",
              "Tested recipes, dough calculations, sourdough, an academy with exams and Sitor guiding you step by step with your own equipment. All free.")}</p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <button data-testid="hero-ascolta" onClick={ascolta} className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-black text-[13.5px] text-[#140d09] mk-brace-bg active:scale-95">
                <Volume2 className="w-4 h-4" />{parla ? tri("Ferma", "Stopp", "Stop") : tri("Ascolta Sitor", "Sitor hören", "Listen to Sitor")}
              </button>
              <button data-testid="hero-passa" onClick={passa} className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-black text-[13.5px] border border-[#ffc247]/60 text-[#ffc247] hover:bg-[#ffc247]/10 active:scale-95">
                <Share2 className="w-4 h-4" />{tri("Passa MikiLab a un amico", "MikiLab weitergeben", "Pass MikiLab on")}
              </button>
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-2 px-4 pb-5 sm:px-6 relative z-[2]">
          {porte.map(({ r, I, t, s }) => (
            <button key={r} data-testid={`hero-${r}`} onClick={() => onNav(r)} className="text-left rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-[#ff8a3d]/25 hover:border-[#ff8a3d]/60 p-3.5 flex items-center gap-3 active:scale-[0.98] transition-all">
              <span className="w-10 h-10 rounded-xl mk-brace-bg text-[#140d09] flex items-center justify-center shrink-0"><I className="w-5 h-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-black text-[15px] leading-tight">{t}</span><span className="block text-[12px] text-[#f8ead6]/70 leading-snug mt-0.5">{s}</span></span>
              <ArrowRight className="w-4 h-4 text-[#ffc247] shrink-0" />
            </button>
          ))}
        </div>
        <div className="mk-brace-line absolute inset-x-0 bottom-0 h-1.5" aria-hidden />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button data-testid="hero-dillo" onClick={() => onNav("dillo")} className="rounded-2xl border border-border bg-card px-3 py-3 text-left flex items-center gap-2 hover:border-primary">
          <Sparkles className="w-5 h-5 text-primary shrink-0" /><span className="text-[13px] font-bold leading-tight">{tri("Cosa inforniamo? Dillo a Sitor", "Was backen wir? Sag es Sitor", "What shall we bake? Tell Sitor")}</span>
        </button>
        <button data-testid="hero-soccorso" onClick={() => onNav("officina:soccorso")} className="rounded-2xl border border-border bg-card px-3 py-3 text-left flex items-center gap-2 hover:border-primary">
          <LifeBuoy className="w-5 h-5 text-primary shrink-0" /><span className="text-[13px] font-bold leading-tight">{tri("Il pane è venuto male? Pronto soccorso", "Brot misslungen? Erste Hilfe", "Bread went wrong? First aid")}</span>
        </button>
      </div>

      <button data-testid="hero-attrezzatura" onClick={() => onNav("attrezzatura")} className="w-full text-left rounded-2xl border-2 border-primary/40 bg-primary/[0.07] hover:border-primary p-3.5 flex items-center gap-3">{/* V145 */}
        <span className="w-10 h-10 rounded-xl mk-brace-bg text-[#140d09] flex items-center justify-center shrink-0 font-black">⚙</span>
        <span className="min-w-0 flex-1"><span className="block font-black text-[15px] leading-tight">{tri("La tua attrezzatura: Sitor si adatta", "Deine Ausstattung: Sitor passt sich an", "Your equipment: Sitor adapts")}</span><span className="block text-[12.5px] text-muted-foreground leading-snug mt-0.5">{tri("Mani o spirale, forno di casa o a platea: ogni ricetta cambia per te", "Hände oder Spiralkneter, Backofen oder Etagenofen: jedes Rezept passt sich an", "Hands or spiral mixer, home or deck oven: every recipe changes for you")}</span></span>
        <ArrowRight className="w-4 h-4 text-primary shrink-0" />
      </button>

      <div className="grid grid-cols-2 gap-2">{/* V143: il cuore di MikiLab */}
        <button data-testid="hero-lievito" onClick={() => onNav("lievitomichele")} className="mk-card-brace text-left rounded-2xl p-3.5">
          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#b3410c] dark:text-[#ffb070]">{tri("Il numero 10 di MikiLab", "Die Nummer 10 von MikiLab", "MikiLab's number 10")}</span>
          <span className="block font-display text-[17px] font-black leading-tight mt-0.5">{tri("Il lievito madre di Michele", "Micheles Sauerteig", "Michele's starter")}</span>
        </button>
        <button data-testid="hero-panettone" onClick={() => onNav("panettonemichele")} className="mk-card-grano text-left rounded-2xl p-3.5">
          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#8a5a00] dark:text-[#ffd27a]">{tri("Guidato da Sitor", "Mit Sitor", "Guided by Sitor")}</span>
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
            <p className="text-[12px] font-black uppercase tracking-wider text-[#b3410c] dark:text-[#ffb070]">{tri("Dalla Basilicata", "Aus der Basilikata", "From Basilicata")}</p>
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
