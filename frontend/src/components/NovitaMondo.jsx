import { ChevronLeft, Sparkles, Globe2 } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";

// V147 — NOVITÀ DAL MONDO DEL PANE (/novita). La pagina di Sitor: tecniche nuove o di altri paesi da conoscere e provare.
// Le RICETTE di MikiLab sono di Michele; qui Sitor (IA) racconta tecniche, con le proporzioni di base del mestiere.
const T = (it, de, en) => ({ it, de, en });
const SCHEDE = [
  { k: "tangzhong", o: T("Giappone e Cina", "Japan und China", "Japan and China"), t: T("Tangzhong e Yudane", "Tangzhong und Yudane", "Tangzhong and Yudane"),
    c: T("Una parte della farina si cuoce con l'acqua prima dell'impasto: diventa una crema che trattiene molta più acqua.", "Ein Teil des Mehls wird vorher mit Wasser gekocht: eine Creme, die viel mehr Wasser hält.", "Part of the flour is cooked with water before mixing: it becomes a paste that holds far more water."),
    p: T("L'amido cotto lega l'acqua: mollica più morbida e pane che resta fresco 2-3 giorni in più.", "Die verkleisterte Stärke bindet Wasser: weichere Krume, Brot bleibt 2-3 Tage länger frisch.", "Cooked starch binds water: softer crumb, bread stays fresh 2-3 days longer."),
    f: T("Tangzhong: 5-10% della farina con 5 volte il suo peso d'acqua (o latte), sul fuoco mescolando fino a 65 °C. Yudane: farina e acqua bollente 1:1, una notte in frigo. Aggiungi all'impasto e togli quell'acqua dal totale.", "Tangzhong: 5-10% des Mehls mit dem 5-fachen Gewicht Wasser (oder Milch) unter Rühren auf 65 °C. Yudane: Mehl und kochendes Wasser 1:1, eine Nacht kühl. Dem Teig zugeben, das Wasser vom Gesamtwasser abziehen.", "Tangzhong: 5-10% of the flour with 5 times its weight of water (or milk), stirred on the heat to 65 °C. Yudane: flour and boiling water 1:1, overnight in the fridge. Add to the dough and subtract that water from the total."), l: 1 },
  { k: "shokupan", o: T("Giappone", "Japan", "Japan"), t: T("Shokupan, il pane in cassetta giapponese", "Shokupan, japanisches Kastenbrot", "Shokupan, Japanese milk loaf"),
    c: T("Pane in cassetta altissimo e soffice come una nuvola, con latte, un po' di zucchero e burro, quasi sempre con tangzhong.", "Sehr hohes, wolkenweiches Kastenbrot mit Milch, etwas Zucker und Butter, fast immer mit Tangzhong.", "A tall, cloud-soft tin loaf with milk, a little sugar and butter, almost always with tangzhong."),
    p: T("Farina forte, impasto ben incordato e formatura a rotoli affiancati: la maglia sale dritta e la fetta si strappa a fili.", "Starkes Mehl, gut ausgeknetet, nebeneinander gerollte Teigstücke: das Gerüst steigt gerade, die Scheibe zieht Fäden.", "Strong flour, a fully developed dough and side-by-side rolled pieces: the structure rises straight and the slice pulls into strands."),
    f: T("Base: farina forte 100, latte 65-70 (tangzhong compreso), zucchero 8, burro 8, sale 1,8, lievito di birra 1-1,5. Cottura 180 °C, 30-35 minuti, con o senza coperchio.", "Basis: starkes Mehl 100, Milch 65-70 (inkl. Tangzhong), Zucker 8, Butter 8, Salz 1,8, Hefe 1-1,5. Backen 180 °C, 30-35 Minuten, mit oder ohne Deckel.", "Base: strong flour 100, milk 65-70 (tangzhong included), sugar 8, butter 8, salt 1.8, fresh yeast 1-1.5. Bake 180 °C, 30-35 minutes, lid on or off."), l: 2 },
  { k: "bruehstueck", o: T("Germania", "Deutschland", "Germany"), t: T("Brühstück e Quellstück: i semi che bevono", "Brühstück und Quellstück", "Brühstück and Quellstück: soaked seeds"),
    c: T("Semi, fiocchi o pane vecchio ammollati prima, a freddo (Quellstück) o con acqua bollente (Brühstück).", "Saaten, Flocken oder Altbrot vorher eingeweicht, kalt (Quellstück) oder mit kochendem Wasser (Brühstück).", "Seeds, flakes or old bread soaked beforehand, cold (Quellstück) or with boiling water (Brühstück)."),
    p: T("I semi non rubano acqua all'impasto: mollica umida, crosta che resta croccante, pane che dura una settimana.", "Die Saaten entziehen dem Teig kein Wasser: saftige Krume, lange frisch, eine Woche haltbar.", "Seeds don't steal water from the dough: moist crumb, crust stays crisp, bread keeps a week."),
    f: T("Semi 20-30% della farina con acqua bollente 1:1 (lino anche 1:2), coperti 4-12 ore. È lo stesso principio del Brösel di MikiLab.", "Saaten 20-30% vom Mehl mit kochendem Wasser 1:1 (Leinsaat auch 1:2), abgedeckt 4-12 Stunden. Dasselbe Prinzip wie der MikiLab-Brösel.", "Seeds at 20-30% of the flour with boiling water 1:1 (flax even 1:2), covered 4-12 hours. Same idea as MikiLab's Brösel."), l: 1 },
  { k: "porridge", o: T("Stati Uniti e Nord Europa", "USA und Nordeuropa", "USA and Northern Europe"), t: T("Il pane al porridge", "Porridge-Brot", "Porridge bread"),
    c: T("Fiocchi d'avena (o di altri cereali) cotti come una pappa e aggiunti all'impasto.", "Gekochte Haferflocken (oder andere Flocken) als Brei in den Teig.", "Oats (or other flakes) cooked into a porridge and added to the dough."),
    p: T("Come il tangzhong ma con il cereale intero: sapore dolce, mollica cremosa, molto più acqua nel pane.", "Wie Tangzhong, aber mit ganzem Getreide: süßlich, cremige Krume, viel mehr Wasser im Brot.", "Like tangzhong but with whole grains: sweet flavour, creamy crumb, much more water in the loaf."),
    f: T("Porridge (fiocchi 1 : acqua 2-3, cotto e raffreddato) pari al 20-40% della farina, aggiunto a metà impasto. Un po' di farina in più alla spolvero.", "Brei (Flocken 1 : Wasser 2-3, gekocht und abgekühlt) 20-40% vom Mehl, in der Mitte der Knetzeit zugeben.", "Porridge (flakes 1 : water 2-3, cooked and cooled) at 20-40% of the flour, added halfway through mixing."), l: 2 },
  { k: "acqua_frutta", o: T("Giappone e Francia", "Japan und Frankreich", "Japan and France"), t: T("Il lievito d'acqua di frutta", "Fruchtwasserhefe", "Fruit yeast water"),
    c: T("Frutta (uvetta, mela) in acqua e un pizzico di zucchero, in barattolo per 4-7 giorni finché fa bollicine: diventa un lievito naturale delicato.", "Obst (Rosinen, Apfel) in Wasser mit einer Prise Zucker, 4-7 Tage im Glas, bis es perlt: eine sanfte natürliche Hefe.", "Fruit (raisins, apple) in water with a pinch of sugar, 4-7 days in a jar until it bubbles: a gentle natural leavener."),
    p: T("Lieviti selvatici con pochi batteri acidi: pane profumato e quasi senza acidità, ottimo per brioche e lievitati dolci.", "Wilde Hefen mit wenig Säurebakterien: duftendes, kaum saures Brot, ideal für Brioche und Süßes.", "Wild yeasts with few acid bacteria: fragrant, barely sour bread, great for brioche and sweet doughs."),
    f: T("Si usa per fare un lievitino: acqua di frutta e farina 1:1, 8-12 ore a 26 °C finché raddoppia. Barattolo pulitissimo; se fa muffa o odore cattivo si butta.", "Daraus einen Vorteig: Fruchtwasser und Mehl 1:1, 8-12 Stunden bei 26 °C bis zur Verdopplung. Sehr sauberes Glas; bei Schimmel oder schlechtem Geruch wegwerfen.", "Use it for a starter: fruit water and flour 1:1, 8-12 hours at 26 °C until doubled. Spotless jar; if it moulds or smells bad, throw it away."), l: 2 },
  { k: "laminato_lm", o: T("Francia, oggi ovunque", "Frankreich, heute überall", "France, now everywhere"), t: T("Croissant al lievito madre e pani laminati", "Sauerteig-Croissants und laminierte Brote", "Sourdough croissants and laminated breads"),
    c: T("La sfoglia col burro si fa anche col lievito madre al posto del lievito di birra, e si usa per pani nuovi (es. il pane laminato in cassetta).", "Plunderteig mit Butter auch mit Sauerteig statt Hefe, und für neue Brote (z. B. laminiertes Kastenbrot).", "Butter lamination with sourdough instead of commercial yeast, now used for new breads too (e.g. laminated tin loaf)."),
    p: T("Più sapore e conservazione; servono tempi lunghi e freddo per non far uscire il burro.", "Mehr Geschmack und Haltbarkeit; braucht lange Zeiten und Kälte, damit die Butter nicht austritt.", "More flavour and shelf life; needs long, cold timings so the butter stays in."),
    f: T("Lievito madre 20-25% della farina al posto del lievito di birra; pieghe con l'impasto a 4-6 °C; lievitazione finale lunga a 26-27 °C (mai oltre 28, il burro si scioglie).", "Sauerteig 20-25% vom Mehl statt Hefe; Touren bei 4-6 °C Teigtemperatur; lange Endgare bei 26-27 °C (nie über 28, die Butter schmilzt).", "Sourdough at 20-25% of the flour instead of yeast; folds with the dough at 4-6 °C; long final proof at 26-27 °C (never above 28, the butter melts)."), l: 3 },
  { k: "grani_antichi", o: T("Basilicata e Sud Italia", "Basilikata und Süditalien", "Basilicata and Southern Italy"), t: T("Grani antichi e farine macinate a pietra", "Alte Getreide und Steinmühlenmehle", "Ancient grains and stone-ground flours"),
    c: T("Senatore Cappelli, Saragolla, Maiorca, Timilia: grani duri e teneri del Sud tornati nei forni, spesso macinati a pietra.", "Senatore Cappelli, Saragolla, Maiorca, Timilia: alte Hart- und Weichweizen aus dem Süden, oft steingemahlen.", "Senatore Cappelli, Saragolla, Maiorca, Timilia: old southern durum and soft wheats back in bakeries, often stone-ground."),
    p: T("Più sapore e profumo, ma glutine più debole: impasti che si rompono se li forzi.", "Mehr Geschmack und Duft, aber schwächerer Kleber: Teige reißen, wenn man sie zwingt.", "More flavour and aroma but weaker gluten: doughs tear if you force them."),
    f: T("Impasto più corto e più lento, autolisi di 30-60 minuti, idratazione un po' più bassa all'inizio e acqua aggiunta dopo; stampo o cestino per sostenere la forma.", "Kürzer und langsamer kneten, 30-60 Minuten Autolyse, anfangs etwas weniger Wasser und später zugeben; Form oder Körbchen zur Stütze.", "Shorter, slower mixing, 30-60 min autolyse, slightly lower hydration at first with water added later; a tin or basket to hold the shape."), l: 2 },
  { k: "vapore", o: T("Cina", "China", "China"), t: T("Il pane al vapore: mantou e bao", "Gedämpftes Brot: Mantou und Bao", "Steamed bread: mantou and bao"),
    c: T("Panini bianchissimi cotti al vapore, senza crosta: in Asia sono il pane di ogni giorno.", "Schneeweiße gedämpfte Brötchen ohne Kruste: in Asien das tägliche Brot.", "Snow-white steamed buns with no crust: everyday bread in much of Asia."),
    p: T("Senza forno: bastano una pentola e un cestello. La superficie resta liscia se l'impasto è ben lavorato e la lievitazione corta.", "Ohne Ofen: ein Topf und ein Dämpfkorb genügen. Die Oberfläche bleibt glatt bei gut geknetetem Teig und kurzer Gare.", "No oven: a pot and a steamer basket are enough. The surface stays smooth with a well-kneaded dough and a short proof."),
    f: T("Base: farina debole 100, acqua o latte 50-55, zucchero 5-10, lievito di birra 1, olio 3. Formati su carta forno, 30-45 minuti di lievitazione, vapore 12-15 minuti, poi 3 minuti a fuoco spento prima di aprire.", "Basis: schwaches Mehl 100, Wasser oder Milch 50-55, Zucker 5-10, Hefe 1, Öl 3. Auf Backpapier formen, 30-45 Minuten Gare, 12-15 Minuten dämpfen, dann 3 Minuten bei ausgeschalteter Hitze stehen lassen.", "Base: soft flour 100, water or milk 50-55, sugar 5-10, fresh yeast 1, oil 3. Shape on baking paper, proof 30-45 minutes, steam 12-15 minutes, then rest 3 minutes off the heat before opening."), l: 1 },
];
const LIV = [T("Facile", "Leicht", "Easy"), T("Media", "Mittel", "Medium"), T("Per esperti", "Für Profis", "Advanced")];

