import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, Volume2, Timer, CheckCircle2, Circle, Minus, Plus } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { playTTSLong, stopTTS } from "@/lib/tts";
import LievitoPerRicetta from "@/components/LievitoPerRicetta";

// V143 — IL PANETTONE DI MICHELE, GUIDATO DA SITOR (mikilab.de/panettone-di-michele). La ricetta di Michele per MikiLab:
// due impasti, lievito madre, glassa alle mandorle, sei gusti nati nella sua cucina. Dosi su 1000 g di farina, scalate
// sui pezzi che vuoi fare. Sitor guida passo per passo, legge a voce, ha i timer. Progressi nel browser.

const T = (it, de, en) => ({ it, de, en });
// Formula su 1000 g di farina totale (g)
const PRIMO = [
  ["farina", T("Farina forte (W 350-380)", "Starkes Mehl (W 350-380)", "Strong flour (W 350-380)"), 550],
  ["lm", T("Lievito madre pronto (3 rinfreschi)", "Aktiver Sauerteig (3 Auffrischungen)", "Ready sourdough (3 refreshes)"), 200],
  ["acqua", T("Acqua a 24 °C", "Wasser, 24 °C", "Water at 24 °C"), 260],
  ["zucchero", T("Zucchero", "Zucker", "Sugar"), 160],
  ["tuorli", T("Tuorli", "Eigelb", "Egg yolks"), 170],
  ["burro", T("Burro morbido (18-20 °C)", "Weiche Butter (18-20 °C)", "Soft butter (18-20 °C)"), 250],
];
const SECONDO = [
  ["farina", T("Farina forte", "Starkes Mehl", "Strong flour"), 450],
  ["zucchero", T("Zucchero", "Zucker", "Sugar"), 140],
  ["miele", T("Miele di fiori", "Blütenhonig", "Flower honey"), 50],
  ["tuorli", T("Tuorli (in 3 volte)", "Eigelb (in 3 Portionen)", "Egg yolks (in 3 goes)"), 330],
  ["burro", T("Burro morbido (in 2 volte)", "Weiche Butter (in 2 Portionen)", "Soft butter (in 2 goes)"), 300],
  ["cacao", T("Burro di cacao sciolto (35-40 °C)", "Kakaobutter, geschmolzen (35-40 °C)", "Melted cocoa butter (35-40 °C)"), 10],
  ["sale", T("Sale", "Salz", "Salt"), 9],
  ["acqua", T("Acqua fredda, se serve", "Kaltes Wasser, bei Bedarf", "Cold water, if needed"), 40],
  ["arancia", T("Pasta d'arancia", "Orangenpaste", "Orange paste"), 40],
  ["vaniglia", T("Pasta di vaniglia", "Vanillepaste", "Vanilla paste"), 6],
];
const IMPASTO_TOT = PRIMO.reduce((s, x) => s + x[2], 0) + SECONDO.reduce((s, x) => s + x[2], 0); // ≈ 2965 g
const GUSTI = [
  { k: "limone", t: T("Limone", "Zitrone", "Lemon"), s: [[T("Limone candito a cubetti", "Kandierte Zitrone, gewürfelt", "Candied lemon, diced"), 230], [T("Scorza di limone fresco", "Frische Zitronenschale", "Fresh lemon zest"), 0]] },
  { k: "albicocca", t: T("Albicocca e cioccolato bianco", "Aprikose und weiße Schokolade", "Apricot and white chocolate"), s: [[T("Albicocche morbide a cubetti", "Weiche Aprikosen, gewürfelt", "Soft apricots, diced"), 185], [T("Cioccolato bianco a gocce", "Weiße Schokotropfen", "White chocolate chips"), 130]] },
  { k: "caramello", t: T("Caramello e cocco", "Karamell und Kokos", "Caramel and coconut"), s: [[T("Gocce di caramello", "Karamelltropfen", "Caramel chips"), 55], [T("Crema al caramello salato (a cucchiaini)", "Salzkaramellcreme (teelöffelweise)", "Salted caramel cream (by teaspoon)"), 85], [T("Cocco rapé", "Kokosraspeln", "Desiccated coconut"), 140]] },
  { k: "lotus", t: T("Biscotto caramellato", "Karamellisierter Keks", "Caramelised biscuit"), s: [[T("Biscotti caramellati a pezzi", "Karamellkekse in Stücken", "Caramelised biscuits, broken"), 125], [T("Crema di biscotto (a cucchiaini)", "Kekscreme (teelöffelweise)", "Biscuit spread (by teaspoon)"), 100], [T("Cioccolato bianco a gocce", "Weiße Schokotropfen", "White chocolate chips"), 50]] },
  { k: "noci", t: T("Cioccolato e noci al miele", "Schokolade und Honignüsse", "Chocolate and honey walnuts"), s: [[T("Cioccolato fondente a gocce", "Zartbitter-Schokotropfen", "Dark chocolate chips"), 140], [T("Noci al miele, ben scolate", "Honignüsse, gut abgetropft", "Honey walnuts, well drained"), 115], [T("Arancia candita", "Orangeat", "Candied orange"), 65]] },
  { k: "cioccolato", t: T("Solo cioccolato", "Nur Schokolade", "Just chocolate"), s: [[T("Cioccolato fondente a gocce", "Zartbitter-Schokotropfen", "Dark chocolate chips"), 145], [T("Cioccolato al latte a gocce", "Vollmilch-Schokotropfen", "Milk chocolate chips"), 160]] },
];
const GLASSA = [[T("Zucchero", "Zucker", "Sugar"), 300], [T("Farina di mandorle", "Mandelmehl", "Almond flour"), 100], [T("Farina", "Mehl", "Flour"), 10], [T("Fecola", "Stärke", "Potato starch"), 10], [T("Albume", "Eiweiß", "Egg white"), 100]];
const PEZZI = [[100, "20-25"], [250, "30-35"], [500, "40-50"], [750, "50-55"], [1000, "55-65"]];

