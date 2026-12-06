import { useEffect, useState } from "react";
import { ChevronLeft, Newspaper, ExternalLink, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { api } from "@/lib/api";
import { useAuth } from "@/auth/AuthContext";

// V142 — IL GIORNALE DEL FORNO (mikilab.de/giornale). Notizie dal mondo del pane: mercato del grano e delle farine,
// tecnica, concorsi, fiere, leggi, la Lucania. Ogni notizia è scritta con parole proprie e porta la fonte.
// Sitor prepara il pacchetto ogni settimana; Michele (admin) lo incolla qui sotto e lo pubblica.

const pick = (o, lang) => (o && (o[lang] || o.it || o.en)) || "";
const TAG = {
  mercato: ["Mercato", "Markt", "Market"], farine: ["Farine", "Mehle", "Flours"], tecnica: ["Tecnica", "Technik", "Technique"],
  eventi: ["Eventi", "Events", "Events"], concorsi: ["Concorsi", "Wettbewerbe", "Competitions"], leggi: ["Regole", "Regeln", "Rules"],
  salute: ["Salute", "Gesundheit", "Health"], lucania: ["Lucania", "Lukanien", "Lucania"], germania: ["Germania", "Deutschland", "Germany"],
  italia: ["Italia", "Italien", "Italy"], mondo: ["Mondo", "Welt", "World"], mikilab: ["MikiLab", "MikiLab", "MikiLab"],
};

export function dataBreve(iso, lang) {
  try { return new Date(`${iso}T12:00:00`).toLocaleDateString(lang === "de" ? "de-DE" : lang === "en" ? "en-GB" : "it-IT", { day: "numeric", month: "long", year: "numeric" }); } catch { return iso; }
}

export default function Giornale({ onBack }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const { user } = useAuth();
  const isAdmin = !!(user && user.role === "admin");
  const [items, setItems] = useState(null);
  const [filtro, setFiltro] = useState("");
  const [incolla, setIncolla] = useState("");
  const [busy, setBusy] = useState(false);

  const carica = () => api.get("/giornale", { params: { limit: 60 } }).then((r) => setItems((r.data && r.data.items) || [])).catch(() => setItems([]));
  useEffect(() => { carica(); }, []);

  const pubblica = async () => {
    let dati;
    try { dati = JSON.parse(incolla); } catch { toast.error(tri("Il testo incollato non è il pacchetto di Sitor (JSON).", "Der eingefügte Text ist nicht Sitors Paket (JSON).", "The pasted text isn't Sitor's pack (JSON).")); return; }
    const lista = Array.isArray(dati) ? dati : (dati && dati.items) || [];
    if (!lista.length) { toast.error(tri("Nel pacchetto non ci sono notizie.", "Im Paket sind keine Nachrichten.", "The pack has no news.")); return; }
    setBusy(true);
    try {
      const r = await api.post("/giornale/import", { items: lista });
      const d = r.data || {};
      toast.success(tri(`Pubblicate ${d.nuovi || 0} notizie (${d.gia_presenti || 0} già presenti).`, `${d.nuovi || 0} Nachrichten veröffentlicht (${d.gia_presenti || 0} schon da).`, `${d.nuovi || 0} news published (${d.gia_presenti || 0} already there).`));
      if (d.errori && d.errori.length) toast.error(d.errori.slice(0, 3).join(" · "));
      setIncolla(""); carica();
    } catch { toast.error(tri("Pubblicazione non riuscita.", "Veröffentlichung fehlgeschlagen.", "Publishing failed.")); }
    setBusy(false);
  };
  const cercaAdesso = async () => {
    setBusy(true);
    try { const r = await api.post("/giornale/cerca-adesso"); toast.success(tri(`Sitor ha scritto ${(r.data && r.data.nuovi) || 0} notizie nuove.`, `Sitor hat ${(r.data && r.data.nuovi) || 0} neue Nachrichten geschrieben.`, `Sitor wrote ${(r.data && r.data.nuovi) || 0} new stories.`)); carica(); }
    catch { toast.error(tri("Non riuscito.", "Fehlgeschlagen.", "Failed.")); }
    setBusy(false);
  };
  const togli = async (id) => {
    try { await api.delete(`/giornale/${id}`); setItems((x) => (x || []).filter((n) => n.id !== id)); } catch { toast.error(tri("Non riuscito.", "Fehlgeschlagen.", "Failed.")); }
  };

  const tagsPresenti = Array.from(new Set((items || []).flatMap((n) => n.tags || [])));
  const lista = (items || []).filter((n) => !filtro || (n.tags || []).includes(filtro));
  const [prima, ...altre] = lista;

  return (
    <div data-testid="giornale" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-5">
      <button onClick={onBack} className="no-print inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="border-b-4 border-double border-foreground/70 pb-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{tri("Notizie dal mondo del pane", "Nachrichten aus der Welt des Brotes", "News from the world of bread")}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-foreground flex items-center gap-2 leading-none mt-1"><Newspaper className="w-9 h-9 text-primary" />{tri("Il Giornale del Forno", "Die Ofenzeitung", "The Oven Gazette")}</h1>
        <p className="text-[13px] text-foreground/75 mt-2">{tri("Grano, farine, tecnica, fiere e concorsi, regole nuove: le notizie che contano per chi fa il pane, spiegate semplici, con la fonte.", "Getreide, Mehle, Technik, Messen und Wettbewerbe, neue Regeln: die Nachrichten, die für Brotbäcker zählen, einfach erklärt, mit Quelle.", "Grain, flours, technique, fairs and competitions, new rules: the news that matters to bread makers, explained simply, with the source.")}</p>
      </header>

      {isAdmin && (
        <section data-testid="giornale-admin" className="rounded-2xl border-2 border-dashed border-primary/50 bg-primary/5 p-4 space-y-2">
          <p className="font-black text-[14px] flex items-center gap-1.5"><Upload className="w-4 h-4" />{tri("Aggiungi notizie a mano (solo tu). Quelle di Sitor arrivano da sole.", "Nachrichten von Hand hinzufügen (nur du). Sitors kommen von selbst.", "Add news by hand (only you). Sitor's arrive on their own.")}</p>
          <button data-testid="giornale-cerca" disabled={busy} onClick={cercaAdesso} className="w-full rounded-xl border-2 border-primary text-primary font-bold py-2.5 disabled:opacity-40">{tri("Sitor, cerca le notizie adesso", "Sitor, such jetzt Nachrichten", "Sitor, look for news now")}</button>
          <textarea data-testid="giornale-incolla" value={incolla} onChange={(e) => setIncolla(e.target.value)} rows={5} placeholder='{"items":[…]}' className="w-full rounded-xl border border-border bg-background p-2.5 font-mono text-[12px]" />
          <button data-testid="giornale-pubblica" disabled={busy || !incolla.trim()} onClick={pubblica} className="w-full rounded-xl bg-primary text-primary-foreground font-bold py-2.5 disabled:opacity-40">{busy ? "…" : tri("Pubblica", "Veröffentlichen", "Publish")}</button>
        </section>
      )}

      {tagsPresenti.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button onClick={() => setFiltro("")} className={`shrink-0 px-3 py-1.5 rounded-full text-[12.5px] font-bold border ${!filtro ? "bg-foreground text-background border-foreground" : "border-border"}`}>{tri("Tutte", "Alle", "All")}</button>
          {tagsPresenti.map((t) => (
            <button key={t} onClick={() => setFiltro(t)} className={`shrink-0 px-3 py-1.5 rounded-full text-[12.5px] font-bold border ${filtro === t ? "bg-foreground text-background border-foreground" : "border-border"}`}>{(TAG[t] || [t, t, t])[lang === "de" ? 1 : lang === "en" ? 2 : 0]}</button>
          ))}
        </div>
      )}

      {items === null ? <p className="text-sm text-muted-foreground">{tri("Carico le notizie…", "Lade Nachrichten…", "Loading news…")}</p> : !lista.length ? (
        <p className="text-sm text-muted-foreground">{tri("Il primo numero esce a breve. Torna presto!", "Die erste Ausgabe erscheint bald. Schau bald wieder vorbei!", "The first issue is coming soon. Check back soon!")}</p>
      ) : (
        <div className="space-y-4">
          {[prima, ...altre].map((n, i) => (
            n.diario ? (
            <article key={n.id} id={`diario-${n.date}`} data-testid={`diario-${n.id}`} className="rounded-2xl bg-[#12211c] text-[#f4efe6] p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <img src={`${process.env.PUBLIC_URL || ""}/sitor_official.webp`} alt="" className="w-12 h-12 rounded-xl object-cover object-top border border-[#c9a24a]/60" />
                <div><p className="text-[11px] font-bold uppercase tracking-wider text-[#c9a24a]">{tri("Il diario di Sitor", "Sitors Tagebuch", "Sitor's diary")} · {dataBreve(n.date, lang)}</p>
                <h2 className="font-display text-xl font-black leading-tight">{pick(n.title, lang)}</h2></div>
                {isAdmin && <button onClick={() => togli(n.id)} className="ml-auto text-[#f4efe6]/60 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>}
              </div>
              <p className="text-[14.5px] text-[#f4efe6]/85 leading-relaxed mt-3 whitespace-pre-line italic">{pick(n.body, lang)}</p>
              <p className="text-[11px] text-[#f4efe6]/50 mt-2">{tri("Scritto da Sitor, intelligenza artificiale.", "Geschrieben von Sitor, künstliche Intelligenz.", "Written by Sitor, artificial intelligence.")}</p>
            </article>
            ) : (
            <article key={n.id} data-testid={`notizia-${n.id}`} className={`rounded-2xl border border-border bg-card p-4 ${i === 0 ? "sm:p-5 border-foreground/30" : ""}`}>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-muted-foreground">{dataBreve(n.date, lang)}{(n.tags || []).length ? ` · ${(n.tags || []).map((t) => (TAG[t] || [t, t, t])[lang === "de" ? 1 : lang === "en" ? 2 : 0]).join(" · ")}` : ""}</p>
              <h2 className={`font-display font-black text-foreground leading-tight mt-1 ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{pick(n.title, lang)}</h2>
              <p className="text-[14.5px] text-foreground/85 leading-relaxed mt-2 whitespace-pre-line">{pick(n.body, lang)}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <a href={n.source_url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 text-[12.5px] font-bold text-primary">{tri("Fonte", "Quelle", "Source")}: {n.source_name || new URL(n.source_url).hostname}<ExternalLink className="w-3.5 h-3.5" /></a>
                {isAdmin && <button onClick={() => togli(n.id)} className="text-muted-foreground hover:text-red-600" title={tri("Togli", "Entfernen", "Remove")}><Trash2 className="w-4 h-4" /></button>}
              </div>
            </article>
            )
          ))}
        </div>
      )}
      <p className="text-[11.5px] text-muted-foreground leading-snug">{tri("Le notizie sono raccolte e riassunte da Sitor (IA) con parole proprie, due volte a settimana. Per i dettagli vale sempre la fonte.", "Die Nachrichten werden zweimal pro Woche von Sitor (KI) gesammelt und in eigenen Worten zusammengefasst. Für Details gilt immer die Quelle.", "News is gathered and summarised in its own words by Sitor (AI) twice a week. The source always prevails for details.")}</p>
    </div>
  );
}
