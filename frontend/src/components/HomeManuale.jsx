import { useState, useEffect, useMemo } from "react";
import { Search, ChevronRight, GraduationCap, Sprout, Wrench, Target, Newspaper, MessageCircle, ArrowRight, Globe2 } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { recipesApi, api } from "@/lib/api";
import { rLoc } from "@/lib/loc";
import { recipeCategory } from "@/lib/recipeCats";
import { CERCA_KEY } from "@/components/Cerca";
import LaTuaCucina from "@/components/LaTuaCucina";
import { BancoNota } from "@/components/BancoMichele";
import CominciaDaQui from "@/components/CominciaDaQui";
import PaneInCorso from "@/components/PaneInCorso";
import TuttoMikiLab from "@/components/TuttoMikiLab";
import NonSoloRicetta from "@/components/NonSoloRicetta";
import { ricetteLucane } from "@/lib/lucania";
import { TAPPE, SKILL_KEY as SK } from "@/lib/piano";

// V147 — LA HOME COME UNA RIVISTA. Prima erano tanti riquadri uno sopra l'altro (e Sitor ripetuto tre volte).
// Ora, come i grandi siti di cucina: una foto grande con la ricetta del giorno e la ricerca; le categorie con le foto;
// le ricette; «Impara» in quattro porte; Sitor una volta sola; il giornale e la Basilicata; le stanze; le parole di MikiLab.
// Le ricette e i dati non cambiano: cambia solo come si presentano.

export const START_NAMES = TAPPE[0].names;
export const SKILL_KEY = SK;

const CATEGORIE = [
  { k: "pane", t: ["Pane", "Brot", "Bread"] },
  { k: "panini", t: ["Panini", "Brötchen", "Rolls"] },
  { k: "focacce", t: ["Focacce", "Focacce", "Focaccia"] },
  { k: "pizza", t: ["Pizza", "Pizza", "Pizza"] },
  { k: "panettoni", t: ["Panettoni", "Panettone", "Panettone"] },
  { k: "viennoiserie", t: ["Cornetti e brioche", "Croissants und Brioche", "Croissants & brioche"] },
  { k: "pasticceria", t: ["Dolci", "Süßes", "Sweets"] },
  { k: "snack", t: ["Snack salati", "Salzige Snacks", "Savoury snacks"] },
  { k: "rosticceria", t: ["Rosticceria", "Herzhaftes Gebäck", "Savoury bakes"] },
  { k: "basi", t: ["Basi e lieviti", "Grundlagen", "Bases & starters"] },
];

