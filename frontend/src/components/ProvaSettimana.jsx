import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, Target, Share2, ArrowRight, Clock } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { recipesApi, api } from "@/lib/api";
import { rLoc } from "@/lib/loc";
import { codiceDi } from "@/lib/codici";
import { TIKTOK_PROFILO } from "@/lib/tiktok";

// V142 — LA PROVA DELLA SETTIMANA (mikilab.de/sfida). Ogni settimana (da lunedì a domenica) una ricetta provata da
// Michele e un compito tecnico in più, uguale per tutti. Chi la fa si dà il voto con la scheda del fornaio e
// condivide la cartolina con #SfidaSitor. Ricetta scelta in modo fisso dalla settimana: niente server, niente dati.

const PUB = process.env.PUBLIC_URL || "";
const CAT_OK = new Set(["pane", "panini", "focacce", "pizza", "snack"]);
const T = (it, de, en) => ({ it, de, en });
const pick = (o, lang) => (o && (o[lang] || o.it)) || "";

export function settimana(d = new Date()) {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const g = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - g);
  const y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
  return { anno: x.getUTCFullYear(), n: Math.ceil(((x - y0) / 86400000 + 1) / 7) };
}

const COMPITI = [
  T("Pesa tutto, anche l'acqua, e misura la temperatura dell'impasto a fine impastamento. Scrivila.", "Wiege alles, auch das Wasser, und miss die Teigtemperatur am Ende des Knetens. Schreib sie auf.", "Weigh everything, water included, and measure the dough temperature at the end of mixing. Write it down."),
  T("Fai una foto della mollica tagliata a metà, con la luce di lato: si vedono gli alveoli.", "Fotografiere die halbierte Krume mit Seitenlicht: so sieht man die Poren.", "Photograph the crumb cut in half, lit from the side: the holes show."),
  T("Prova del dito prima di infornare: inforna solo quando la fossetta risale piano.", "Fingerprobe vor dem Backen: erst in den Ofen, wenn die Delle langsam zurückkommt.", "Poke test before baking: only bake when the dent springs back slowly."),
  T("Un taglio solo, deciso, a 30 gradi: deve aprirsi a «orecchio».", "Ein einziger, entschlossener Schnitt in 30 Grad: er soll ein «Ohr» bilden.", "One single, confident cut at 30 degrees: it should open into an «ear»."),
  T("Metà impasto in frigo una notte, metà subito: assaggia la differenza.", "Halber Teig über Nacht in den Kühlschrank, halber sofort: schmeck den Unterschied.", "Half the dough in the fridge overnight, half baked now: taste the difference."),
  T("Autolisi di 30 minuti: farina e acqua da sole, poi lievito e sale. Senti come cambia l'impasto sotto le mani.", "30 Minuten Autolyse: erst nur Mehl und Wasser, dann Hefe und Salz. Spür, wie sich der Teig unter den Händen verändert.", "A 30-minute autolysis: flour and water alone, then yeast and salt. Feel how the dough changes under your hands."),
  T("Sonda al cuore: sforna solo a 96–98 °C e lascia raffreddare un'ora prima di tagliare.", "Kernthermometer: erst bei 96–98 °C raus und eine Stunde abkühlen lassen, bevor du schneidest.", "Core probe: take it out only at 96–98 °C and let it cool an hour before cutting."),
  T("Forma tutti i pezzi allo stesso peso, ± 5 g: è così che si lavora in un forno vero.", "Forme alle Stücke auf dasselbe Gewicht, ± 5 g: so arbeitet man in einer echten Backstube.", "Shape every piece to the same weight, ± 5 g: that's how a real bakery works."),
];

