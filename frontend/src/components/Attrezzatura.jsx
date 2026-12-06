import { useMemo, useState } from "react";
import { ChevronLeft, Check, Wrench, MessageCircle, RotateCcw } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { CATEGORIE, ATTREZZI, leggiAttrezzi, salvaAttrezzi, adatta, quanti, capienzaKg } from "@/lib/attrezzatura";
import SitorPolpo from "@/components/SitorPolpo";

// V145 — LA TUA ATTREZZATURA (/attrezzatura). Dalle mani a casa al forno a platea in laboratorio: scegli cosa hai,
// e ogni ricetta di MikiLab e ogni risposta di Sitor si adattano a quello. Salvato solo nel telefono.

const PROVA = { name: "Pane casereccio", menu_category: "pane", hydration_percent: 70, mix_minutes: 12, bake_temp: 240, bake_minutes: 40, flour_grams: 1000, preferment_type: "biga" };
const PRESET = [
  { k: "casa", t: ["Cucina di casa", "Küche zu Hause", "Home kitchen"], ids: ["mani", "forno_statico", "frigo", "bilancia_1g", "forno_luce"] },
  { k: "appassionato", t: ["Appassionato", "Hobbybäcker", "Keen home baker"], ids: ["planetaria", "forno_ventilato", "pietra", "ghisa", "frigo", "bilancia_1g", "bilancia_01g", "termometro", "cestini", "lametta", "tarocco"] },
  { k: "laboratorio", t: ["Laboratorio", "Backstube", "Bakery"], ids: ["spirale", "forno_platea", "cella", "cella_ritardata", "bilancia_1g", "bilancia_01g", "termometro", "phmetro", "cestini", "telo", "lametta", "tarocco", "pala", "abbattitore", "sfogliatrice", "pirottini", "infilzatore"] },
];

