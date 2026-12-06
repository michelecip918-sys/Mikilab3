// V143 — IL LIEVITO MADRE DI MICHELE: il metodo e il piano dei rinfreschi per ogni ricetta. Una fonte sola per la
// pagina /lievito-di-michele e per il riquadro dentro le ricette. Numeri del metodo di Michele:
// - bagnetto: fette di 1-2 cm in acqua a 28 °C per 15 minuti, poi strizzare (quando esce dal frigo o è troppo acido);
// - rinfresco di giorno: 1 parte di lievito, 2 di farina forte, acqua 30% della farina, acqua a 26 °C, 4 ore a 28 °C;
// - rinfresco di sera: 1:1 con acqua al 45% della farina, la notte a 16 °C;
// - pronto quando ha raddoppiato, profuma di yogurt e frutta, pH 4,1-4,3.
// Grandi lievitati: tre rinfreschi di giorno ogni 4 ore a 28 °C, si usa il lievito al picco.

const LM_TYPES = /^(lm|lievito madre|lievito madre \+ lievito di birra)$/i;

export function usaLievitoMadre(recipe) {
  if (!recipe) return false;
  const cat = String(recipe.menu_category || "").toLowerCase();
  if (cat === "basi") return false; // le ricette del lievito stesso
  if (cat === "panettoni") return true;
  if (LM_TYPES.test(String(recipe.preferment_type || "").trim())) return true;
  return /lievito madre|sauerteig|sourdough/i.test(`${recipe.procedure || ""}`.slice(0, 600)) && Number(recipe.sourdough_grams) > 0;
}

// Grammi di lievito madre che servono, per la farina scelta nella scheda.
export function lievitoNecessario(recipe, flour) {
  const fg = Number(recipe.flour_grams) || 0;
  const k = fg > 0 ? (Number(flour) || fg) / fg : 1;
  let g = Number(recipe.sourdough_grams) || 0;
  if (!g && String(recipe.menu_category) === "panettoni") g = Math.round(fg * 0.22);
  return Math.round(g * k);
}

const r5 = (x) => Math.max(5, Math.round(x / 5) * 5);
function ora(base, minuti) { const d = new Date(base.getTime() + minuti * 60000); return d; }

// Piano all'indietro dall'ora dell'impasto. Ritorna i passaggi con ora e grammi.
// grande = panettone e grandi lievitati (tre rinfreschi di giorno); altrimenti sera 1:1 + mattina 1:2.
export function pianoRinfreschi(serve, oraImpasto, grande) {
  const scorta = Math.ceil(serve * 1.15) + 20; // un po' in più: il pezzo che torna in frigo
  const T = oraImpasto instanceof Date ? oraImpasto : new Date(oraImpasto);
  const passi = [];
  if (grande) {
    // tre rinfreschi 1:2 al 30%, 4 ore ciascuno a 28 °C; l'ultimo deve dare "scorta"
    const lm3 = r5(scorta / 3.6), lm2 = Math.max(50, r5((lm3 * 1.15) / 3.6)), lm1 = Math.max(50, r5((lm2 * 1.15) / 3.6));
    passi.push({ k: "bagno", at: ora(T, -12 * 60 - 20), lm: lm1 });
    passi.push({ k: "r", at: ora(T, -12 * 60), lm: lm1, farina: lm1 * 2, acqua: r5(lm1 * 2 * 0.3), ore: 4, temp: 28 });
    passi.push({ k: "r", at: ora(T, -8 * 60), lm: lm2, farina: lm2 * 2, acqua: r5(lm2 * 2 * 0.3), ore: 4, temp: 28 });
    passi.push({ k: "r", at: ora(T, -4 * 60), lm: lm3, farina: lm3 * 2, acqua: r5(lm3 * 2 * 0.3), ore: 4, temp: 28 });
  } else {
    const lmM = r5(scorta / 3.6); // rinfresco corto: 1:2 al 30%, 4 ore a 28 °C
    const lmS = Math.max(50, r5((lmM * 1.15) / 2.45)); // rinfresco lungo: 1:1 al 45%, 12 ore a 16 °C → deve dare il lievito del rinfresco corto
    passi.push({ k: "bagno", at: ora(T, -16 * 60 - 20), lm: lmS }); // il lievito esce dal frigo
    passi.push({ k: "r-lungo", at: ora(T, -16 * 60), lm: lmS, farina: lmS, acqua: r5(lmS * 0.45), ore: 12, temp: 16 });
    passi.push({ k: "r-giorno", at: ora(T, -4 * 60), lm: lmM, farina: lmM * 2, acqua: r5(lmM * 2 * 0.3), ore: 4, temp: 28 });
  }
  passi.push({ k: "usa", at: T, g: serve });
  return { passi, scorta };
}

export const METODO = {
  pronto: { it: "È pronto quando ha almeno raddoppiato, è bombato, profuma di yogurt e frutta e il pH è tra 4,1 e 4,3.", de: "Er ist bereit, wenn er sich mindestens verdoppelt hat, gewölbt ist, nach Joghurt und Obst riecht und der pH zwischen 4,1 und 4,3 liegt.", en: "It's ready when it has at least doubled, is domed, smells of yogurt and fruit, and the pH is between 4.1 and 4.3." },
  bagno: { it: "Bagnetto: taglia il lievito a fette di 1-2 cm e lascialo 15 minuti in acqua a 28 °C. Poi strizzalo bene con le mani. Si fa quando esce dal frigo o se è troppo acido.", de: "Bad: den Sauerteig in 1-2 cm Scheiben schneiden und 15 Minuten in 28 °C warmes Wasser legen. Dann gut ausdrücken. Wenn er aus dem Kühlschrank kommt oder zu sauer ist.", en: "Bath: slice the starter 1-2 cm thick and leave it 15 minutes in water at 28 °C. Then squeeze it well. Do it when it comes out of the fridge or is too sour." },
};
