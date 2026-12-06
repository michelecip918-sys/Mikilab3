// V145 — LA TUA ATTREZZATURA, E SITOR SI ADATTA. Chi usa MikiLab dice una volta sola cosa ha in cucina o in
// laboratorio (impastatrice, forno, lievitazione, misure, pasticceria). Da quel momento:
// 1) in ogni ricetta il riquadro «Con la tua attrezzatura» dice come impastare, che temperatura d'acqua usare,
//    come cuocere e come far lievitare CON QUELLO CHE HAI (regole del mestiere di Michele, niente IA, niente rete);
// 2) Sitor in chat riceve l'elenco e adatta ogni risposta a quegli attrezzi.
// Salvato SOLO nel telefono, nella stessa chiave di prima (mikilab_my_tools): chi aveva già scelto i suoi attrezzi
// li ritrova. Valori: true, oppure { cap: "5 L" } per le impastatrici.

export const KEY = "mikilab_my_tools";
const T = (it, de, en) => ({ it, de, en });

export const CATEGORIE = [
  { k: "impasto", t: T("Impastare", "Kneten", "Mixing") },
  { k: "cottura", t: T("Cuocere", "Backen", "Baking") },
  { k: "lievitazione", t: T("Far lievitare", "Gare", "Proofing") },
  { k: "misure", t: T("Misurare", "Messen", "Measuring") },
  { k: "lavoro", t: T("Formare e incidere", "Formen und Einschneiden", "Shaping and scoring") },
  { k: "pasticceria", t: T("Pasticceria e grandi lievitati", "Konditorei und große Hefeteige", "Pastry and enriched doughs") },
];

// cap: true → chiede la capienza. attrito: °C che l'impasto guadagna impastando (regola del forno).
export const ATTREZZI = [
  { id: "mani", c: "impasto", t: T("Solo mani", "Nur Hände", "Hands only"), attrito: 2 },
  { id: "planetaria", c: "impasto", t: T("Planetaria (gancio)", "Küchenmaschine (Knethaken)", "Stand mixer (dough hook)"), cap: true, attrito: 10 },
  { id: "spirale", c: "impasto", t: T("Impastatrice a spirale", "Spiralkneter", "Spiral mixer"), cap: true, attrito: 6 },
  { id: "forcella", c: "impasto", t: T("Impastatrice a forcella", "Gabelkneter", "Fork mixer"), cap: true, attrito: 4 },
  { id: "tuffanti", c: "impasto", t: T("Impastatrice a bracci tuffanti", "Hubkneter", "Double-arm mixer"), cap: true, attrito: 3 },
  { id: "bimby", c: "impasto", t: T("Bimby / Thermomix", "Thermomix", "Thermomix"), attrito: 12 },
  { id: "macchina_pane", c: "impasto", t: T("Macchina del pane", "Brotbackautomat", "Bread machine"), attrito: 8 },
  { id: "forno_statico", c: "cottura", t: T("Forno di casa statico", "Backofen Ober-/Unterhitze", "Home oven, conventional") },
  { id: "forno_ventilato", c: "cottura", t: T("Forno di casa ventilato", "Backofen Umluft", "Home oven, fan") },
  { id: "forno_vapore", c: "cottura", t: T("Forno con vapore (combinato)", "Ofen mit Dampf (Kombi)", "Steam/combi oven") },
  { id: "forno_pizza", c: "cottura", t: T("Fornetto pizza elettrico (400 °C+)", "Elektrischer Pizzaofen (400 °C+)", "Electric pizza oven (400 °C+)") },
  { id: "forno_legna", c: "cottura", t: T("Forno a legna", "Holzofen", "Wood-fired oven") },
  { id: "forno_platea", c: "cottura", t: T("Forno a platea professionale", "Etagenofen", "Deck oven") },
  { id: "forno_convezione", c: "cottura", t: T("Forno a convezione professionale", "Profi-Konvektionsofen", "Pro convection oven") },
  { id: "pietra", c: "cottura", t: T("Pietra refrattaria", "Pizzastein", "Baking stone") },
  { id: "acciaio", c: "cottura", t: T("Piastra d'acciaio (baking steel)", "Backstahl", "Baking steel") },
  { id: "ghisa", c: "cottura", t: T("Pentola in ghisa con coperchio", "Gusseisentopf mit Deckel", "Cast iron pot with lid") },
  { id: "teglia_ferro", c: "cottura", t: T("Teglia in ferro blu", "Blaublech", "Blue steel pan") },
  { id: "frigo", c: "lievitazione", t: T("Frigorifero (4 °C)", "Kühlschrank (4 °C)", "Fridge (4 °C)") },
  { id: "cella", c: "lievitazione", t: T("Cella di lievitazione", "Gärschrank", "Proofing cabinet") },
  { id: "cella_ritardata", c: "lievitazione", t: T("Cella fermalievitazione", "Gärunterbrecher", "Retarder-proofer") },
  { id: "forno_luce", c: "lievitazione", t: T("Forno spento con la luce accesa", "Ofen aus, Licht an", "Oven off, light on") },
  { id: "cassetta", c: "lievitazione", t: T("Cassette per impasti con coperchio", "Teigwannen mit Deckel", "Dough boxes with lid") },
  { id: "bilancia_1g", c: "misure", t: T("Bilancia (1 g)", "Waage (1 g)", "Scale (1 g)") },
  { id: "bilancia_01g", c: "misure", t: T("Bilancino (0,1 g)", "Feinwaage (0,1 g)", "Precision scale (0.1 g)") },
  { id: "termometro", c: "misure", t: T("Termometro a sonda", "Einstichthermometer", "Probe thermometer") },
  { id: "phmetro", c: "misure", t: T("pH-metro", "pH-Meter", "pH meter") },
  { id: "termometro_forno", c: "misure", t: T("Termometro da forno", "Ofenthermometer", "Oven thermometer") },
  { id: "cestini", c: "lavoro", t: T("Cestini di lievitazione (banneton)", "Gärkörbchen", "Proofing baskets (banneton)") },
  { id: "telo", c: "lavoro", t: T("Telo di lino (couche)", "Bäckerleinen", "Linen couche") },
  { id: "lametta", c: "lavoro", t: T("Lametta per incidere", "Bäckermesser / Klinge", "Scoring lame") },
  { id: "tarocco", c: "lavoro", t: T("Tarocco e raschia", "Teigkarte und Teigschaber", "Bowl and bench scrapers") },
  { id: "pala", c: "lavoro", t: T("Pala da infornare", "Einschießer", "Peel") },
  { id: "spruzzino", c: "lavoro", t: T("Spruzzino d'acqua", "Wassersprüher", "Water sprayer") },
  { id: "pirottini", c: "pasticceria", t: T("Pirottini per panettone", "Panettone-Papierformen", "Panettone paper moulds") },
  { id: "infilzatore", c: "pasticceria", t: T("Infilzatore / aghi per capovolgere", "Panettone-Spieße", "Panettone hanging skewers") },
  { id: "sfogliatrice", c: "pasticceria", t: T("Sfogliatrice", "Ausrollmaschine", "Dough sheeter") },
  { id: "abbattitore", c: "pasticceria", t: T("Abbattitore", "Schockfroster", "Blast chiller") },
  { id: "sac_a_poche", c: "pasticceria", t: T("Sac à poche e bocchette", "Spritzbeutel und Tüllen", "Piping bag and tips") },
  { id: "tappetino", c: "pasticceria", t: T("Tappetino in silicone / carta forno", "Silikonmatte / Backpapier", "Silicone mat / baking paper") },
];
const PER_ID = Object.fromEntries(ATTREZZI.map((a) => [a.id, a]));

