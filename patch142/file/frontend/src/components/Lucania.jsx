import { useEffect, useState } from "react";
import { ChevronLeft, MapPin, ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { recipesApi } from "@/lib/api";
import { rLoc } from "@/lib/loc";
import { codiceDi } from "@/lib/codici";
import { ricetteLucane } from "@/lib/lucania";

// V142 — SAPORI DI LUCANIA (mikilab.de/lucania). Le radici di MikiLab: la Basilicata, il grano duro, il lievito madre,
// Matera e Miglionico. Le ricette lucane del ricettario, trovate per nome. Niente rete oltre l'elenco delle ricette.


export default function Lucania({ onBack, onNav }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const [all, setAll] = useState(null);
  useEffect(() => { let ok = true; recipesApi.list("mikilab").then((r) => { if (ok) setAll(r || []); }).catch(() => { if (ok) setAll([]); }); return () => { ok = false; }; }, []);
  const lucane = ricetteLucane(all);
  const apri = (r) => {
    window.__mikilabPendingRecipe = r.id;
    if (onNav) onNav("recipes");
    setTimeout(() => window.dispatchEvent(new CustomEvent("mikilab-open-recipe", { detail: { id: r.id } })), 150);
  };

  const punti = [
    [tri("Il grano duro", "Der Hartweizen", "Durum wheat"), tri("Semola rimacinata, gialla come il sole di agosto: mollica compatta, crosta spessa, pane che dura giorni.", "Doppelt gemahlener Grieß, gelb wie die Augustsonne: dichte Krume, dicke Kruste, Brot, das tagelang hält.", "Re-milled semolina, yellow as the August sun: close crumb, thick crust, bread that keeps for days.")],
    [tri("Il lievito madre", "Der Sauerteig", "Sourdough"), tri("In ogni casa c'era un pezzo di pasta acida, passato da una famiglia all'altra. Il lievito di birra è arrivato dopo.", "In jedem Haus gab es ein Stück Sauerteig, von Familie zu Familie weitergegeben. Hefe kam erst später.", "Every home kept a piece of sour dough, passed from family to family. Baker's yeast came later.")],
    [tri("Il forno di tutti", "Der Ofen für alle", "The shared oven"), tri("Il pane si impastava a casa e si cuoceva nel forno del paese, segnato col timbro di famiglia per riconoscerlo.", "Das Brot wurde zu Hause geknetet und im Dorfofen gebacken, mit dem Familienstempel markiert, um es zu erkennen.", "Bread was kneaded at home and baked in the village oven, marked with the family stamp to tell it apart.")],
    [tri("Niente si butta", "Nichts wird weggeworfen", "Nothing is wasted"), tri("Il pane raffermo diventava cialledda, pancotto, mollica fritta: la cucina povera che oggi chiamano sostenibile.", "Altes Brot wurde zu Cialledda, Pancotto, gerösteten Bröseln: die arme Küche, die man heute nachhaltig nennt.", "Stale bread became cialledda, pancotto, fried crumbs: the peasant cooking people now call sustainable.")],
  ];

  return (
    <div data-testid="lucania" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-6">
      <button onClick={onBack} className="no-print inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="rounded-3xl overflow-hidden relative text-[#fff8ec]" style={{ background: "linear-gradient(135deg,#7a3b1d 0%,#b5652b 45%,#d9a441 100%)" }}>
        <div className="p-5 sm:p-6 relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-90 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />Basilicata · Lucania</p>
          <h1 className="font-display text-3xl sm:text-4xl font-black mt-1 leading-tight">{tri("Sapori di Lucania", "Aromen Lukaniens", "Flavours of Lucania")}</h1>
          <p className="text-[15px] mt-2 leading-snug max-w-lg opacity-95">{tri(
            "MikiLab nasce qui. Michele è lucano: ha imparato il mestiere dai panettieri di Miglionico, a pochi chilometri da Matera, e da vent'anni porta il pane della sua terra tra l'Italia e la Germania.",
            "MikiLab kommt von hier. Michele ist Lukaner: er hat das Handwerk bei den Bäckern von Miglionico gelernt, wenige Kilometer von Matera, und bringt seit zwanzig Jahren das Brot seiner Heimat zwischen Italien und Deutschland.",
            "MikiLab was born here. Michele is Lucanian: he learned the trade from the bakers of Miglionico, a few kilometres from Matera, and for twenty years has carried his land's bread between Italy and Germany.")}</p>
          <button onClick={() => onNav && onNav("dedica")} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#fff8ec] text-[#7a3b1d] font-black px-4 py-2.5 text-sm active:scale-95">{tri("Da Miglionico a Stoccarda", "Von Miglionico nach Stuttgart", "From Miglionico to Stuttgart")}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </header>

      <section className="grid sm:grid-cols-2 gap-3">
        {punti.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-4">
            <h2 className="font-display text-lg font-black text-foreground">{t}</h2>
            <p className="text-[13.5px] text-foreground/80 leading-snug mt-1">{d}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl font-black text-foreground">{tri("Le ricette lucane di MikiLab", "Die lukanischen Rezepte von MikiLab", "MikiLab's Lucanian recipes")}</h2>
        <div className="mk-oro-line mt-2 mb-3" />
        {all === null ? <p className="text-sm text-muted-foreground">{tri("Carico…", "Lädt…", "Loading…")}</p> : lucane.length === 0 ? <p className="text-sm text-muted-foreground">{tri("Le ricette lucane arrivano presto.", "Die lukanischen Rezepte kommen bald.", "Lucanian recipes coming soon.")}</p> : (
          <div className="grid grid-cols-2 gap-3">
            {lucane.map((r) => (
              <button key={r.id} data-testid={`lucania-${r.id}`} onClick={() => apri(r)} className="text-left rounded-2xl border border-border bg-card overflow-hidden hover:border-primary active:scale-[0.98] transition-all">
                <div className="aspect-[4/3] bg-muted">{r.image_url && <img src={r.image_url} alt="" loading="lazy" className="w-full h-full object-cover" />}</div>
                {codiceDi(r) ? <p className="px-2.5 pt-2 text-[11.5px] font-bold text-primary">{tri("N.", "Nr.", "No.")} {codiceDi(r)}</p> : null}
                <p className="px-2.5 pb-2.5 pt-0.5 font-bold text-foreground text-sm leading-snug">{rLoc(r, "name", lang)}</p>
              </button>
            ))}
          </div>
        )}
      </section>

      <button onClick={() => onNav && onNav("accademia")} className="w-full rounded-2xl border-2 border-primary/40 bg-primary/5 p-4 text-left flex items-center gap-3">
        <span className="text-3xl">🎓</span>
        <span className="flex-1"><span className="block font-black text-foreground">{tri("Impara a farli bene", "Lerne, sie richtig zu machen", "Learn to make them properly")}</span><span className="block text-[13px] text-foreground/75">{tri("Nell'Accademia MikiLab, livello Fornaio: i pani della Basilicata.", "In der MikiLab-Akademie, Stufe Bäcker: die Brote der Basilikata.", "In the MikiLab Academy, Baker level: the breads of Basilicata.")}</span></span>
        <ArrowRight className="w-5 h-5 text-primary" />
      </button>
    </div>
  );
}