export default function Attrezzatura({ onBack }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const L = lang === "de" || lang === "en" ? lang : "it";
  const [m, setM] = useState(leggiAttrezzi);
  const salva = (o) => setM(salvaAttrezzi(o));
  const toggle = (a) => {
    const o = { ...m };
    if (o[a.id]) delete o[a.id]; else o[a.id] = a.cap ? { cap: "" } : true;
    salva(o);
  };
  const setCap = (id, v) => salva({ ...m, [id]: { cap: v } });
  const preset = (p) => { const o = {}; p.ids.forEach((id) => { const a = ATTREZZI.find((x) => x.id === id); o[id] = a && a.cap ? { cap: (m[id] && m[id].cap) || "" } : true; }); salva(o); };
  const esempio = useMemo(() => { try { return adatta(PROVA, 1000, m, lang); } catch { return []; } }, [m, lang]);
  const n = quanti(m);

  return (
    <div data-testid="attrezzatura-page" className="space-y-5 max-w-3xl mx-auto">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>

      <section className="mk-hero-brace rounded-[1.75rem] overflow-hidden text-[#f8ead6] sm:grid sm:grid-cols-[1fr_220px]">
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f2c66d]">{tri("Sitor si adatta a te", "Sitor passt sich dir an", "Sitor adapts to you")}</p>
          <h1 className="font-display text-[30px] sm:text-4xl font-black leading-[1.05] mt-1">{tri("La tua attrezzatura", "Deine Ausstattung", "Your equipment")}</h1>
          <p className="text-[14.5px] text-[#f8ead6]/85 mt-2 leading-snug">{tri(
            "Dalle mani e il forno di casa fino alla spirale e al forno a platea. Dimmi cosa hai: ogni ricetta ti dirà come impastare, che acqua usare, come cuocere e far lievitare con i tuoi attrezzi. E Sitor, in chat, risponde pensando proprio a quelli.",
            "Von den Händen und dem Backofen zu Hause bis zum Spiralkneter und Etagenofen. Sag mir, was du hast: Jedes Rezept sagt dir, wie du knetest, welches Wasser, wie du backst und garen lässt – mit deinen Geräten. Und Sitor antwortet im Chat genau darauf.",
            "From your hands and home oven to a spiral mixer and a deck oven. Tell me what you have: every recipe will tell you how to mix, what water to use, how to bake and proof with your equipment. And Sitor answers in chat with exactly that in mind.")}</p>
          <p className="text-[12.5px] text-[#f2c66d] mt-2 font-bold">{n ? tri(`${n} attrezzi scelti · salvati solo nel tuo telefono`, `${n} Geräte gewählt · nur auf deinem Handy gespeichert`, `${n} items chosen · saved only on your phone`) : tri("Niente account: resta tutto nel tuo telefono.", "Kein Konto: alles bleibt auf deinem Handy.", "No account: everything stays on your phone.")}</p>
        </div>
        <SitorPolpo testid="attrezzatura-avatar" className="hidden sm:block" />
      </section>

      <section className="space-y-2">
        <p className="text-[12px] font-black uppercase tracking-wider text-muted-foreground">{tri("Parti da qui (poi aggiusti)", "Fang hier an (dann anpassen)", "Start here (then adjust)")}</p>
        <div className="grid grid-cols-3 gap-2">
          {PRESET.map((p) => (
            <button key={p.k} data-testid={`preset-${p.k}`} onClick={() => preset(p)} className="mk-card-grano rounded-2xl px-2 py-3 text-[13px] font-black leading-tight">{p.t[L === "de" ? 1 : L === "en" ? 2 : 0]}</button>
          ))}
        </div>
      </section>

      {CATEGORIE.map((c) => (
        <section key={c.k} className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[12px] font-black uppercase tracking-wider text-primary">{c.t[L]}</p>
          <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {ATTREZZI.filter((a) => a.c === c.k).map((a) => {
              const on = !!m[a.id];
              return (
                <button key={a.id} data-testid={`attrezzo-${a.id}`} onClick={() => toggle(a)} aria-pressed={on}
                  className={`text-left rounded-xl border px-3 py-2.5 text-[13px] font-bold leading-snug flex items-start gap-2 transition-all ${on ? "mk-brace-bg text-[#15110c] border-transparent" : "bg-background border-border hover:border-primary/60"}`}>
                  <span className={`mt-0.5 w-4 h-4 rounded shrink-0 flex items-center justify-center ${on ? "bg-[#15110c] text-[#f2c66d]" : "border border-border"}`}>{on && <Check className="w-3 h-3" />}</span>{a.t[L]}
                </button>
              );
            })}
          </div>
          {ATTREZZI.filter((a) => a.c === c.k && a.cap && m[a.id]).map((a) => (
            <label key={a.id} className="mt-3 block text-[12.5px] text-muted-foreground">{tri(`Capienza: ${a.t.it}`, `Kapazität: ${a.t.de}`, `Capacity: ${a.t.en}`)}
              <input data-testid={`cap-${a.id}`} value={(m[a.id] && m[a.id].cap) || ""} onChange={(e) => setCap(a.id, e.target.value)} placeholder={a.id === "planetaria" ? tri("es. 5 L", "z. B. 5 L", "e.g. 5 L") : tri("es. 25 kg", "z. B. 25 kg", "e.g. 25 kg")}
                className="mt-1 block w-44 bg-background border border-border rounded-lg text-[14px] text-foreground px-2.5 py-1.5 outline-none focus:border-primary" />
              {capienzaKg(m[a.id]) && <span className="block mt-1 text-[12px]">{tri(`≈ ${capienzaKg(m[a.id])} kg di farina per impasto`, `≈ ${capienzaKg(m[a.id])} kg Mehl pro Teig`, `≈ ${capienzaKg(m[a.id])} kg of flour per dough`)}</span>}
            </label>
          ))}
        </section>
      ))}

      <section data-testid="attrezzatura-esempio" className="rounded-2xl border-2 border-primary/40 bg-primary/[0.06] p-4">
        <p className="text-[11px] font-black uppercase tracking-wider text-primary inline-flex items-center gap-1.5"><Wrench className="w-3.5 h-3.5" />{tri("Esempio: un pane casereccio da 1 kg con i tuoi attrezzi", "Beispiel: ein Landbrot mit 1 kg Mehl mit deinen Geräten", "Example: a 1 kg country loaf with your equipment")}</p>
        <ul className="mt-2 space-y-2.5">{esempio.map((r) => <li key={r.k} className="text-[14px] leading-snug"><span className="font-black">{r.t}.</span> <span className="text-foreground/85">{r.d}</span></li>)}</ul>
        <p className="text-[12.5px] text-muted-foreground mt-3">{tri("Lo stesso riquadro lo trovi dentro ogni ricetta, con i numeri di quella ricetta.", "Denselben Kasten findest du in jedem Rezept, mit dessen Zahlen.", "You'll find the same box inside every recipe, with that recipe's numbers.")}</p>
      </section>

      <div className="flex flex-wrap gap-2">
        <button data-testid="attrezzatura-chiedi" onClick={() => { try { window.dispatchEvent(new CustomEvent("mikilab-open-chat")); } catch { /* */ } }} className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-black text-[14px] bg-primary text-primary-foreground"><MessageCircle className="w-4 h-4" />{tri("Chiedi a Sitor con i tuoi attrezzi", "Frag Sitor mit deinen Geräten", "Ask Sitor with your equipment")}</button>
        {n > 0 && <button data-testid="attrezzatura-azzera" onClick={() => salva({})} className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-bold text-[14px] border border-border"><RotateCcw className="w-4 h-4" />{tri("Azzera", "Zurücksetzen", "Reset")}</button>}
      </div>
    </div>
  );
}