export function leggiAttrezzi() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; }
}
export function salvaAttrezzi(o) {
  const pulito = {};
  Object.entries(o || {}).forEach(([k, v]) => { if (v) pulito[k] = v; });
  try { localStorage.setItem(KEY, JSON.stringify(pulito)); } catch { /* */ }
  try { window.dispatchEvent(new CustomEvent("mikilab-attrezzi")); } catch { /* */ }
  return pulito;
}
export const ha = (m, id) => !!(m && m[id]);
export const quanti = (m) => Object.values(m || {}).filter(Boolean).length;
const nome = (id, L) => (PER_ID[id] ? PER_ID[id].t[L] || PER_ID[id].t.it : id);

// Capienza in kg di farina: «5 L» → circa 1,2 kg; «2 kg» → 2 kg; «20» → 20 kg (pro) o 20 L.
export function capienzaKg(v) {
  const s = String((v && v.cap) || "").toLowerCase().replace(",", ".");
  const n = parseFloat(s); if (!n || n <= 0) return null;
  if (/kg/.test(s)) return n;
  if (/l\b|lt|litr/.test(s)) return Math.round(n * 0.25 * 10) / 10; // planetaria: ~250 g di farina per litro di ciotola
  return n >= 15 ? n : Math.round(n * 0.25 * 10) / 10;
}

// Una riga per Sitor: «Impastatrice a spirale (cap. 10 kg); Forno di casa ventilato; Termometro a sonda»
export function attrezziPerSitor(L = "it") {
  const m = leggiAttrezzi();
  return Object.keys(m).filter((k) => m[k]).map((k) => {
    const v = m[k];
    const cap = v && typeof v === "object" && v.cap ? ` (${L === "de" ? "Kap." : L === "en" ? "cap." : "cap."} ${v.cap})` : "";
    return nome(k, L) + cap;
  }).join("; ");
}

function tipo(r) {
  const c = String(r.menu_category || "").toLowerCase(); const n = String(r.name || "");
  if (c === "panettoni" || /panettone|pandoro|colomba|veneziana|stollen/i.test(n)) return "grande";
  if (c === "viennoiserie" || c === "pasticceria") return "dolce";
  if (c === "pizza") return "pizza";
  if (c === "focacce") return "focaccia";
  if (c === "fritti" || /fritt/i.test(String(r.oven_type || ""))) return "fritto";
  return "pane";
}

const arr5 = (x) => Math.round(x / 5) * 5;

