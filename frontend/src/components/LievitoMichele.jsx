import { useState } from "react";
import { ChevronLeft, Thermometer, Clock, Droplets, Snowflake, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { METODO, pianoRinfreschi } from "@/lib/lievitoMichele";

// V143 — IL LIEVITO MADRE DI MICHELE (mikilab.de/lievito-di-michele). Il cuore di MikiLab: il metodo con cui Michele
// cura il suo lievito ogni giorno, da anni. Solo il metodo (niente storia, per scelta di Michele) e un calcolatore.

const PUB = process.env.PUBLIC_URL || "";

export default function LievitoMichele({ onBack, onNav }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const L = (o) => (o && (o[lang] || o.it)) || "";
  const [serve, setServe] = useState(200);
  const [grande, setGrande] = useState(false);
  const T = new Date(); T.setHours(grande ? 19 : 10, 0, 0, 0); T.setDate(T.getDate() + 1);
  const piano = pianoRinfreschi(Math.max(20, Number(serve) || 0), T, grande);
  const hh = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;

  const regole = [
    { I: Droplets, t: tri("Il bagnetto", "Das Bad", "The bath"), d: L(METODO.bagno) },
    { I: Thermometer, t: tri("Rinfresco di giorno", "Auffrischen am Tag", "Daytime refresh"), d: tri("1 parte di lievito, 2 di farina forte (W 300-350), acqua al 30% della farina, a 26 °C. Impasta finché è liscio, chiudi a fagotto, 4 ore a 28 °C.", "1 Teil Sauerteig, 2 Teile starkes Mehl (W 300-350), Wasser 30 % des Mehls, 26 °C. Glatt kneten, zum Bündel binden, 4 Stunden bei 28 °C.", "1 part starter, 2 parts strong flour (W 300-350), water 30% of the flour at 26 °C. Knead until smooth, tie it up, 4 hours at 28 °C.") },
    { I: Clock, t: tri("Rinfresco di sera", "Auffrischen am Abend", "Evening refresh"), d: tri("1 parte di lievito e 1 di farina, acqua al 45%. Passa la notte a 16 °C: la mattina lo trovi pronto per il rinfresco del giorno.", "1 Teil Sauerteig, 1 Teil Mehl, Wasser 45 %. Über Nacht bei 16 °C: am Morgen ist er bereit für die Tagesauffrischung.", "1 part starter, 1 part flour, water 45%. Overnight at 16 °C: in the morning it's ready for the daytime refresh.") },
    { I: Snowflake, t: tri("Quando non lo usi", "Wenn du ihn nicht brauchst", "When you don't use it"), d: tri("Dopo un rinfresco lascialo partire 1 ora a temperatura ambiente, poi in frigo a 4 °C. Rinfrescalo almeno una volta a settimana. Prima di usarlo: bagnetto e due rinfreschi.", "Nach dem Auffrischen 1 Stunde bei Raumtemperatur anspringen lassen, dann bei 4 °C in den Kühlschrank. Mindestens einmal pro Woche auffrischen. Vor dem Backen: Bad und zwei Auffrischungen.", "After a refresh let it start for 1 hour at room temperature, then into the fridge at 4 °C. Refresh it at least once a week. Before baking: a bath and two refreshes.") },
  ];
  const problemi = [
    [tri("Troppo acido, odore pungente", "Zu sauer, stechender Geruch", "Too sour, sharp smell"), tri("Bagnetto, poi rinfreschi più ravvicinati e più caldi (28 °C), anche 2-3 al giorno per due giorni.", "Bad, dann häufigere und wärmere Auffrischungen (28 °C), 2-3 am Tag, zwei Tage lang.", "Bath, then more frequent, warmer refreshes (28 °C), 2-3 a day for two days.")],
    [tri("Non raddoppia in 4 ore", "Verdoppelt sich nicht in 4 Stunden", "Doesn't double in 4 hours"), tri("È debole o la cucina è fredda: tienilo a 28 °C (forno spento con la luce accesa) e rinfrescalo 3 volte di fila.", "Er ist schwach oder die Küche kalt: bei 28 °C halten (Ofen aus, Licht an) und 3-mal hintereinander auffrischen.", "It's weak or the kitchen is cold: keep it at 28 °C (oven off, light on) and refresh it 3 times in a row.")],
    [tri("Si affloscia e diventa liquido", "Fällt zusammen und wird flüssig", "Collapses and turns runny"), tri("Ha superato il picco: usalo prima, oppure rinfresca con meno acqua (25%).", "Er ist über den Höhepunkt: früher verwenden oder mit weniger Wasser (25 %) auffrischen.", "It went past its peak: use it earlier, or refresh with less water (25%).")],
    [tri("Crosta secca o muffa in superficie", "Trockene Haut oder Schimmel", "Dry skin or mould on top"), tri("Togli lo strato esterno abbondante e rinfresca solo il cuore. Copri sempre bene.", "Die äußere Schicht großzügig entfernen und nur das Innere auffrischen. Immer gut abdecken.", "Cut away the outer layer generously and refresh only the heart. Always cover well.")],
  ];

  return (
    <div data-testid="lievito-michele" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-6">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="rounded-3xl bg-[#12211c] text-[#f4efe6] overflow-hidden relative">
        <div className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: "linear-gradient(90deg,#7a3b1d,#c9a24a,#e8c977,#c9a24a,#7a3b1d)" }} />
        <div className="p-5 sm:p-6 flex items-center gap-4">
          <img src={`${PUB}/recipes/base_lm_solido.webp`} alt="" className="w-24 h-24 rounded-2xl object-cover border-2 border-[#c9a24a]/60 shrink-0" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a24a]">{tri("Il cuore di MikiLab", "Das Herz von MikiLab", "The heart of MikiLab")}</p>
            <h1 className="font-display text-3xl font-black leading-tight">{tri("Il lievito madre di Michele", "Micheles Sauerteig", "Michele's sourdough starter")}</h1>
            <p className="text-[13.5px] text-[#f4efe6]/80 mt-1">{tri("Il metodo completo, senza segreti: bagnetto, rinfreschi, temperature, problemi e soluzioni.", "Die ganze Methode, ohne Geheimnisse: Bad, Auffrischungen, Temperaturen, Probleme und Lösungen.", "The full method, no secrets: bath, refreshes, temperatures, problems and fixes.")}</p>
          </div>
        </div>
      </header>

      <section className="grid gap-3">
        {regole.map(({ I, t, d }) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-4 flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#c9a24a]/15 text-[#8a6d2b] flex items-center justify-center shrink-0"><I className="w-5 h-5" /></span>
            <div><h2 className="font-black text-foreground">{t}</h2><p className="text-[14px] text-foreground/85 leading-snug mt-0.5">{d}</p></div>
          </div>
        ))}
        <div className="rounded-2xl border-2 border-emerald-600/40 bg-emerald-600/5 p-4 flex gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <p className="text-[14px] text-foreground leading-snug"><b>{tri("Quando è pronto. ", "Wann er bereit ist. ", "When it's ready. ")}</b>{L(METODO.pronto)}</p>
        </div>
      </section>

      <section data-testid="lievito-calcolatore" className="rounded-3xl border border-border bg-card p-4 space-y-3">
        <h2 className="font-display text-xl font-black">{tri("Quanto lievito mi serve e quando lo rinfresco?", "Wie viel Sauerteig brauche ich und wann frische ich ihn auf?", "How much starter do I need and when do I refresh it?")}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <input type="number" min="20" step="10" value={serve} onChange={(e) => setServe(e.target.value)} className="w-24 rounded-lg border border-border bg-background px-2.5 py-1.5 font-bold" />
          <span className="text-sm font-bold">{tri("g di lievito nella ricetta", "g Sauerteig im Rezept", "g of starter in the recipe")}</span>
        </div>
        <div className="flex gap-2">
          {[[false, tri("Pane, focaccia, pizza", "Brot, Focaccia, Pizza", "Bread, focaccia, pizza")], [true, tri("Panettone e grandi lievitati", "Panettone und Festtagsgebäck", "Panettone and enriched doughs")]].map(([v, l]) => (
            <button key={String(v)} onClick={() => setGrande(v)} className={`px-3 py-1.5 rounded-lg text-[12.5px] font-bold border ${grande === v ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}>{l}</button>
          ))}
        </div>
        <ol className="space-y-1.5">
          {piano.passi.map((p, i) => (
            <li key={i} className="text-[13.5px] flex gap-2"><span className="font-black w-12 shrink-0">{hh(p.at)}</span><span>{p.k === "bagno" ? tri(`Bagnetto di ${p.lm} g`, `Bad für ${p.lm} g`, `Bath for ${p.lm} g`) : p.k === "usa" ? tri(`Impasti con ${p.g} g`, `Kneten mit ${p.g} g`, `Mix with ${p.g} g`) : tri(`${p.lm} g lievito + ${p.farina} g farina + ${p.acqua} g acqua, ${p.ore} h a ${p.temp} °C`, `${p.lm} g Sauerteig + ${p.farina} g Mehl + ${p.acqua} g Wasser, ${p.ore} Std. bei ${p.temp} °C`, `${p.lm} g starter + ${p.farina} g flour + ${p.acqua} g water, ${p.ore} h at ${p.temp} °C`)}</span></li>
          ))}
        </ol>
        <p className="text-[12px] text-muted-foreground">{tri("Esempio con l'impasto domani. Dentro ogni ricetta col lievito madre trovi lo stesso piano, già calcolato per quella ricetta e per l'ora che scegli.", "Beispiel mit dem Teig morgen. In jedem Sauerteig-Rezept findest du denselben Plan, schon berechnet für das Rezept und deine Uhrzeit.", "Example with mixing tomorrow. Every sourdough recipe has the same plan, already worked out for that recipe and the time you choose.")}</p>
      </section>

      <section>
        <h2 className="font-display text-xl font-black flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-mattone" />{tri("Quando qualcosa non va", "Wenn etwas nicht stimmt", "When something's wrong")}</h2>
        <div className="mt-2 space-y-2">
          {problemi.map(([p, s]) => <div key={p} className="rounded-xl border border-border bg-card p-3"><p className="font-bold text-[14px]">{p}</p><p className="text-[13.5px] text-foreground/80 mt-0.5">{s}</p></div>)}
        </div>
      </section>

      <button onClick={() => onNav && onNav("panettonemichele")} className="w-full rounded-2xl bg-primary text-primary-foreground font-black py-3.5">{tri("Il panettone di Michele, guidato da Sitor", "Micheles Panettone, mit Sitor", "Michele's panettone, guided by Sitor")}</button>
    </div>
  );
}