const SCHEDA = [
  { k: "crosta", t: T("Crosta", "Kruste", "Crust"), o: [T("Pallida o molle", "Blass oder weich", "Pale or soft"), T("Dorata", "Goldbraun", "Golden"), T("Dorata, croccante, canta", "Goldbraun, knusprig, sie «singt»", "Golden, crisp, it «sings»")] },
  { k: "volume", t: T("Volume", "Volumen", "Volume"), o: [T("Basso", "Flach", "Flat"), T("Giusto", "Ordentlich", "Fair"), T("Alto e aperto nel taglio", "Hoch und schön aufgerissen", "Tall and open at the cut")] },
  { k: "mollica", t: T("Mollica", "Krume", "Crumb"), o: [T("Collosa o fitta", "Klebrig oder dicht", "Gummy or dense"), T("Regolare", "Gleichmäßig", "Even"), T("Lucida, morbida, alveolata", "Glänzend, weich, offen", "Glossy, soft, open")] },
  { k: "profumo", t: T("Profumo", "Duft", "Aroma"), o: [T("Di lievito crudo", "Nach roher Hefe", "Of raw yeast"), T("Di pane", "Nach Brot", "Of bread"), T("Di pane e cereale tostato", "Nach Brot und geröstetem Getreide", "Of bread and toasted grain")] },
  { k: "forma", t: T("Forma", "Form", "Shape"), o: [T("Irregolare", "Unregelmäßig", "Uneven"), T("Buona", "Gut", "Good"), T("Da vetrina", "Schaufensterreif", "Shop-window ready")] },
];
function titolo(p, tri) {
  if (p >= 9) return tri("Maestro di bottega", "Meister der Backstube", "Master of the bakehouse");
  if (p >= 7) return tri("Fornaio lucano", "Lukanischer Bäcker", "Lucanian baker");
  if (p >= 4) return tri("Apprendista con le mani buone", "Lehrling mit guten Händen", "Apprentice with good hands");
  return tri("Primo impasto: si migliora!", "Erster Teig: es wird besser!", "First dough: it gets better!");
}
const KEY = "mikilab_prova_settimana";