// Le regole: per questa ricetta, con questi attrezzi, cosa cambia. Restituisce [{k, t, d}] già nella lingua giusta.
export function adatta(recipe, flour, m, lang = "it", extra = {}) {
  const L = lang === "de" || lang === "en" ? lang : "it";
  const tr = (it, de, en) => (L === "de" ? de : L === "en" ? en : it);
  const out = [];
  if (!recipe) return out;
  const tp = tipo(recipe);
  const idro = Number(recipe.hydration_percent) || 0;
  const mix = Number(recipe.mix_minutes) || (tp === "grande" ? 25 : tp === "dolce" ? 15 : 12);
  const t0 = Number(recipe.bake_temp) || 0;
  const min = Number(recipe.bake_minutes) || 0;
  const kg = (Number(flour) || Number(recipe.flour_grams) || 0) / 1000;

  // ---------- IMPASTARE ----------
  const capOf = (id) => capienzaKg(m[id]);
  if (ha(m, "spirale")) {
    const v1 = Math.max(3, Math.round(mix * 0.4)), v2 = Math.max(2, Math.round(mix * 0.35));
    const cap = capOf("spirale");
    out.push({ k: "impasto", t: tr("Impastatrice a spirale", "Spiralkneter", "Spiral mixer"), d: tr(
      `${v1} minuti in 1ª velocità finché non vedi più farina, poi ${v2} minuti in 2ª fino all'incordatura.${idro >= 70 ? " L'acqua oltre il 65% aggiungila a filo in 2ª (bassinage)." : ""}${tp === "grande" || tp === "dolce" ? " Burro a pezzetti morbidi solo a impasto incordato, sempre in 1ª." : ""}${cap && kg > cap ? ` Attenzione: ${kg.toFixed(1)} kg di farina superano la capienza (${cap} kg): dividi in ${Math.ceil(kg / cap)} impasti.` : ""}`,
      `${v1} Minuten im 1. Gang, bis kein Mehl mehr sichtbar ist, dann ${v2} Minuten im 2. Gang bis zur Glutenbildung.${idro >= 70 ? " Wasser über 65% im 2. Gang langsam zugeben (Bassinage)." : ""}${tp === "grande" || tp === "dolce" ? " Weiche Butterstücke erst bei ausgeknetetem Teig, immer im 1. Gang." : ""}${cap && kg > cap ? ` Achtung: ${kg.toFixed(1)} kg Mehl übersteigen die Kapazität (${cap} kg): in ${Math.ceil(kg / cap)} Teige teilen.` : ""}`,
      `${v1} minutes on speed 1 until no flour is visible, then ${v2} minutes on speed 2 until the gluten is developed.${idro >= 70 ? " Add water above 65% slowly on speed 2 (bassinage)." : ""}${tp === "grande" || tp === "dolce" ? " Soft butter pieces only once the dough is developed, always on speed 1." : ""}${cap && kg > cap ? ` Careful: ${kg.toFixed(1)} kg of flour exceed the capacity (${cap} kg): split into ${Math.ceil(kg / cap)} doughs.` : ""}`) });
  } else if (ha(m, "planetaria")) {
    const cap = capOf("planetaria");
    out.push({ k: "impasto", t: tr("Planetaria", "Küchenmaschine", "Stand mixer"), d: tr(
      `Gancio, velocità 1-2 per ${Math.round(mix * 1.4)} minuti circa (la planetaria lavora più piano della spirale e scalda di più): fermati a metà, stacca l'impasto dal gancio, riparti.${idro >= 72 ? " Con impasti così idratati tieni da parte il 10% dell'acqua e aggiungila alla fine." : ""}${cap ? ` La tua ciotola regge circa ${cap} kg di farina${kg > cap ? `: qui ne hai ${kg.toFixed(1)}, fai ${Math.ceil(kg / cap)} impasti` : ""}.` : " Non superare il carico indicato dal produttore."}`,
      `Knethaken, Stufe 1-2 für etwa ${Math.round(mix * 1.4)} Minuten (die Küchenmaschine knetet langsamer als ein Spiralkneter und erwärmt mehr): in der Mitte anhalten, Teig vom Haken lösen, weiter.${idro >= 72 ? " Bei so weichen Teigen 10% des Wassers zurückhalten und am Ende zugeben." : ""}${cap ? ` Deine Schüssel fasst etwa ${cap} kg Mehl${kg > cap ? `: hier sind es ${kg.toFixed(1)}, mach ${Math.ceil(kg / cap)} Teige` : ""}.` : " Die Herstellerangabe zur Höchstmenge nicht überschreiten."}`,
      `Dough hook, speed 1-2 for about ${Math.round(mix * 1.4)} minutes (a stand mixer works slower than a spiral and warms the dough more): stop halfway, free the dough from the hook, carry on.${idro >= 72 ? " With such wet doughs hold back 10% of the water and add it at the end." : ""}${cap ? ` Your bowl takes about ${cap} kg of flour${kg > cap ? `: here you have ${kg.toFixed(1)}, make ${Math.ceil(kg / cap)} doughs` : ""}.` : " Don't exceed the manufacturer's maximum load."}`) });
  } else if (ha(m, "forcella") || ha(m, "tuffanti")) {
    out.push({ k: "impasto", t: tr("Forcella / bracci tuffanti", "Gabel- / Hubkneter", "Fork / double-arm mixer"), d: tr(
      `Impastano piano e scaldano poco: conta circa ${Math.round(mix * 1.6)} minuti e controlla la maglia glutinica col velo. Ottime per lievito madre e grandi lievitati.`,
      `Kneten langsam und erwärmen wenig: rechne mit etwa ${Math.round(mix * 1.6)} Minuten und prüfe das Glutennetz mit der Fensterprobe. Ideal für Sauerteig und große Hefeteige.`,
      `They mix gently and add little heat: allow about ${Math.round(mix * 1.6)} minutes and check the gluten with the windowpane test. Great for sourdough and enriched doughs.`) });
  } else if (ha(m, "bimby")) {
    out.push({ k: "impasto", t: tr("Bimby / Thermomix", "Thermomix", "Thermomix"), d: tr(
      `Modalità impasto (spiga) 2-3 minuti, poi a mano 2 minuti sul tavolo. Massimo circa 500 g di farina per volta${kg > 0.5 ? `: qui ne hai ${Math.round(kg * 1000)} g, fai ${Math.ceil(kg / 0.5)} impasti` : ""}. Scalda tanto: acqua fredda di frigo.${tp === "grande" ? " Per il panettone non è adatto: meglio a mano o in planetaria." : ""}`,
      `Teigmodus (Ähre) 2-3 Minuten, dann 2 Minuten von Hand. Höchstens etwa 500 g Mehl pro Durchgang${kg > 0.5 ? `: hier sind es ${Math.round(kg * 1000)} g, mach ${Math.ceil(kg / 0.5)} Teige` : ""}. Erwärmt stark: kaltes Wasser aus dem Kühlschrank.${tp === "grande" ? " Für Panettone nicht geeignet: besser von Hand oder Küchenmaschine." : ""}`,
      `Dough mode 2-3 minutes, then 2 minutes by hand. At most about 500 g of flour per batch${kg > 0.5 ? `: here you have ${Math.round(kg * 1000)} g, make ${Math.ceil(kg / 0.5)} doughs` : ""}. It heats a lot: use fridge-cold water.${tp === "grande" ? " Not suited to panettone: better by hand or stand mixer." : ""}`) });
  } else if (ha(m, "macchina_pane")) {
    out.push({ k: "impasto", t: tr("Macchina del pane", "Brotbackautomat", "Bread machine"), d: tr(
      "Usala solo col programma «impasto», poi forma e cuoci in forno: così il pane resta quello della ricetta. Rispetta la quantità massima della macchina.",
      "Nur mit dem Programm «Teig» verwenden, dann formen und im Ofen backen: so bleibt das Brot wie im Rezept. Höchstmenge der Maschine beachten.",
      "Use only the «dough» programme, then shape and bake in the oven: that keeps the bread true to the recipe. Respect the machine's maximum.") });
  } else if (ha(m, "mani") || !quanti(m)) {
    out.push({ k: "impasto", t: tr("A mano", "Von Hand", "By hand"), d: idro >= 70 ? tr(
      "Impasto morbido: non aggiungere farina. Mescola, 30 minuti di riposo, poi 3-4 serie di pieghe (stretch & fold) ogni 30 minuti in ciotola: la maglia si forma da sola.",
      "Weicher Teig: kein Mehl zugeben. Mischen, 30 Minuten Ruhe, dann 3-4 Runden Dehnen und Falten alle 30 Minuten in der Schüssel: das Gerüst bildet sich von selbst.",
      "Soft dough: don't add flour. Mix, rest 30 minutes, then 3-4 sets of stretch & folds every 30 minutes in the bowl: the gluten builds itself.") : tr(
      `Impasta ${Math.max(8, Math.round(mix * 1.2))} minuti sul tavolo spingendo col palmo e ripiegando; se si strappa, 10 minuti di riposo e riprendi.${tp === "grande" ? " Il burro aggiungilo in 3 volte, sempre a impasto liscio." : ""}`,
      `${Math.max(8, Math.round(mix * 1.2))} Minuten auf dem Tisch kneten, mit dem Handballen schieben und falten; reißt er, 10 Minuten ruhen lassen und weiter.${tp === "grande" ? " Butter in 3 Portionen, immer bei glattem Teig." : ""}`,
      `Knead ${Math.max(8, Math.round(mix * 1.2))} minutes on the table, pushing with the heel of your hand and folding; if it tears, rest 10 minutes and carry on.${tp === "grande" ? " Add the butter in 3 goes, always into a smooth dough." : ""}`) });
  }

  // ---------- TEMPERATURA DELL'ACQUA (regola del fornaio) ----------
  const imp = ["spirale", "planetaria", "forcella", "tuffanti", "bimby", "macchina_pane", "mani"].find((id) => ha(m, id)) || "mani";
  const attrito = PER_ID[imp].attrito;
  const stanza = Number(extra.cucina) || 22;
  const target = tp === "grande" || tp === "dolce" ? 26 : tp === "pizza" ? 23 : 25;
  let acqua = Math.round(target * 3 - stanza - stanza - attrito); // T acqua = 3×T impasto − T farina − T ambiente − attrito
  if (/lievito madre|^lm$|licoli/i.test(String(recipe.preferment_type || ""))) acqua = Math.round(target * 4 - stanza * 3 - attrito); // col lievito madre si conta anche il lievito (4 fattori)
  acqua = Math.max(2, Math.min(40, acqua));
  out.push({ k: "acqua", t: tr("L'acqua alla temperatura giusta", "Wasser mit der richtigen Temperatur", "Water at the right temperature"), d: tr(
    `Per avere l'impasto a ${target} °C con ${nome(imp, "it").toLowerCase()} e la cucina a ${stanza} °C, usa l'acqua a circa ${acqua} °C${acqua <= 6 ? " (acqua di frigo, anche con un po' di ghiaccio)" : ""}.${ha(m, "termometro") ? " Misura l'impasto col termometro a fine impasto: deve stare tra " + (target - 1) + " e " + (target + 1) + " °C." : " Con un termometro a sonda saresti preciso al grado."}`,
    `Damit der Teig mit ${nome(imp, "de")} und ${stanza} °C Raumtemperatur ${target} °C hat, nimm Wasser mit etwa ${acqua} °C${acqua <= 6 ? " (Kühlschrankwasser, auch mit etwas Eis)" : ""}.${ha(m, "termometro") ? " Miss den Teig am Ende mit dem Thermometer: " + (target - 1) + "-" + (target + 1) + " °C." : " Mit einem Einstichthermometer wärst du gradgenau."}`,
    `To get the dough to ${target} °C with your ${nome(imp, "en").toLowerCase()} and a ${stanza} °C kitchen, use water at about ${acqua} °C${acqua <= 6 ? " (fridge-cold, even with a little ice)" : ""}.${ha(m, "termometro") ? " Check the dough with the probe at the end: " + (target - 1) + "-" + (target + 1) + " °C." : " A probe thermometer would make you spot on."}`) });

  // ---------- CUOCERE ----------
  const adj = Number(extra.fornoAdj) || 0;
  if (t0 && tp !== "fritto") {
    const caldo = (x) => arr5(x + adj);
    if (tp === "pizza" && (ha(m, "forno_pizza") || ha(m, "forno_legna"))) {
      out.push({ k: "forno", t: ha(m, "forno_legna") ? tr("Forno a legna", "Holzofen", "Wood-fired oven") : tr("Fornetto pizza", "Pizzaofen", "Pizza oven"), d: tr(
        "Platea a 380-430 °C: 60-90 secondi, girando la pizza a metà. Con l'impasto della ricetta tieni la stesura un po' più sottile al centro.",
        "Boden auf 380-430 °C: 60-90 Sekunden, die Pizza zur Hälfte drehen. Den Boden in der Mitte etwas dünner ausziehen.",
        "Floor at 380-430 °C: 60-90 seconds, turning the pizza halfway. Stretch it a little thinner in the middle.") });
    } else if (ha(m, "forno_platea")) {
      out.push({ k: "forno", t: tr("Forno a platea", "Etagenofen", "Deck oven"), d: tr(
        `${caldo(t0 + 10)} °C cielo e platea${tp === "pane" ? ", vapore all'infornata, valvola aperta negli ultimi 10 minuti" : ""}${tp === "grande" ? "; per i panettoni platea più bassa (160-165 °C) e cielo 170 °C" : ""}. Tempo come da ricetta (${min} min), controlla gli ultimi 5.`,
        `${caldo(t0 + 10)} °C Ober- und Unterhitze${tp === "pane" ? ", Dampf beim Einschießen, Zug in den letzten 10 Minuten öffnen" : ""}${tp === "grande" ? "; für Panettone Unterhitze niedriger (160-165 °C), Oberhitze 170 °C" : ""}. Zeit wie im Rezept (${min} Min.), die letzten 5 beobachten.`,
        `${caldo(t0 + 10)} °C top and floor${tp === "pane" ? ", steam when loading, open the damper for the last 10 minutes" : ""}${tp === "grande" ? "; for panettone a lower floor (160-165 °C) and top 170 °C" : ""}. Time as in the recipe (${min} min), watch the last 5.`) });
    } else if (ha(m, "forno_convezione") || ha(m, "forno_ventilato")) {
      const pro = ha(m, "forno_convezione");
      out.push({ k: "forno", t: pro ? tr("Forno a convezione", "Konvektionsofen", "Convection oven") : tr("Forno ventilato", "Umluft", "Fan oven"), d: tr(
        `${caldo(t0 - 20)} °C invece di ${t0} (con la ventola si toglie 15-20 °C).${tp === "grande" || tp === "dolce" ? " Ventola al minimo se puoi: i dolci si colorano prima del cuore." : ""}${tp === "pane" ? " Per il vapore: teglia sul fondo e un bicchiere d'acqua bollente all'infornata, via dopo 15 minuti." : ""}${pro && tp === "pane" ? " Se ha il vapore, 2-3 secondi all'infornata." : ""}`,
        `${caldo(t0 - 20)} °C statt ${t0} (mit Umluft 15-20 °C weniger).${tp === "grande" || tp === "dolce" ? " Lüfter wenn möglich auf niedrig: Süßes bräunt sonst, bevor es durch ist." : ""}${tp === "pane" ? " Für Dampf: Blech unten und ein Glas kochendes Wasser beim Einschießen, nach 15 Minuten raus." : ""}${pro && tp === "pane" ? " Mit Dampffunktion: 2-3 Sekunden beim Einschießen." : ""}`,
        `${caldo(t0 - 20)} °C instead of ${t0} (a fan oven needs 15-20 °C less).${tp === "grande" || tp === "dolce" ? " Lowest fan speed if you can: sweet doughs colour before the centre is done." : ""}${tp === "pane" ? " For steam: a tray on the bottom and a glass of boiling water when loading, removed after 15 minutes." : ""}${pro && tp === "pane" ? " If it has steam, 2-3 seconds when loading." : ""}`) });
    } else {
      out.push({ k: "forno", t: tr("Forno statico", "Ober-/Unterhitze", "Conventional oven"), d: tr(
        `${caldo(t0)} °C, ripiano medio-basso, preriscaldato almeno 30 minuti.${tp === "pane" ? " Vapore: teglia sul fondo scaldata col forno, all'infornata un bicchiere d'acqua bollente, via dopo 15 minuti." : ""}${adj ? ` (Già corretto di ${adj > 0 ? "+" : ""}${adj} °C come il tuo forno.)` : ""}`,
        `${caldo(t0)} °C, mittlere bis untere Schiene, mindestens 30 Minuten vorheizen.${tp === "pane" ? " Dampf: Blech unten mit vorheizen, beim Einschießen ein Glas kochendes Wasser, nach 15 Minuten raus." : ""}${adj ? ` (Schon um ${adj > 0 ? "+" : ""}${adj} °C für deinen Ofen korrigiert.)` : ""}`,
        `${caldo(t0)} °C, middle-low shelf, preheated at least 30 minutes.${tp === "pane" ? " Steam: a tray on the bottom heated with the oven, a glass of boiling water when loading, removed after 15 minutes." : ""}${adj ? ` (Already corrected by ${adj > 0 ? "+" : ""}${adj} °C for your oven.)` : ""}`) });
    }
    if (ha(m, "forno_vapore") && tp === "pane") out.push({ k: "vapore", t: tr("Vapore", "Dampf", "Steam"), d: tr("Vapore al 100% nei primi 10 minuti, poi asciutto con la valvola aperta: crosta sottile e lucida.", "100% Dampf in den ersten 10 Minuten, dann trocken mit offenem Zug: dünne, glänzende Kruste.", "100% steam for the first 10 minutes, then dry with the vent open: thin, glossy crust.") });
    if (ha(m, "ghisa") && tp === "pane") out.push({ k: "ghisa", t: tr("Pentola in ghisa", "Gusseisentopf", "Cast iron pot"), d: tr(
      `Scaldala vuota nel forno a 250 °C per 45 minuti. Pane dentro sulla carta forno, coperchio 20 minuti (fa il vapore da sola), poi senza coperchio a ${arr5(Math.min(t0, 230))} °C per altri ${Math.max(15, min - 20)} minuti.`,
      `Leer im Ofen 45 Minuten auf 250 °C vorheizen. Brot auf Backpapier hinein, 20 Minuten mit Deckel (macht selbst Dampf), dann ohne Deckel bei ${arr5(Math.min(t0, 230))} °C weitere ${Math.max(15, min - 20)} Minuten.`,
      `Preheat it empty at 250 °C for 45 minutes. Bread in on baking paper, lid on for 20 minutes (it makes its own steam), then lid off at ${arr5(Math.min(t0, 230))} °C for another ${Math.max(15, min - 20)} minutes.`) });
    if ((ha(m, "pietra") || ha(m, "acciaio")) && (tp === "pizza" || tp === "pane" || tp === "focaccia")) out.push({ k: "pietra", t: ha(m, "acciaio") ? tr("Piastra d'acciaio", "Backstahl", "Baking steel") : tr("Pietra refrattaria", "Pizzastein", "Baking stone"), d: tr(
      `Preriscalda ${ha(m, "acciaio") ? "45" : "60"} minuti al massimo, ${tp === "pizza" ? "ripiano più alto per la pizza (6-8 minuti, ultimo minuto col grill)" : "ripiano basso; inforna con la pala o scivolando la carta forno"}.${tp === "focaccia" ? " La teglia appoggiala direttamente sopra: fondo croccante." : ""}`,
      `${ha(m, "acciaio") ? "45" : "60"} Minuten auf höchster Stufe vorheizen, ${tp === "pizza" ? "oberste Schiene für Pizza (6-8 Minuten, letzte Minute Grill)" : "untere Schiene; mit dem Schieber oder auf Backpapier einschießen"}.${tp === "focaccia" ? " Das Blech direkt daraufstellen: knuspriger Boden." : ""}`,
      `Preheat ${ha(m, "acciaio") ? "45" : "60"} minutes at max, ${tp === "pizza" ? "top shelf for pizza (6-8 minutes, last minute under the grill)" : "low shelf; load with a peel or by sliding the baking paper"}.${tp === "focaccia" ? " Put the tray straight on it: crisp base." : ""}`) });
    if (ha(m, "teglia_ferro") && (tp === "focaccia" || tp === "pizza")) out.push({ k: "teglia", t: tr("Teglia in ferro blu", "Blaublech", "Blue steel pan"), d: tr("Ungi bene il fondo: il ferro conduce più dell'alluminio, la base viene fritta e croccante. Piano più basso del forno.", "Boden gut ölen: Stahl leitet besser als Alu, der Boden wird knusprig wie frittiert. Unterste Schiene.", "Oil the base well: steel conducts more than aluminium, the base comes out crisp, almost fried. Lowest shelf.") });
    if (ha(m, "termometro_forno")) out.push({ k: "termoforno", t: tr("Termometro da forno", "Ofenthermometer", "Oven thermometer"), d: tr("Fidati del termometro, non della manopola: se segna 10 °C in meno, alza la manopola di 10.", "Vertrau dem Thermometer, nicht dem Regler: zeigt es 10 °C weniger, Regler 10 höher.", "Trust the thermometer, not the dial: if it reads 10 °C low, turn the dial up 10.") });
  }
  if (ha(m, "termometro") && tp !== "fritto") out.push({ k: "cuore", t: tr("Cottura al cuore", "Kerntemperatur", "Core temperature"), d: tp === "grande" ? tr("Il panettone è cotto a 92-94 °C al cuore: sonda nel centro dall'alto.", "Panettone ist bei 92-94 °C Kerntemperatur durch: Fühler von oben in die Mitte.", "Panettone is done at 92-94 °C in the centre: probe from the top.") : tp === "dolce" ? tr("Brioche e lievitati dolci: 88-90 °C al cuore.", "Brioche und süße Teige: 88-90 °C Kern.", "Brioche and sweet doughs: 88-90 °C core.") : tr("Il pane è cotto a 96-98 °C al cuore (le pagnotte grandi anche 98-99).", "Brot ist bei 96-98 °C Kern durch (große Laibe 98-99).", "Bread is done at 96-98 °C in the centre (big loaves 98-99).") });

  // ---------- LIEVITARE ----------
  if (ha(m, "cella") || ha(m, "cella_ritardata")) out.push({ k: "cella", t: ha(m, "cella_ritardata") ? tr("Cella fermalievitazione", "Gärunterbrecher", "Retarder-proofer") : tr("Cella di lievitazione", "Gärschrank", "Proofing cabinet"), d: tp === "grande" ? tr(
    "26-28 °C e 70-75% di umidità fino a quando la cupola arriva a 1-2 cm dal bordo del pirottino. Prima di infornare 15-20 minuti fuori, a pelle asciutta, per incidere.",
    "26-28 °C und 70-75% Feuchte, bis die Kuppel 1-2 cm unter dem Rand der Form ist. Vor dem Backen 15-20 Minuten raus, Haut antrocknen lassen, dann einschneiden.",
    "26-28 °C and 70-75% humidity until the dome is 1-2 cm below the mould's edge. 15-20 minutes out before baking, let the skin dry, then score.") : ha(m, "cella_ritardata") ? tr(
    "Programma la notte a 4-5 °C, risveglio 2 ore prima di infornare a 24-26 °C e 75% di umidità: impasti la sera, inforni la mattina.",
    "Nachts 4-5 °C, Aufwachen 2 Stunden vor dem Backen bei 24-26 °C und 75% Feuchte: abends kneten, morgens backen.",
    "Programme 4-5 °C overnight, wake-up 2 hours before baking at 24-26 °C and 75% humidity: mix in the evening, bake in the morning.") : tr(
    "24-27 °C e 75-80% di umidità: i tempi della ricetta valgono così come sono. Pelle mai secca.",
    "24-27 °C und 75-80% Feuchte: die Rezeptzeiten gelten genau so. Die Haut nie trocken werden lassen.",
    "24-27 °C and 75-80% humidity: the recipe times apply as they are. Never let the skin dry.") });
  else if (ha(m, "forno_luce")) out.push({ k: "luce", t: tr("Forno con la luce accesa", "Ofen mit Licht", "Oven with the light on"), d: tr("Dentro arriva a 27-32 °C: tieni la porta socchiusa se supera 30 e metti una tazza d'acqua calda per l'umidità. Ricordati di tirare fuori l'impasto prima di accendere il forno!", "Drinnen werden es 27-32 °C: Tür einen Spalt öffnen, wenn es über 30 sind, und eine Tasse heißes Wasser für die Feuchte. Teig vor dem Vorheizen herausnehmen!", "It reaches 27-32 °C inside: keep the door ajar if above 30 and add a cup of hot water for humidity. Take the dough out before you turn the oven on!") });
  if (ha(m, "frigo") && tp !== "grande" && tp !== "fritto") out.push({ k: "frigo", t: tr("Lievitazione in frigo", "Kühlschrankgare", "Fridge proof"), d: tr(
    "Se vuoi più sapore e orari comodi: dopo la formatura 10-16 ore a 4 °C coperto, poi inforna direttamente da freddo (pane) o dopo 1-2 ore a temperatura ambiente (pizza e focaccia).",
    "Für mehr Geschmack und bequeme Zeiten: nach dem Formen 10-16 Stunden abgedeckt bei 4 °C, dann direkt kalt backen (Brot) oder nach 1-2 Stunden bei Raumtemperatur (Pizza und Focaccia).",
    "For more flavour and easier hours: after shaping 10-16 hours covered at 4 °C, then bake straight from cold (bread) or after 1-2 hours at room temperature (pizza and focaccia).") });
  if (ha(m, "cestini") && tp === "pane") out.push({ k: "cestini", t: tr("Cestini", "Gärkörbchen", "Baskets"), d: tr("Spolvera il cestino con semola rimacinata (non attacca), chiusura verso l'alto, capovolgi sulla pala solo al momento di infornare.", "Körbchen mit Hartweizengrieß bestäuben (klebt nicht), Schluss nach oben, erst beim Einschießen auf den Schieber stürzen.", "Dust the basket with semolina (it doesn't stick), seam up, tip onto the peel only when loading.") });
  if (ha(m, "lametta") && tp === "pane") out.push({ k: "taglio", t: tr("Il taglio", "Der Schnitt", "The score"), d: tr("Lametta inclinata a 30°, un gesto deciso, 5-8 mm di profondità: così si apre «l'orecchio».", "Klinge im 30°-Winkel, ein entschlossener Zug, 5-8 mm tief: so öffnet sich das «Ohr».", "Blade at 30°, one confident stroke, 5-8 mm deep: that's what opens the «ear».") });
  if (ha(m, "phmetro") && /lievito madre|^lm$|licoli/i.test(String(recipe.preferment_type || ""))) out.push({ k: "ph", t: tr("pH", "pH", "pH"), d: tr("Lievito madre pronto a pH 4,1-4,3; impasto finale intorno a 5,2-5,5 a fine lievitazione.", "Sauerteig bereit bei pH 4,1-4,3; fertiger Teig um 5,2-5,5 am Ende der Gare.", "Starter ready at pH 4.1-4.3; final dough around 5.2-5.5 at the end of proofing.") });

  // ---------- GRANDI LIEVITATI E PASTICCERIA ----------
  if (tp === "grande") {
    out.push({ k: "capovolgi", t: tr("Appena sfornato", "Direkt nach dem Backen", "Straight out of the oven"), d: ha(m, "infilzatore") ? tr("Infilza subito alla base con gli aghi e capovolgi: almeno 8-10 ore a testa in giù, al riparo dalle correnti.", "Sofort unten aufspießen und kopfüber hängen: mindestens 8-10 Stunden, ohne Zugluft.", "Skewer through the base straight away and hang upside down: at least 8-10 hours, away from draughts.") : tr("Non hai gli aghi? Due ferri da calza lunghi o due spiedi di metallo infilati alla base, appoggiati tra due sedie: va capovolto subito, se no si siede.", "Keine Spieße? Zwei lange Stricknadeln oder Metallspieße unten durchstechen und zwischen zwei Stühle hängen: sofort umdrehen, sonst fällt er zusammen.", "No skewers? Two long knitting needles or metal skewers through the base, resting between two chairs: flip it at once or it will sink.") });
    if (!ha(m, "pirottini")) out.push({ k: "stampo", t: tr("Lo stampo", "Die Form", "The mould"), d: tr("Senza pirottino: una pentola dritta foderata di carta forno alta 4-5 cm oltre il bordo. Riempila per un terzo.", "Ohne Papierform: ein gerader Topf mit Backpapier, 4-5 cm über den Rand. Zu einem Drittel füllen.", "No paper mould: a straight-sided pot lined with baking paper 4-5 cm above the rim. Fill it one third.") });
  }
  if ((tp === "dolce" || tp === "grande") && ha(m, "abbattitore")) out.push({ k: "abbattitore", t: tr("Abbattitore", "Schockfroster", "Blast chiller"), d: tp === "grande" ? tr("Dopo 6 ore a testa in giù: 30-40 minuti in abbattimento positivo, poi subito nel sacchetto: resta morbido più a lungo.", "Nach 6 Stunden kopfüber: 30-40 Minuten Plus-Schockkühlen, dann sofort in den Beutel: bleibt länger weich.", "After 6 hours upside down: 30-40 minutes positive chilling, then straight into the bag: stays soft longer.") : tr("Pasta sfogliata o croissant formati: 20 minuti a -18 °C tra una piega e l'altra, il burro non scappa.", "Geformte Plunder- oder Croissantteige: 20 Minuten bei -18 °C zwischen den Touren, die Butter läuft nicht weg.", "Laminated dough: 20 minutes at -18 °C between folds, so the butter doesn't escape.") });
  if (tp === "dolce" && ha(m, "sfogliatrice")) out.push({ k: "sfoglia", t: tr("Sfogliatrice", "Ausrollmaschine", "Sheeter"), d: tr("Scendi di spessore a piccoli passi (2-3 mm alla volta), ultimo passaggio a 3,5-4 mm per i cornetti: strati netti senza strappare il burro.", "In kleinen Schritten dünner (2-3 mm je Durchgang), letzter Durchgang 3,5-4 mm für Croissants: klare Schichten, die Butter reißt nicht.", "Reduce thickness in small steps (2-3 mm at a time), last pass at 3.5-4 mm for croissants: clean layers without tearing the butter.") });
  return out;
}
