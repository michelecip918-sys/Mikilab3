import { ClipboardList, CheckCircle2, XCircle, Thermometer, Archive, Wrench } from "lucide-react";

// V143 — LA SCHEDA TECNICA DEL MIGLIORATORE DI MICHELE: quando sì e quando no, come si usa passo per passo, cosa
// cambia nell'impasto, gli errori e come si corregge, la conservazione e la prova del confronto. Solo testi: le dosi
// della miscela restano quelle di lib/improver (la miscela non cambia).

const T = (it, de, en) => ({ it, de, en });
const USO = [
  [T("Pane e panini a lievito madre, biga o poolish", "Brot und Brötchen mit Sauerteig, Biga oder Poolish", "Bread and rolls with sourdough, biga or poolish"), "2%", true],
  [T("Pane e panini a impasto diretto", "Brot und Brötchen, direkte Führung", "Bread and rolls, straight dough"), "3%", true],
  [T("Focaccia, pizza, snack (grissini, taralli, crackers)", "Focaccia, Pizza, Snacks (Grissini, Taralli, Cracker)", "Focaccia, pizza, snacks (grissini, taralli, crackers)"), "3%", true],
  [T("Brioche e pani dolci morbidi", "Brioche und weiche süße Brote", "Brioche and soft sweet breads"), "2%", true],
  [T("Panettone, pandoro, colomba, pasticceria", "Panettone, Pandoro, Colomba, Konditorei", "Panettone, pandoro, colomba, pastry"), "—", false],
];
const PASSI = [
  T("Pesa la farina della ricetta e calcola il 2% o il 3% (il calcolatore qui sopra lo fa per te).", "Wiege das Mehl des Rezepts und berechne 2 % oder 3 % (der Rechner oben macht es für dich).", "Weigh the recipe flour and work out 2% or 3% (the calculator above does it for you)."),
  T("Mescola il miglioratore a secco con la farina, prima di mettere acqua e lievito: così si distribuisce bene.", "Mische den Verbesserer trocken mit dem Mehl, bevor Wasser und Hefe dazukommen: so verteilt er sich gut.", "Mix the improver dry into the flour before adding water and yeast, so it spreads evenly."),
  T("L'acqua della ricetta NON cambia. L'acqua in più, se serve, la porta il Brösel ammollato.", "Das Wasser im Rezept ändert sich NICHT. Zusätzliches Wasser bringt, falls nötig, das eingeweichte Brösel.", "The recipe water does NOT change. Any extra water comes from the soaked breadcrumbs."),
  T("Impasta come sempre. Tempi di lievitazione e forno restano quelli della ricetta.", "Knete wie immer. Gär- und Backzeiten bleiben wie im Rezept.", "Mix as usual. Rising and baking times stay as in the recipe."),
];
const EFFETTI = [
  T("Impasto più elastico, regge meglio le pieghe e la forma.", "Elastischerer Teig, hält Falten und Form besser.", "More elastic dough, holds folds and shape better."),
  T("Più spinta in forno e crosta più colorita e croccante.", "Mehr Ofentrieb, kräftiger gefärbte und knusprigere Kruste.", "More oven spring and a better-coloured, crisper crust."),
  T("Mollica più morbida e umida, che resta fresca 1-2 giorni in più.", "Weichere, saftigere Krume, die 1-2 Tage länger frisch bleibt.", "Softer, moister crumb that stays fresh 1-2 days longer."),
  T("Profumo più pieno di cereale e di lievito madre.", "Vollerer Duft nach Getreide und Sauerteig.", "Fuller aroma of grain and sourdough."),
];
const ERRORI = [
  [T("Impasto appiccicoso, crosta troppo scura", "Klebriger Teig, zu dunkle Kruste", "Sticky dough, crust too dark"), T("Troppo miglioratore o troppo malto: scendi all'1,5% e controlla di aver pesato bene.", "Zu viel Verbesserer oder Malz: auf 1,5 % reduzieren und die Waage prüfen.", "Too much improver or malt: drop to 1.5% and check your weighing.")],
  [T("Nessuna differenza", "Kein Unterschied", "No difference"), T("Il malto o il grano germogliato hanno perso forza: rifai la miscela con ingredienti freschi.", "Malz oder gekeimter Weizen haben ihre Kraft verloren: Mischung mit frischen Zutaten neu machen.", "The malt or sprouted wheat has lost strength: make a fresh mix.")],
  [T("Odore di vecchio o rancido", "Alter oder ranziger Geruch", "Stale or rancid smell"), T("Il lino è irrancidito: butta la miscela e rifalla. Conservala al buio e al fresco.", "Der Leinsamen ist ranzig: Mischung wegwerfen und neu machen. Dunkel und kühl lagern.", "The flax has gone rancid: throw the mix away and make a new one. Store it dark and cool.")],
  [T("Mollica gommosa", "Gummiartige Krume", "Gummy crumb"), T("Spesso è il pane tagliato caldo o poco cotto, non il miglioratore. Cuoci fino a 96-98 °C al cuore e aspetta un'ora.", "Meist ist das Brot heiß angeschnitten oder zu kurz gebacken, nicht der Verbesserer. Bis 96-98 °C Kern backen und eine Stunde warten.", "Usually the bread was cut hot or underbaked, not the improver. Bake to 96-98 °C core and wait an hour.")],
];