const PASSI = [
  { k: "lievito", min: 0, t: T("Il lievito madre", "Der Sauerteig", "The sourdough"), d: T("Il giorno del 1° impasto il lievito si rinfresca 3 volte, ogni 4 ore, a 28 °C. Si usa al picco: raddoppiato, profumo di yogurt, pH 4,1-4,3. Gli orari esatti sono nel riquadro qui sotto.", "Am Tag des 1. Teigs wird der Sauerteig 3-mal alle 4 Stunden bei 28 °C aufgefrischt. Auf dem Höhepunkt verwenden: verdoppelt, Joghurtduft, pH 4,1-4,3. Die genauen Zeiten stehen im Kasten unten.", "On the day of the 1st dough, refresh the starter 3 times, every 4 hours, at 28 °C. Use it at its peak: doubled, smelling of yogurt, pH 4.1-4.3. Exact times are in the box below.") },
  { k: "primo", min: 30, t: T("1° impasto (sera)", "1. Teig (abends)", "1st dough (evening)"), d: T("Nell'impastatrice: farina, acqua e zucchero, poi il lievito a pezzi. Impasta finché la pasta è liscia e lucida (corda). Aggiungi i tuorli in 2 volte, aspettando che ogni volta siano assorbiti. Il burro morbido alla fine, in 2-3 volte. L'impasto deve uscire a 26-27 °C.", "In die Knetmaschine: Mehl, Wasser und Zucker, dann den Sauerteig in Stücken. Kneten, bis der Teig glatt und glänzend ist. Eigelb in 2 Portionen zugeben, jeweils einarbeiten lassen. Die weiche Butter am Ende in 2-3 Portionen. Teigtemperatur 26-27 °C.", "In the mixer: flour, water and sugar, then the starter in pieces. Mix until smooth and glossy. Add the yolks in 2 goes, letting each absorb. Soft butter last, in 2-3 goes. The dough should come out at 26-27 °C.") },
  { k: "lievitazione", min: 12 * 60, t: T("La notte: lievita fino a triplicare", "Die Nacht: gehen lassen bis zum Dreifachen", "Overnight: rise until tripled"), d: T("In un contenitore alto, coperto, a 26-27 °C per circa 12 ore. È pronto quando ha triplicato e la cupola è appena piatta. Se la casa è fredda, forno spento con la luce accesa.", "In einem hohen, abgedeckten Behälter bei 26-27 °C etwa 12 Stunden. Bereit, wenn er sich verdreifacht hat und die Kuppel gerade flach wird. Bei kalter Küche: Ofen aus, Licht an.", "In a tall covered container at 26-27 °C for about 12 hours. Ready when tripled and the dome is just flattening. If the house is cold, oven off with the light on.") },
  { k: "secondo", min: 50, t: T("2° impasto (mattina)", "2. Teig (morgens)", "2nd dough (morning)"), d: T("Il 1° impasto con la farina: impasta fino a corda (se serve, un filo d'acqua fredda). Zucchero e miele in 2 volte. I tuorli in 3 volte, sempre aspettando che la pasta torni liscia. Poi il sale. Il burro in 2 volte e il burro di cacao a filo. Per ultimi arancia e vaniglia. Impasto liscio, elastico, a 26-27 °C.", "Den 1. Teig mit dem Mehl auskneten (bei Bedarf etwas kaltes Wasser). Zucker und Honig in 2 Portionen. Eigelb in 3 Portionen, jeweils bis der Teig wieder glatt ist. Dann Salz. Butter in 2 Portionen, Kakaobutter in dünnem Strahl. Zuletzt Orange und Vanille. Glatter, elastischer Teig, 26-27 °C.", "The 1st dough with the flour: mix until smooth (a dash of cold water if needed). Sugar and honey in 2 goes. Yolks in 3 goes, each time until smooth again. Then salt. Butter in 2 goes, cocoa butter in a thin stream. Orange and vanilla last. Smooth, elastic dough at 26-27 °C.") },
  { k: "gusti", min: 10, t: T("Dividi e metti i gusti", "Teilen und Sorten einarbeiten", "Divide and add the flavours"), d: T("Pesa l'impasto per ogni gusto (vedi sopra) e incorpora le sospensioni a mano o a velocità minima, senza strappare. Creme e caramello a cucchiaini, all'ultimo. Le noci al miele ben scolate.", "Teig je Sorte abwiegen (siehe oben) und die Einlagen von Hand oder auf kleinster Stufe einarbeiten, ohne zu reißen. Cremes und Karamell teelöffelweise ganz zum Schluss. Honignüsse gut abgetropft.", "Weigh the dough for each flavour (see above) and fold in the inclusions by hand or on the lowest speed, without tearing. Creams and caramel by teaspoon, last. Honey walnuts well drained.") },
  { k: "puntata", min: 45, t: T("Riposo in massa", "Teigruhe", "Bench rest"), d: T("45 minuti a 28 °C, coperto.", "45 Minuten bei 28 °C, abgedeckt.", "45 minutes at 28 °C, covered.") },
  { k: "forma", min: 30, t: T("Spezza e pirla", "Abwiegen und rundwirken", "Divide and round"), d: T("Spezza al peso (pezzo × 1,15), pirla, 30 minuti di riposo scoperto, pirla di nuovo ben teso e metti nel pirottino.", "Abwiegen (Stück × 1,15), rundwirken, 30 Minuten offen ruhen lassen, nochmals straff rundwirken und in die Form setzen.", "Divide by weight (piece × 1.15), round, rest 30 minutes uncovered, round again tightly and place in the case.") },
  { k: "appretto", min: 6 * 60, t: T("Lievitazione nei pirottini", "Gare in der Form", "Proof in the cases"), d: T("A 28 °C, coperti, 5-7 ore. Pronti quando l'impasto è a circa 1 cm dal bordo e la cupola è tonda e tesa. I grandi (500 g e più) ci mettono di più: non avere fretta.", "Bei 28 °C abgedeckt 5-7 Stunden. Bereit, wenn der Teig etwa 1 cm unter dem Rand ist und die Kuppel rund und gespannt. Große (ab 500 g) brauchen länger: keine Eile.", "At 28 °C, covered, 5-7 hours. Ready when the dough is about 1 cm below the rim and the dome is round and taut. Big ones (500 g+) take longer: don't rush.") },
  { k: "forno", min: 45, t: T("Glassa e forno", "Glasur und Ofen", "Glaze and oven"), d: T("Forno di casa STATICO (calore sopra e sotto, niente ventola) a 160 °C, già caldo da 20 minuti. Pirottini scoperti 15 minuti per fare la pelle, poi glassa con la sac à poche lasciando 1 cm dal bordo, mandorle e zucchero a velo. Sforna solo a 92 °C al cuore (sonda).", "Haushaltsofen OBER-/UNTERHITZE (ohne Lüfter) auf 160 °C, seit 20 Minuten vorgeheizt. Formen 15 Minuten offen lassen, damit sich eine Haut bildet, dann mit dem Spritzbeutel glasieren, 1 cm Rand frei, Mandeln und Puderzucker. Erst bei 92 °C Kerntemperatur herausnehmen.", "Home oven on CONVENTIONAL (top and bottom heat, no fan) at 160 °C, preheated for 20 minutes. Leave the cases uncovered 15 minutes to form a skin, then pipe the glaze leaving 1 cm from the edge, almonds and icing sugar. Take out only at 92 °C at the core (probe).") },
  { k: "testa", min: 12 * 60, t: T("A testa in giù", "Kopfüber", "Upside down"), d: T("Appena sfornati, infilza la base con gli spiedi e appendili a testa in giù per 10-12 ore. Poi nel sacchetto per alimenti, chiuso bene.", "Sofort nach dem Backen unten mit Spießen durchstechen und 10-12 Stunden kopfüber hängen. Dann in einen Lebensmittelbeutel, gut verschlossen.", "Straight out of the oven, skewer the base and hang them upside down for 10-12 hours. Then into a food bag, sealed tight.") },
];

