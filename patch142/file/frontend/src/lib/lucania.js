// V142 — Le ricette lucane del ricettario, trovate per nome (Matera, lucano, peperoni cruschi di Senise…).
// Altamura e i panzerotti sono pugliesi: restano fuori.
export const LUCANIA_RE = /matera|lucan|cruschi|senise|miglionic|basilicat/i;

export function ricetteLucane(all) {
  return (all || []).filter((r) => r && !r.hidden && (r.collection_name || "mikilab") === "mikilab" && LUCANIA_RE.test(String(r.name || "")));
}