export default function ProvaSettimana({ onBack, onNav }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const [ric, setRic] = useState(null);
  const [extra, setExtra] = useState({});
  const sett = useMemo(() => settimana(), []);
  const chiave = `${sett.anno}-${sett.n}`;
  const [voti, setVoti] = useState(() => { try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v.w === chiave ? (v.voti || {}) : {}; } catch { return {}; } });

  useEffect(() => {
    let ok = true;
    recipesApi.list("mikilab").then((r) => { if (ok) setRic(r || []); }).catch(() => { if (ok) setRic([]); });
    api.get("/recipe-extras").then((r) => { if (ok) setExtra(r.data || {}); }).catch(() => { /* */ });
    return () => { ok = false; };
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ w: chiave, voti })); } catch { /* */ } }, [voti, chiave]);

  const ricetta = useMemo(() => {
    const base = (ric || []).filter((r) => r && !r.hidden && (r.collection_name || "mikilab") === "mikilab" && CAT_OK.has(r.menu_category));
    const provate = base.filter((r) => extra[r.id] && extra[r.id].status === "tested");
    const lista = (provate.length >= 4 ? provate : base).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
    if (!lista.length) return null;
    return lista[(sett.anno * 53 + sett.n) % lista.length];
  }, [ric, extra, sett]);
  const compito = COMPITI[(sett.anno * 7 + sett.n) % COMPITI.length];
  const punti = SCHEDA.reduce((s, x) => s + (voti[x.k] != null ? voti[x.k] : 0), 0);
  const completa = SCHEDA.every((x) => voti[x.k] != null);

  const fine = new Date(); fine.setDate(fine.getDate() + ((7 - (fine.getDay() || 7)) % 7)); fine.setHours(23, 59, 0, 0);
  const giorni = Math.max(0, Math.ceil((fine - new Date()) / 86400000));

  const apri = () => {
    if (!ricetta) return;
    window.__mikilabPendingRecipe = ricetta.id;
    if (onNav) onNav("recipes");
    setTimeout(() => window.dispatchEvent(new CustomEvent("mikilab-open-recipe", { detail: { id: ricetta.id } })), 150);
  };

  const cartolina = async () => {
    if (!ricetta) return;
    try {
      const W = 1080, H = 1350; const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
      c.fillStyle = "#12211c"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c9a24a"; c.fillRect(0, H - 14, W, 14);
      await new Promise((res) => { const img = new Image(); img.crossOrigin = "anonymous"; img.onload = () => { c.save(); c.beginPath(); c.arc(W - 170, 170, 110, 0, Math.PI * 2); c.clip(); c.drawImage(img, W - 280, 60, 220, 220 * (img.height / img.width)); c.restore(); res(); }; img.onerror = res; img.src = `${PUB}/sitor_official.webp`; });
      c.textBaseline = "top"; c.fillStyle = "#c9a24a"; c.font = "700 30px Arial";
      c.fillText(tri(`PROVA DELLA SETTIMANA · ${sett.n}/${sett.anno}`, `WOCHENPROBE · ${sett.n}/${sett.anno}`, `WEEKLY TRIAL · ${sett.n}/${sett.anno}`), 70, 80);
      c.fillStyle = "#f4efe6"; c.font = "800 66px Georgia, serif";
      const nome = rLoc(ricetta, "name", lang); const parole = nome.split(" "); let riga = ""; let y = 150;
      for (const w of parole) { if (c.measureText(riga + w).width > 700 && riga) { c.fillText(riga.trim(), 70, y); y += 80; riga = `${w} `; } else riga += `${w} `; }
      if (riga.trim()) { c.fillText(riga.trim(), 70, y); y += 80; }
      y = Math.max(y + 40, 420);
      c.fillStyle = "#f4efe6"; c.font = "600 40px Arial"; c.fillText(tri("La mia scheda del fornaio", "Mein Bäckerbogen", "My baker's scorecard"), 70, y); y += 70;
      SCHEDA.forEach((x) => { const v = voti[x.k]; c.fillStyle = "#9fb0a7"; c.font = "500 36px Arial"; c.fillText(pick(x.t, lang), 70, y); c.fillStyle = "#c9a24a"; c.font = "700 36px Arial"; c.fillText(v == null ? "—" : "★".repeat(v + 1) + "☆".repeat(2 - v), 420, y); y += 58; });
      y += 30; c.fillStyle = "#f4efe6"; c.font = "800 64px Georgia, serif"; c.fillText(`${punti}/10`, 70, y); y += 84;
      c.fillStyle = "#c9a24a"; c.font = "700 40px Arial"; c.fillText(titolo(punti, tri), 70, y);
      c.fillStyle = "#f4efe6"; c.font = "800 48px Arial"; c.fillText("#SfidaSitor", 70, 1150);
      c.fillStyle = "#9fb0a7"; c.font = "600 34px Arial"; c.fillText("mikilab.de/sfida · @mikilab.de", 70, 1220);
      const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
      const file = new File([blob], `mikilab-prova-${sett.anno}-${sett.n}.png`, { type: "image/png" });
      const testo = `${nome} · ${punti}/10 · #SfidaSitor @mikilab.de · mikilab.de/sfida`;
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: "MikiLab", text: testo });
      else { const u = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = u; a.download = file.name; a.click(); URL.revokeObjectURL(u); toast.success(tri("Cartolina scaricata", "Karte heruntergeladen", "Card downloaded")); }
    } catch (e) { if (e && e.name !== "AbortError") toast.error(tri("Non riuscito, riprova", "Fehlgeschlagen", "Failed, try again")); }
  };

  return (
    <div data-testid="prova-settimana" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-5">
      <button onClick={onBack} className="no-print inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header>
        <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary flex items-center gap-1.5"><Target className="w-4 h-4" />{tri(`Settimana ${sett.n} · uguale per tutti`, `Woche ${sett.n} · für alle gleich`, `Week ${sett.n} · the same for everyone`)}</p>
        <h1 className="font-display text-3xl font-black text-foreground mt-1">{tri("La prova della settimana", "Die Wochenprobe", "The weekly trial")}</h1>
        <p className="text-[14px] text-foreground/80 mt-1 leading-snug">{tri("Una ricetta provata da Michele, un compito da fornaio vero, la tua scheda. Poi mostra il risultato con #SfidaSitor.", "Ein von Michele erprobtes Rezept, eine echte Bäckeraufgabe, dein Bogen. Dann zeig dein Ergebnis mit #SfidaSitor.", "A recipe tested by Michele, a real baker's task, your scorecard. Then show the result with #SfidaSitor.")}</p>
        <p className="text-[12.5px] text-muted-foreground mt-1.5 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{giorni === 0 ? tri("Ultimo giorno!", "Letzter Tag!", "Last day!") : giorni === 1 ? tri("Manca 1 giorno", "Noch 1 Tag", "1 day left") : tri(`Mancano ${giorni} giorni`, `Noch ${giorni} Tage`, `${giorni} days left`)}</p>
      </header>

      {ric === null ? <p className="text-sm text-muted-foreground">{tri("Carico…", "Lädt…", "Loading…")}</p> : !ricetta ? null : (
        <button data-testid="prova-ricetta" onClick={apri} className="w-full text-left rounded-3xl border border-border bg-card overflow-hidden hover:border-primary active:scale-[0.99] transition-all">
          <div className="aspect-[16/9] bg-muted">{ricetta.image_url && <img src={ricetta.image_url} alt="" className="w-full h-full object-cover" />}</div>
          <div className="p-4 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              {codiceDi(ricetta) ? <p className="text-[12px] font-bold text-primary">{tri("N.", "Nr.", "No.")} {codiceDi(ricetta)}</p> : null}
              <p className="font-display text-xl font-black text-foreground leading-tight">{rLoc(ricetta, "name", lang)}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-xl bg-primary text-primary-foreground font-bold px-3.5 py-2 text-sm shrink-0">{tri("Apri", "Öffnen", "Open")}<ArrowRight className="w-4 h-4" /></span>
          </div>
        </button>
      )}

      <section className="rounded-2xl border-2 border-[#c9a24a]/60 bg-[#c9a24a]/10 p-4">
        <p className="text-[12px] font-black uppercase tracking-wider text-[#8a6d2b]">{tri("Il compito di Sitor", "Sitors Aufgabe", "Sitor's task")}</p>
        <p className="text-[15px] font-semibold text-foreground mt-1 leading-snug">{pick(compito, lang)}</p>
      </section>

      <section className="rounded-3xl border border-border bg-card p-4 space-y-3">
        <h2 className="font-display text-xl font-black">{tri("La tua scheda del fornaio", "Dein Bäckerbogen", "Your baker's scorecard")}</h2>
        <p className="text-[13px] text-muted-foreground -mt-2">{tri("A pane fatto, giudicalo come farebbe un maestro. Resta nel tuo telefono.", "Wenn das Brot fertig ist, beurteile es wie ein Meister. Bleibt auf deinem Handy.", "Once baked, judge it like a master would. It stays on your phone.")}</p>
        {SCHEDA.map((x) => (
          <div key={x.k}>
            <p className="text-[13px] font-bold mb-1">{pick(x.t, lang)}</p>
            <div className="grid grid-cols-3 gap-1.5">
              {x.o.map((o, i) => (
                <button key={i} data-testid={`prova-${x.k}-${i}`} onClick={() => setVoti({ ...voti, [x.k]: i })} className={`rounded-xl border-2 px-2 py-2 text-[12.5px] font-semibold leading-tight ${voti[x.k] === i ? "border-primary bg-primary/10" : "border-border"}`}>{pick(o, lang)}</button>
              ))}
            </div>
          </div>
        ))}
        {completa && (
          <div className="rounded-2xl bg-[#12211c] text-[#f4efe6] p-4 text-center">
            <p className="text-4xl font-black font-display">{punti}/10</p>
            <p className="text-[#c9a24a] font-bold mt-0.5">{titolo(punti, tri)}</p>
          </div>
        )}
        <button data-testid="prova-cartolina" disabled={!completa} onClick={cartolina} className="w-full rounded-2xl bg-primary text-primary-foreground font-black py-3.5 inline-flex items-center justify-center gap-2 disabled:opacity-40"><Share2 className="w-5 h-5" />{tri("Condividi la cartolina #SfidaSitor", "Karte #SfidaSitor teilen", "Share the #SfidaSitor card")}</button>
        <a href={TIKTOK_PROFILO} target="_blank" rel="noopener noreferrer" className="block text-center text-[13px] font-bold text-primary">{tri("Su TikTok tagga @mikilab.de e usa #SfidaSitor", "Auf TikTok @mikilab.de markieren und #SfidaSitor nutzen", "On TikTok tag @mikilab.de and use #SfidaSitor")}</a>
      </section>
    </div>
  );
}