export default function HomeManuale({ onNav }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const li = lang === "de" ? 1 : lang === "en" ? 2 : 0;
  const [all, setAll] = useState([]);
  const [q, setQ] = useState("");
  const [notizie, setNotizie] = useState([]);

  useEffect(() => {
    let stop = false;
    recipesApi.list("mikilab").then((recs) => { if (!stop && Array.isArray(recs)) setAll(recs); }).catch(() => { /* */ });
    api.get("/giornale", { params: { limit: 3 } }).then((r) => { if (!stop) setNotizie((r.data && r.data.items) || []); }).catch(() => { /* */ });
    return () => { stop = true; };
  }, []);

  const visibili = useMemo(() => all.filter((r) => r && !r.hidden && (r.collection_name || "mikilab") === "mikilab"), [all]);
  const conFoto = useMemo(() => visibili.filter((r) => r.image_url), [visibili]);
  // La ricetta del giorno: cambia ogni giorno, uguale per tutti (pane, focacce, pizza)
  const delGiorno = useMemo(() => {
    const pool = conFoto.filter((r) => ["pane", "focacce", "pizza"].includes(recipeCategory(r).key));
    if (!pool.length) return null;
    const g = Math.floor(Date.now() / 86400000);
    return pool[g % pool.length];
  }, [conFoto]);
  const cats = useMemo(() => CATEGORIE.map((c) => {
    const rs = visibili.filter((r) => recipeCategory(r).key === c.k);
    const foto = rs.find((r) => r.image_url);
    return { ...c, n: rs.length, img: foto ? foto.image_url : null };
  }).filter((c) => c.n > 0), [visibili]);
  const lucane = useMemo(() => ricetteLucane(all).filter((r) => r.image_url).slice(0, 8), [all]);

  const openRecipe = (id) => { onNav("recipes"); setTimeout(() => { try { window.dispatchEvent(new CustomEvent("mikilab-open-recipe", { detail: { id } })); } catch { /* */ } }, 150); };
  const cerca = (e) => { if (e) e.preventDefault(); try { sessionStorage.setItem(CERCA_KEY, q); } catch { /* */ } onNav("cerca"); };
  const tit = (n) => (n.title && (n.title[lang] || n.title.it)) || "";

  const impara = [
    { r: "accademia", I: GraduationCap, t: tri("Accademia", "Akademie", "Academy"), s: tri("Da zero a maestro in 4 livelli, con esami e attestato", "Von null zum Meister in 4 Stufen, mit Prüfungen und Urkunde", "From zero to master in 4 levels, with exams and certificate") },
    { r: "lievitomichele", I: Sprout, t: tri("Il lievito madre", "Sauerteig", "Sourdough"), s: tri("Il numero 10 di MikiLab: metodo, rinfreschi e orari", "Die Nummer 10 von MikiLab: Methode, Auffrischungen, Zeiten", "MikiLab's number 10: method, refreshes and timings") },
    { r: "attrezzatura", I: Wrench, t: tri("La tua attrezzatura", "Deine Ausstattung", "Your equipment"), s: tri("Ogni ricetta si adatta alla tua impastatrice e al tuo forno", "Jedes Rezept passt sich an Kneter und Ofen an", "Every recipe adapts to your mixer and oven") },
    { r: "sfida", I: Target, t: tri("Prova della settimana", "Wochenprobe", "Weekly trial"), s: tri("Una ricetta, un compito, la tua scheda", "Ein Rezept, eine Aufgabe, dein Bogen", "One recipe, one task, your scorecard") },
    { r: "novita", I: Globe2, t: tri("Novità dal mondo del pane", "Neues aus der Welt des Brotes", "New from the world of bread"), s: tri("Tangzhong giapponese, Brühstück tedesco, grani antichi, pane al vapore: le tecniche nuove spiegate da Sitor", "Japanisches Tangzhong, Brühstück, alte Getreide, gedämpftes Brot: neue Techniken von Sitor erklärt", "Japanese tangzhong, German Brühstück, ancient grains, steamed bread: new techniques explained by Sitor"), wide: true },
  ];

  return (
    <div data-testid="home-manuale" className="pt-2 space-y-8">
      {/* 1 · Copertina: la ricetta del giorno e la ricerca */}
      <section data-testid="home-copertina">
        <button type="button" onClick={() => delGiorno && openRecipe(delGiorno.id)} className="relative block w-full overflow-hidden rounded-3xl bg-muted text-left aspect-[4/3] sm:aspect-[21/9]" aria-label={delGiorno ? rLoc(delGiorno, "name", lang) : "MikiLab"}>
          {delGiorno && <img src={delGiorno.image_url} alt="" className="absolute inset-0 w-full h-full object-cover" />}
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <span className="absolute left-4 right-4 bottom-4 sm:left-7 sm:bottom-6 text-white">
            {delGiorno && <span className="inline-block rounded-full bg-white/90 text-[#27201a] text-[11px] font-black uppercase tracking-wider px-2.5 py-1">{tri("La ricetta di oggi", "Das Rezept des Tages", "Today's recipe")}</span>}
            <span className="block font-display text-[30px] sm:text-5xl font-black leading-[1.05] mt-2 drop-shadow">{tri("Il pane, da zero a maestro.", "Brot backen, von null bis zum Meister.", "Bread, from zero to master.")}</span>
            {delGiorno && <span className="mt-1.5 inline-flex items-center gap-1 text-[14.5px] font-bold text-white/95">{rLoc(delGiorno, "name", lang)}<ChevronRight className="w-4 h-4" /></span>}
          </span>
        </button>
        <form data-testid="home-cerca" onSubmit={cerca} className="relative mt-3">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label={tri("Cerca in MikiLab", "In MikiLab suchen", "Search MikiLab")} placeholder={tri("Cerca una ricetta, un ingrediente…", "Rezept oder Zutat suchen…", "Search a recipe, an ingredient…")} className="w-full text-[15px] bg-card text-foreground border border-border rounded-2xl pl-10 pr-24 py-3.5 outline-none focus:border-primary shadow-sm" />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-[13.5px] font-bold px-3.5 py-2 rounded-xl bg-primary text-primary-foreground">{tri("Cerca", "Suchen", "Search")}</button>
        </form>
      </section>

      {/* 2 · Le categorie con le foto */}
      {cats.length > 0 && (
        <section data-testid="home-categorie">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-black">{tri("Le ricette", "Die Rezepte", "Recipes")}</h2>
            <button onClick={() => onNav("recipes")} className="text-[13.5px] font-bold text-primary inline-flex items-center gap-0.5">{tri(`Tutte (${visibili.length})`, `Alle (${visibili.length})`, `All (${visibili.length})`)}<ChevronRight className="w-4 h-4" /></button>
          </div>
          <div className="mt-3 flex gap-3.5 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
            {cats.map((c) => (
              <button key={c.k} data-testid={`home-cat-${c.k}`} onClick={() => onNav(`ricette-cat:${c.k}`)} className="snap-start shrink-0 w-[84px] text-center group">
                <span className="block w-[84px] h-[84px] rounded-full overflow-hidden bg-muted border-2 border-border group-hover:border-primary transition-colors">
                  {c.img && <img src={c.img} alt="" loading="lazy" className="w-full h-full object-cover" />}
                </span>
                <span className="block mt-1.5 text-[12.5px] font-bold leading-tight">{c.t[li]}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 3 · Ricette da fare (sempre diverse, o il percorso per chi impara) */}
      <CominciaDaQui recipes={all} onNav={onNav} onOpenRecipe={openRecipe} />

      {/* 4 · Impara */}
      <section data-testid="home-impara">
        <h2 className="font-display text-2xl font-black">{tri("Impara", "Lernen", "Learn")}</h2>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {impara.map(({ r, I, t, s, wide }) => (
            <button key={r} data-testid={`home-impara-${r}`} onClick={() => onNav(r)} className={`text-left rounded-2xl border border-border bg-card p-3.5 hover:border-primary transition-colors ${wide ? "col-span-2" : ""}`}>
              <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><I className="w-5 h-5" /></span>
              <span className="block font-black text-[15px] leading-tight mt-2">{t}</span>
              <span className="block text-[12.5px] text-muted-foreground leading-snug mt-0.5">{s}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 5 · Sitor, una volta sola */}
      <section data-testid="home-sitor" className="space-y-2">
        <PaneInCorso onNav={onNav} recipes={all} />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
          <button data-testid="home-btn-chat" onClick={() => onNav("chat")} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary"><MessageCircle className="w-4 h-4" />{tri("Oppure fai una domanda a Sitor", "Oder stell Sitor eine Frage", "Or ask Sitor a question")}</button>
          <span data-testid="home-ai-disclaimer" className="text-[12px] text-muted-foreground">{tri("Sitor è un'intelligenza artificiale, non una persona.", "Sitor ist eine KI, keine Person.", "Sitor is an AI, not a person.")}</span>
        </div>
      </section>

      {/* 6 · Le tue cose (solo se ci sono) */}
      <div className="space-y-3">
        <LaTuaCucina onNav={onNav} />
        <BancoNota />
      </div>

      {/* 7 · Il giornale del forno */}
      <section data-testid="home-giornale">
        <button onClick={() => onNav("giornale")} className="w-full flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-black inline-flex items-center gap-2"><Newspaper className="w-5 h-5 text-primary" />{tri("Il Giornale del Forno", "Die Ofenzeitung", "The Oven Gazette")}</h2>
          <ArrowRight className="w-4 h-4 text-primary" />
        </button>
        <div className="mt-2 divide-y divide-border rounded-2xl border border-border bg-card">
          {(notizie.length ? notizie : [null]).map((n, i) => (
            <button key={n ? n.id : i} onClick={() => onNav("giornale")} className="block w-full text-left px-4 py-3 text-[14.5px] font-semibold leading-snug hover:bg-muted/50">
              {n ? tit(n) : tri("Le notizie del mondo del pane, ogni settimana.", "Neuigkeiten aus der Welt des Brotes, jede Woche.", "News from the world of bread, every week.")}
            </button>
          ))}
        </div>
      </section>

      {/* 8 · Dalla Basilicata */}
      {lucane.length > 0 && (
        <section data-testid="home-lucania">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-black">{tri("Dalla Basilicata", "Aus der Basilikata", "From Basilicata")}</h2>
            <button onClick={() => onNav("lucania")} className="text-[13.5px] font-bold text-primary inline-flex items-center gap-0.5">{tri("Tutte", "Alle", "All")}<ChevronRight className="w-4 h-4" /></button>
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
            {lucane.map((r) => (
              <button key={r.id} onClick={() => openRecipe(r.id)} className="snap-start shrink-0 w-44 text-left rounded-2xl border border-border bg-card overflow-hidden hover:border-primary">
                <span className="block aspect-[4/3] bg-muted"><img src={r.image_url} alt="" loading="lazy" className="w-full h-full object-cover" /></span>
                <span className="block px-2.5 py-2 text-[13px] font-bold leading-snug line-clamp-2">{rLoc(r, "name", lang)}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 9 · Tutto il resto, in otto stanze */}
      <TuttoMikiLab onNav={onNav} />
      <NonSoloRicetta testid="home-non-solo-ricetta" />
    </div>
  );
}