export default function MiglioratoreScheda({ L }) {
  const t = (o) => L(o);
  return (
    <section data-testid="miglioratore-scheda" className="space-y-4">
      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-wide flex items-center gap-2"><ClipboardList className="w-5 h-5 text-primary" />{t(T("La scheda tecnica di Michele", "Micheles technisches Datenblatt", "Michele's technical sheet"))}</h2>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <p className="px-4 pt-3 text-[12px] font-black uppercase tracking-wider text-muted-foreground">{t(T("Quando usarlo e quanto", "Wann und wie viel", "When and how much"))}</p>
        <ul className="divide-y divide-border mt-1">
          {USO.map(([n, d, si]) => (
            <li key={t(n)} className="px-4 py-2.5 flex items-center gap-2.5 text-[14px]">
              {si ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-red-600 shrink-0" />}
              <span className="flex-1">{t(n)}</span><b className="font-mono-data">{si ? d : t(T("no", "nein", "no"))}</b>
            </li>
          ))}
        </ul>
        <p className="px-4 pb-3 pt-1 text-[12.5px] text-muted-foreground">{t(T("Nei grandi lievitati no: hanno già zucchero, tuorli e burro, e il lievito madre deve lavorare da solo.", "Nicht in großen Hefeteigen: sie haben schon Zucker, Eigelb und Butter, und der Sauerteig soll allein arbeiten.", "Not in enriched festive doughs: they already have sugar, yolks and butter, and the sourdough should work alone."))}</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="text-[12px] font-black uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><Wrench className="w-4 h-4" />{t(T("Come si usa, passo per passo", "So wird er verwendet, Schritt für Schritt", "How to use it, step by step"))}</p>
        <ol className="mt-2 space-y-2">{PASSI.map((p, i) => <li key={i} className="flex gap-2.5 text-[14px]"><span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-[12px] font-black flex items-center justify-center shrink-0">{i + 1}</span><span>{t(p)}</span></li>)}</ol>
      </div>

      <div className="rounded-2xl border border-emerald-600/30 bg-emerald-600/5 p-4">
        <p className="text-[12px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">{t(T("Cosa cambia nel pane", "Was sich im Brot ändert", "What changes in the bread"))}</p>
        <ul className="mt-2 space-y-1.5">{EFFETTI.map((e, i) => <li key={i} className="text-[14px] flex gap-2"><span>•</span><span>{t(e)}</span></li>)}</ul>
      </div>

      <div className="space-y-2">
        <p className="text-[12px] font-black uppercase tracking-wider text-muted-foreground">{t(T("Problemi e soluzioni", "Probleme und Lösungen", "Problems and fixes"))}</p>
        {ERRORI.map(([p, s]) => <div key={t(p)} className="rounded-xl border border-border bg-card p-3"><p className="font-bold text-[14px]">{t(p)}</p><p className="text-[13.5px] text-foreground/80 mt-0.5">{t(s)}</p></div>)}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="font-black flex items-center gap-1.5"><Archive className="w-4 h-4 text-primary" />{t(T("Conservazione", "Lagerung", "Storage"))}</p>
          <p className="text-[13.5px] text-foreground/85 mt-1">{t(T("Barattolo di vetro chiuso, al buio e al fresco: 3 mesi. In frigo fino a 6 mesi. Scrivi la data sull'etichetta e agita prima di usarlo.", "Verschlossenes Glas, dunkel und kühl: 3 Monate. Im Kühlschrank bis 6 Monate. Datum aufs Etikett und vor Gebrauch schütteln.", "Closed glass jar, dark and cool: 3 months. In the fridge up to 6 months. Date the label and shake before use."))}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="font-black flex items-center gap-1.5"><Thermometer className="w-4 h-4 text-primary" />{t(T("La prova del confronto", "Der Vergleichstest", "The side-by-side test"))}</p>
          <p className="text-[13.5px] text-foreground/85 mt-1">{t(T("Fai due panini dallo stesso impasto, uno con e uno senza miglioratore. Guarda il volume, la crosta e la mollica dopo 2 giorni: così capisci cosa fa nel tuo forno.", "Mach zwei Brötchen aus demselben Teig, eins mit und eins ohne Verbesserer. Vergleiche Volumen, Kruste und Krume nach 2 Tagen: so siehst du, was er in deinem Ofen bewirkt.", "Make two rolls from the same dough, one with and one without improver. Compare volume, crust and crumb after 2 days: that shows what it does in your oven."))}</p>
        </div>
      </div>
    </section>
  );
}
