import { useMemo, useState } from "react";
import { Clock, ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { usaLievitoMadre, lievitoNecessario, pianoRinfreschi, METODO } from "@/lib/lievitoMichele";

// V143 — IL LIEVITO DI MICHELE PER QUESTA RICETTA. Dentro ogni ricetta col lievito madre: quanti grammi servono
// (per la farina scelta) e a che ora fare bagnetto e rinfreschi, contando all'indietro dall'ora dell'impasto.
// Tutto calcolato nel browser.

function hhmm(d) { return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; }
function oraDefault(grande) {
  const d = new Date(); d.setSeconds(0, 0);
  if (grande) { d.setHours(19, 0, 0, 0); if (d.getTime() - Date.now() < 13 * 3600000) d.setDate(d.getDate() + 1); }
  else { d.setHours(10, 0, 0, 0); if (d.getTime() - Date.now() < 17 * 3600000) d.setDate(d.getDate() + 1); }
  return d;
}
function perInput(d) { const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }

export default function LievitoPerRicetta({ recipe, flour }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const grande = String(recipe && recipe.menu_category) === "panettoni" || /panettone|colomba|pandoro|veneziana/i.test((recipe && recipe.name) || "");
  const [quando, setQuando] = useState(() => perInput(oraDefault(grande)));
  const serve = recipe ? lievitoNecessario(recipe, flour) : 0;
  const piano = useMemo(() => { try { return pianoRinfreschi(serve, new Date(quando), grande); } catch { return null; } }, [serve, quando, grande]);
  if (!recipe || !usaLievitoMadre(recipe) || !serve || !piano) return null;

  const giorno = (d) => d.toLocaleDateString(lang === "de" ? "de-DE" : lang === "en" ? "en-GB" : "it-IT", { weekday: "short", day: "numeric" });
  const riga = (p, i) => {
    if (p.k === "bagno") return { t: tri("Bagnetto", "Bad", "Bath"), d: tri(`${p.lm} g di lievito a fette, 15 minuti in acqua a 28 °C, poi strizza.`, `${p.lm} g Sauerteig in Scheiben, 15 Minuten in 28 °C Wasser, dann ausdrücken.`, `${p.lm} g starter in slices, 15 minutes in water at 28 °C, then squeeze.`) };
    if (p.k === "usa") return { t: tri("Impasta", "Kneten", "Mix"), d: tri(`Usa ${p.g} g di lievito al picco. Il resto torna in frigo a 4 °C.`, `${p.g} g Sauerteig auf dem Höhepunkt verwenden. Der Rest kommt bei 4 °C in den Kühlschrank.`, `Use ${p.g} g of starter at its peak. The rest goes back in the fridge at 4 °C.`) };
    const n = piano.passi.filter((x) => x.k === "r").indexOf(p) + 1;
    const titolo = p.k === "r-lungo" ? tri("Rinfresco lungo (la notte)", "Lange Auffrischung (über Nacht)", "Long refresh (overnight)") : p.k === "r-giorno" ? tri("Rinfresco di giorno", "Auffrischung am Tag", "Daytime refresh") : tri(`Rinfresco ${n} di 3`, `Auffrischung ${n} von 3`, `Refresh ${n} of 3`);
    return { t: titolo, d: tri(`${p.lm} g lievito + ${p.farina} g farina forte + ${p.acqua} g acqua a 26 °C. ${p.ore} ore a ${p.temp} °C.`, `${p.lm} g Sauerteig + ${p.farina} g starkes Mehl + ${p.acqua} g Wasser (26 °C). ${p.ore} Std. bei ${p.temp} °C.`, `${p.lm} g starter + ${p.farina} g strong flour + ${p.acqua} g water at 26 °C. ${p.ore} h at ${p.temp} °C.`) };
  };

  return (
    <section data-testid="lievito-per-ricetta" className="rounded-2xl border-2 border-[#c9a24a]/60 bg-[#c9a24a]/10 p-4">
      <p className="text-[11px] font-black uppercase tracking-wider text-[#8a6d2b]">{tri("Il lievito madre di Michele", "Micheles Sauerteig", "Michele's sourdough")}</p>
      <p className="font-display text-lg font-black text-foreground leading-tight mt-0.5">{tri(`Per questa ricetta: ${serve} g di lievito pronto`, `Für dieses Rezept: ${serve} g aktiver Sauerteig`, `For this recipe: ${serve} g of ready starter`)}</p>
      <label className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-bold text-foreground">
        <Clock className="w-4 h-4 text-[#8a6d2b]" />{grande ? tri("Quando fai il 1° impasto?", "Wann machst du den 1. Teig?", "When do you make the 1st dough?") : tri("Quando impasti?", "Wann knetest du?", "When do you mix?")}
        <input data-testid="lievito-quando" type="datetime-local" value={quando} onChange={(e) => setQuando(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-[13px]" />
      </label>
      <ol className="mt-3 space-y-2">
        {piano.passi.map((p, i) => { const r = riga(p, i); return (
          <li key={i} className="flex gap-3 rounded-xl bg-background/80 border border-border p-2.5">
            <span className="shrink-0 w-14 text-center"><span className="block text-[15px] font-black text-foreground">{hhmm(p.at)}</span><span className="block text-[10.5px] text-muted-foreground">{giorno(p.at)}</span></span>
            <span className="min-w-0"><span className="block text-[13.5px] font-black text-foreground">{r.t}</span><span className="block text-[13px] text-foreground/80 leading-snug">{r.d}</span></span>
          </li>
        ); })}
      </ol>
      <p className="text-[12.5px] text-foreground/75 mt-2.5 leading-snug">{METODO.pronto[lang] || METODO.pronto.it}</p>
      <button onClick={() => window.dispatchEvent(new CustomEvent("mikilab-nav", { detail: { route: "lievitomichele" } }))} className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-primary">{tri("Il metodo completo del lievito", "Die ganze Sauerteig-Methode", "The full starter method")}<ArrowRight className="w-4 h-4" /></button>
    </section>
  );
}