export default function NovitaMondo({ onBack }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const L = lang === "de" || lang === "en" ? lang : "it";
  return (
    <div data-testid="novita-page" className="space-y-5 max-w-3xl mx-auto">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="rounded-3xl border border-border bg-card p-5">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-primary inline-flex items-center gap-1.5"><Globe2 className="w-3.5 h-3.5" />{tri("La pagina di Sitor", "Sitors Seite", "Sitor's page")}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-tight mt-1">{tri("Novità dal mondo del pane", "Neues aus der Welt des Brotes", "New from the world of bread")}</h1>
        <p className="text-[14.5px] text-foreground/85 mt-2 leading-snug">{tri(
          "Tecniche nuove o di altri paesi, spiegate in breve: cos'è, perché funziona, come provarla. Le ricette di MikiLab sono di Michele; questa pagina la cura Sitor.",
          "Neue Techniken oder solche aus anderen Ländern, kurz erklärt: was es ist, warum es funktioniert, wie man es ausprobiert. Die Rezepte von MikiLab sind von Michele; diese Seite betreut Sitor.",
          "New techniques or ones from other countries, briefly explained: what it is, why it works, how to try it. MikiLab's recipes are Michele's; this page is curated by Sitor.")}</p>
        <p className="text-[12px] text-muted-foreground mt-2 inline-flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" />{tri("Scritto da Sitor, intelligenza artificiale. Le proporzioni sono punti di partenza: prova e adatta.", "Von Sitor geschrieben, einer KI. Die Mengen sind Ausgangspunkte: ausprobieren und anpassen.", "Written by Sitor, an AI. Ratios are starting points: try and adjust.")}</p>
      </header>
      {SCHEDE.map((s) => (
        <article key={s.k} data-testid={`novita-${s.k}`} className="rounded-3xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-muted-foreground">{s.o[L]}</span>
            <span className="text-[11px] font-black rounded-full bg-primary/10 text-primary px-2.5 py-0.5">{LIV[s.l - 1][L]}</span>
          </div>
          <h2 className="font-display text-2xl font-black leading-tight mt-1">{s.t[L]}</h2>
          <p className="text-[14.5px] leading-relaxed mt-2">{s.c[L]}</p>
          <p className="text-[14px] leading-relaxed mt-2"><b>{tri("Perché funziona", "Warum es funktioniert", "Why it works")}:</b> {s.p[L]}</p>
          <p className="text-[14px] leading-relaxed mt-2 rounded-2xl bg-muted/60 p-3"><b>{tri("Provala così", "So probierst du es", "Try it like this")}:</b> {s.f[L]}</p>
        </article>
      ))}
    </div>
  );
}