const KEY = "mikilab_panettone_michele";
const leggi = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; } };

export default function PanettoneMichele({ onBack }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const L = (o) => (o && (o[lang] || o.it)) || "";
  const [st, setSt] = useState(() => ({ pezzi: { 250: 4, 500: 1 }, gusti: { limone: 1, albicocca: 1, caramello: 1, noci: 1, lotus: 0, cioccolato: 0 }, fatti: {}, ...leggi() }));
  const [timer, setTimer] = useState(null); // { k, fine }
  const [ora, setOra] = useState(Date.now());
  const tick = useRef(null);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* */ } }, [st]);
  useEffect(() => { if (!timer) return undefined; tick.current = setInterval(() => setOra(Date.now()), 1000); return () => clearInterval(tick.current); }, [timer]);
  useEffect(() => () => stopTTS(), []);

  const pesoPezzi = Object.entries(st.pezzi).reduce((s, [g, n]) => s + Number(g) * 1.15 * (Number(n) || 0), 0); // impasto + sospensioni
  const quote = Object.entries(st.gusti).filter(([, v]) => v > 0);
  const totQuote = quote.reduce((s, [, v]) => s + v, 0) || 1;
  // impasto con sospensioni ≈ impasto × 1,32 (sospensioni ~32% sull'impasto)
  const impasto = pesoPezzi / 1.32;
  const k = impasto / IMPASTO_TOT; // fattore sulla formula da 1000 g di farina
  const g = (x) => Math.round(x * k);
  const farina = Math.round(1000 * k);
  const flourRecipe = useMemo(() => ({ name: "Panettone di Michele", menu_category: "panettoni", preferment_type: "lm", flour_grams: 1000, sourdough_grams: 200 }), []);

  const setPezzi = (peso, d) => setSt((s) => ({ ...s, pezzi: { ...s.pezzi, [peso]: Math.max(0, (Number(s.pezzi[peso]) || 0) + d) } }));
  const setGusto = (kk, d) => setSt((s) => ({ ...s, gusti: { ...s.gusti, [kk]: Math.max(0, (Number(s.gusti[kk]) || 0) + d) } }));
  const segna = (kk) => setSt((s) => ({ ...s, fatti: { ...s.fatti, [kk]: !s.fatti[kk] } }));
  const leggiVoce = (p) => playTTSLong(`${L(p.t)}. ${L(p.d)}`, { lang });
  const avviaTimer = (p) => setTimer({ k: p.k, fine: Date.now() + p.min * 60000 });
  const resto = timer ? Math.max(0, timer.fine - ora) : 0;
  const fmt = (ms) => { const s = Math.round(ms / 1000); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const ss = s % 60; return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`; };

  return (
    <div data-testid="panettone-michele" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-6">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="rounded-3xl overflow-hidden relative text-[#fff8ec]" style={{ background: "linear-gradient(135deg,#3a1d0e 0%,#7a3b1d 55%,#c9a24a 100%)" }}>
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-90">{tri("Grandi lievitati · guidato da Sitor", "Festtagsgebäck · mit Sitor", "Enriched doughs · guided by Sitor")}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-black mt-1 leading-tight">{tri("Il panettone di Michele", "Micheles Panettone", "Michele's panettone")}</h1>
          <p className="text-[14.5px] mt-2 opacity-95 max-w-lg">{tri("Due impasti, il suo lievito madre, la glassa alle mandorle e sei gusti nati nella sua cucina. Scegli quanti ne fai: Sitor calcola tutto e ti guida passo per passo.", "Zwei Teige, sein Sauerteig, Mandelglasur und sechs Sorten aus seiner Küche. Wähle, wie viele du backst: Sitor rechnet alles und führt dich Schritt für Schritt.", "Two doughs, his sourdough, almond glaze and six flavours born in his kitchen. Choose how many you make: Sitor calculates everything and guides you step by step.")}</p>
        </div>
      </header>

      <section className="rounded-3xl border border-border bg-card p-4 space-y-3">
        <h2 className="font-display text-xl font-black">{tri("1. Quanti panettoni?", "1. Wie viele Panettoni?", "1. How many panettoni?")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PEZZI.map(([peso]) => (
            <div key={peso} className="rounded-xl border border-border p-2 text-center">
              <p className="text-[12px] font-bold text-muted-foreground">{peso >= 1000 ? "1 kg" : `${peso} g`}</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <button aria-label="-" onClick={() => setPezzi(peso, -1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                <span className="font-black text-lg w-5">{st.pezzi[peso] || 0}</span>
                <button aria-label="+" onClick={() => setPezzi(peso, 1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[13px] text-muted-foreground">{tri(`Farina totale: ${farina} g · impasto ${Math.round(impasto)} g + gusti`, `Mehl gesamt: ${farina} g · Teig ${Math.round(impasto)} g + Sorten`, `Total flour: ${farina} g · dough ${Math.round(impasto)} g + flavours`)}</p>
      </section>

      {farina > 0 && (<>
        <section className="rounded-3xl border border-border bg-card p-4 space-y-3">
          <h2 className="font-display text-xl font-black">{tri("2. I gusti", "2. Die Sorten", "2. The flavours")}</h2>
          <p className="text-[12.5px] text-muted-foreground -mt-2">{tri("Le parti dividono l'impasto: 2 parti = il doppio di impasto per quel gusto.", "Die Anteile teilen den Teig: 2 Anteile = doppelt so viel Teig für diese Sorte.", "Shares split the dough: 2 shares = twice the dough for that flavour.")}</p>
          {GUSTI.map((gu) => {
            const parti = st.gusti[gu.k] || 0; const pasta = impasto * parti / totQuote;
            return (
              <div key={gu.k} className={`rounded-2xl border p-3 ${parti ? "border-primary/50" : "border-border opacity-60"}`}>
                <div className="flex items-center gap-2">
                  <span className="font-black flex-1">{L(gu.t)}</span>
                  <button onClick={() => setGusto(gu.k, -1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                  <span className="font-black w-5 text-center">{parti}</span>
                  <button onClick={() => setGusto(gu.k, 1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
                </div>
                {parti > 0 && <ul className="mt-2 text-[13px] space-y-0.5">
                  <li className="font-bold">{tri("Impasto", "Teig", "Dough")}: {Math.round(pasta)} g</li>
                  {gu.s.map(([n, x]) => <li key={L(n)}>{L(n)}{x ? `: ${Math.round(pasta * x / 1000)} g` : ""}</li>)}
                </ul>}
              </div>
            );
          })}
        </section>

        <section className="rounded-3xl border border-border bg-card p-4">
          <h2 className="font-display text-xl font-black">{tri("3. Le dosi", "3. Die Mengen", "3. The amounts")}</h2>
          {[[tri("1° impasto", "1. Teig", "1st dough"), PRIMO], [tri("2° impasto", "2. Teig", "2nd dough"), SECONDO]].map(([titolo, lista]) => (
            <div key={titolo} className="mt-3">
              <p className="text-[12px] font-black uppercase tracking-wider text-primary">{titolo}</p>
              <ul className="mt-1 divide-y divide-border">{lista.map(([kk, n, x]) => <li key={kk} className="flex justify-between py-1.5 text-[14px]"><span>{L(n)}</span><b>{g(x)} g</b></li>)}</ul>
            </div>
          ))}
          <div className="mt-3">
            <p className="text-[12px] font-black uppercase tracking-wider text-primary">{tri("Glassa (per circa 10 panettoni da 250 g)", "Glasur (für etwa 10 Panettoni à 250 g)", "Glaze (for about ten 250 g panettoni)")}</p>
            <ul className="mt-1 divide-y divide-border">{GLASSA.map(([n, x]) => <li key={L(n)} className="flex justify-between py-1.5 text-[14px]"><span>{L(n)}</span><b>{x} g</b></li>)}</ul>
          </div>
          <p className="text-[12px] text-muted-foreground mt-3">{tri("Tempi di forno a 160 °C statico (sempre fino a 92 °C al cuore):", "Backzeiten bei 160 °C Ober-/Unterhitze (immer bis 92 °C Kern):", "Baking times at 160 °C conventional (always to 92 °C core):")} {PEZZI.map(([p, t]) => `${p >= 1000 ? "1 kg" : `${p} g`} ${t}′`).join(" · ")}</p>
        </section>

        <LievitoPerRicetta recipe={flourRecipe} flour={farina} />

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-black">{tri("4. Sitor ti guida", "4. Sitor führt dich", "4. Sitor guides you")}</h2>
          {PASSI.map((p, i) => {
            const fatto = !!st.fatti[p.k]; const mio = timer && timer.k === p.k;
            return (
              <div key={p.k} data-testid={`passo-${p.k}`} className={`rounded-2xl border p-4 ${fatto ? "border-emerald-600/40 bg-emerald-600/5" : "border-border bg-card"}`}>
                <div className="flex items-start gap-3">
                  <button onClick={() => segna(p.k)} className="mt-0.5 shrink-0" aria-label="fatto">{fatto ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <Circle className="w-6 h-6 text-muted-foreground" />}</button>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-muted-foreground">{tri("Passo", "Schritt", "Step")} {i + 1}/{PASSI.length}</p>
                    <h3 className="font-black text-[16px] leading-tight">{L(p.t)}</h3>
                    <p className="text-[14px] text-foreground/85 leading-snug mt-1">{L(p.d)}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button onClick={() => leggiVoce(p)} className="inline-flex items-center gap-1 text-[12.5px] font-bold px-3 py-1.5 rounded-lg border border-border"><Volume2 className="w-4 h-4" />{tri("Sitor, leggi", "Sitor, lies vor", "Sitor, read it")}</button>
                      {p.min > 0 && <button onClick={() => avviaTimer(p)} className="inline-flex items-center gap-1 text-[12.5px] font-bold px-3 py-1.5 rounded-lg border border-border"><Timer className="w-4 h-4" />{mio ? fmt(resto) : `${p.min >= 60 ? `${Math.round(p.min / 60)} h` : `${p.min} min`}`}</button>}
                    </div>
                    {mio && resto === 0 && <p className="mt-2 text-[13px] font-black text-primary">{tri("Tempo! Controlla l'impasto prima di andare avanti.", "Zeit! Prüfe den Teig, bevor du weitermachst.", "Time! Check the dough before moving on.")}</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
        <p className="text-[12px] text-muted-foreground leading-snug">{tri("Ricetta di Michele per MikiLab, con dosi e gusti suoi. Le dosi sono nuove: la prima volta segui l'impasto più dell'orologio. I progressi restano nel tuo telefono.", "Micheles Rezept für MikiLab, mit seinen Mengen und Sorten. Die Mengen sind neu: beim ersten Mal zählt der Teig mehr als die Uhr. Der Fortschritt bleibt auf deinem Handy.", "Michele's recipe for MikiLab, with his own amounts and flavours. The amounts are new: the first time, follow the dough more than the clock. Progress stays on your phone.")}</p>
      </>)}
    </div>
  );
}
