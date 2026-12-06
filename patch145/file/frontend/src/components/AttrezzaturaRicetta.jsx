import { useEffect, useMemo, useState } from "react";
import { Wrench, ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { leggiAttrezzi, adatta, quanti } from "@/lib/attrezzatura";
import { getOvenAdj, getKitchenTemp } from "@/lib/mycucina";

// V145 — CON LA TUA ATTREZZATURA. Dentro ogni ricetta: come impastare, che acqua usare, come cuocere e far lievitare
// con gli attrezzi che hai scelto in «La tua attrezzatura». Regole fisse del mestiere, calcolate nel browser.
export default function AttrezzaturaRicetta({ recipe, flour }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const [m, setM] = useState(leggiAttrezzi);
  useEffect(() => {
    const f = () => setM(leggiAttrezzi());
    window.addEventListener("mikilab-attrezzi", f); window.addEventListener("storage", f);
    return () => { window.removeEventListener("mikilab-attrezzi", f); window.removeEventListener("storage", f); };
  }, []);
  const extra = useMemo(() => { let fornoAdj = 0, cucina = null; try { fornoAdj = getOvenAdj(); cucina = getKitchenTemp(); } catch { /* */ } return { fornoAdj, cucina }; }, []);
  const righe = useMemo(() => { try { return adatta(recipe, flour, m, lang, extra); } catch { return []; } }, [recipe, flour, m, lang, extra]);
  if (!recipe || !righe.length) return null;
  const vai = () => { try { window.dispatchEvent(new CustomEvent("mikilab-nav", { detail: { route: "attrezzatura" } })); } catch { /* */ } };
  const n = quanti(m);

  return (
    <section data-testid="attrezzatura-ricetta" className="rounded-2xl border-2 border-primary/40 bg-primary/[0.06] p-4">
      <p className="text-[11px] font-black uppercase tracking-wider text-primary inline-flex items-center gap-1.5"><Wrench className="w-3.5 h-3.5" />{n ? tri("Con la tua attrezzatura", "Mit deiner Ausstattung", "With your equipment") : tri("Senza attrezzi speciali", "Ohne besondere Geräte", "With no special equipment")}</p>
      <ul className="mt-2 space-y-2.5">
        {righe.map((r) => (
          <li key={r.k} className="text-[14px] leading-snug"><span className="font-black text-foreground">{r.t}.</span> <span className="text-foreground/85">{r.d}</span></li>
        ))}
      </ul>
      <button onClick={vai} data-testid="attrezzatura-ricetta-vai" className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-black text-primary">
        {n ? tri(`I tuoi attrezzi (${n}): cambia`, `Deine Geräte (${n}): ändern`, `Your equipment (${n}): change`) : tri("Dimmi cosa hai in cucina: Sitor si adatta", "Sag mir, was du in der Küche hast: Sitor passt sich an", "Tell me what's in your kitchen: Sitor adapts")}<ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
}
