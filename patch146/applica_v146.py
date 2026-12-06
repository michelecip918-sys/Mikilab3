#!/usr/bin/env python3
# MikiLab v146 — Meno «io», più funzioni. Via le frasi su Michele che invecchiano («vent'anni di forno», «curato da anni»)
# e le presentazioni ripetute: la Home, la voce di Sitor, la schermata d'avvio, Sapori di Lucania e la pagina del
# lievito dicono cosa FA il sito. Il giornalista automatico non parla più di Michele. Funziona sia se la v145 era
# già pubblicata sia su una copia appena aggiornata (se un testo è già quello nuovo, lo salta).
import shutil, sys, py_compile
from pathlib import Path
P = Path(__file__).resolve().parent; ROOT = P.parent; SRC = ROOT / "frontend" / "src"; BE = ROOT / "backend"
def stop(m): print(f"V146 FERMO: {m}"); sys.exit(1)
C = SRC / "components"
HERO, SPL, LUC, LIE, GIO = C / "AccademiaHero.jsx", C / "SplashScreen.jsx", C / "Lucania.jsx", C / "LievitoMichele.jsx", BE / "v142_giornale.py"
STORIA = ROOT / "MIKILAB_STORIA.md"; SW = ROOT / "frontend" / "public" / "sw.js"
COPPIE = {
 HERO: [
  ('''    "Ciao, sono Sitor, l'avatar di Michele. Michele è un fornaio lucano: vent'anni di forno tra la Basilicata e la Germania. Qui impari il pane da zero fino a maestro, gratis. Il polpo sul mio braccio è la sua firma. Scegli da dove cominciare: io ti guido passo per passo.",
    "Hallo, ich bin Sitor, Micheles Avatar. Michele ist ein Bäcker aus Lukanien: zwanzig Jahre Backstube zwischen der Basilikata und Deutschland. Hier lernst du Brot von null bis zum Meister, kostenlos. Der Oktopus auf meinem Arm ist sein Zeichen. Wähle, womit du anfängst: Ich führe dich Schritt für Schritt.",
    "Hi, I'm Sitor, Michele's avatar. Michele is a baker from Lucania: twenty years at the oven between Basilicata and Germany. Here you learn bread from zero to master, for free. The octopus on my arm is his signature. Choose where to start: I'll guide you step by step.");''',
   '''    "Ciao, sono Sitor, la guida di MikiLab. Qui trovi ricette provate, la calcolatrice dell'impasto, il lievito madre e un'accademia per imparare da zero fino a maestro. È tutto gratis. Dimmi cosa vuoi infornare e ti guido passo per passo, con i tuoi attrezzi e il tuo forno.",
    "Hallo, ich bin Sitor, der Guide von MikiLab. Hier findest du erprobte Rezepte, den Teigrechner, den Sauerteig und eine Akademie, um von null bis zum Meister zu lernen. Alles kostenlos. Sag mir, was du backen willst, und ich führe dich Schritt für Schritt, mit deinen Geräten und deinem Ofen.",
    "Hi, I'm Sitor, MikiLab's guide. Here you'll find tested recipes, the dough calculator, sourdough and an academy to learn from zero to master. It's all free. Tell me what you want to bake and I'll guide you step by step, with your own equipment and oven.");'''),
  ('{tri("Impara il pane da un ", "Lerne Brot von einem ", "Learn bread from a ")}<span className="mk-brace-text">{tri("fornaio lucano.", "lukanischen Bäcker.", "Lucanian baker.")}</span>',
   '{tri("Il pane, ", "Brot backen, ", "Bread, ")}<span className="mk-brace-text">{tri("da zero a maestro.", "von null bis zum Meister.", "from zero to master.")}</span>'),
  ('"Vent\'anni di forno tra la Basilicata e la Germania, ricette provate, un\'accademia per studiare e Sitor che ti guida passo per passo. Tutto gratis."',
   '"Ricette provate, calcoli dell\'impasto, lievito madre, accademia con esami e Sitor che ti guida passo per passo con i tuoi attrezzi. Tutto gratis."'),
  ('"Zwanzig Jahre Backstube zwischen der Basilikata und Deutschland, erprobte Rezepte, eine Akademie zum Lernen und Sitor, der dich Schritt für Schritt führt. Alles kostenlos."',
   '"Erprobte Rezepte, Teigberechnung, Sauerteig, eine Akademie mit Prüfungen und Sitor, der dich Schritt für Schritt mit deinen Geräten führt. Alles kostenlos."'),
  ('"Twenty years at the oven between Basilicata and Germany, tested recipes, an academy to study in, and Sitor guiding you step by step. All free."',
   '"Tested recipes, dough calculations, sourdough, an academy with exams and Sitor guiding you step by step with your own equipment. All free."'),
  ('"Ti passo MikiLab: impari il pane da un fornaio lucano, da zero a maestro, gratis.", "Ich schicke dir MikiLab: Brot lernen von einem lukanischen Bäcker, von null bis zum Meister, kostenlos.", "Here\'s MikiLab: learn bread from a Lucanian baker, from zero to master, for free."',
   '"Ti passo MikiLab: ricette di pane, pizza e dolci provate, calcoli e una guida passo per passo, gratis.", "Ich schicke dir MikiLab: erprobte Rezepte für Brot, Pizza und Süßes, Berechnungen und eine Anleitung Schritt für Schritt, kostenlos.", "Here\'s MikiLab: tested bread, pizza and pastry recipes, calculators and a step-by-step guide, for free."'),
 ],
 SPL: [('{tri("Il pane di un fornaio lucano", "Das Brot eines lukanischen Bäckers", "Bread from a Lucanian baker")}',
        '{tri("Pane, pizza e dolci passo per passo", "Brot, Pizza und Süßes Schritt für Schritt", "Bread, pizza and pastry step by step")}')],
 LUC: [
  ('"MikiLab nasce qui. Michele è lucano: ha imparato il mestiere dai panettieri di Miglionico, a pochi chilometri da Matera, e da vent\'anni porta il pane della sua terra tra l\'Italia e la Germania."',
   '"Le radici di MikiLab: il grano duro, il lievito madre e i pani della Basilicata. Le ricette e le tecniche di questa terra, spiegate passo per passo."'),
  ('"MikiLab kommt von hier. Michele ist Lukaner: er hat das Handwerk bei den Bäckern von Miglionico gelernt, wenige Kilometer von Matera, und bringt seit zwanzig Jahren das Brot seiner Heimat zwischen Italien und Deutschland."',
   '"Die Wurzeln von MikiLab: Hartweizen, Sauerteig und die Brote der Basilikata. Die Rezepte und Techniken dieser Region, Schritt für Schritt erklärt."'),
  ('"MikiLab was born here. Michele is Lucanian: he learned the trade from the bakers of Miglionico, a few kilometres from Matera, and for twenty years has carried his land\'s bread between Italy and Germany."',
   '"MikiLab\'s roots: durum wheat, sourdough and the breads of Basilicata. The recipes and techniques of this land, explained step by step."'),
 ],
 LIE: [('{tri("Curato ogni giorno da anni. Ecco il metodo, senza segreti.", "Seit Jahren jeden Tag gepflegt. Hier die Methode, ohne Geheimnisse.", "Cared for every day, for years. Here is the method, no secrets.")}',
        '{tri("Il metodo completo, senza segreti: bagnetto, rinfreschi, temperature, problemi e soluzioni.", "Die ganze Methode, ohne Geheimnisse: Bad, Auffrischungen, Temperaturen, Probleme und Lösungen.", "The full method, no secrets: bath, refreshes, temperatures, problems and fixes.")}')],
 GIO: [('"Sei Sitor, la guida IA di MikiLab (mikilab.de), il sito di Michele, panettiere lucano che lavora in Germania. "',
        '"Sei Sitor, la guida IA di MikiLab (mikilab.de), il sito gratuito per imparare il pane. Non parlare di Michele né della sua storia: parla solo delle notizie e del lavoro in forno. "')],
}
CACHE = [('const CACHE_NAME = "mikilab-v123"; // V145', 'const CACHE_NAME = "mikilab-v124"; // V146')]
TUTTI = list(COPPIE) + [SW, STORIA]
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)} (serve la v145)")
testi = {f: f.read_text(encoding="utf-8") for f in TUTTI}
if "V146" in testi[SW]: stop("la v146 è già applicata")
if CACHE[0][0] not in testi[SW]: stop("prima va applicata la v145")
nuovi = {}
for f, lista in COPPIE.items():
    t = testi[f]
    for old, new in lista:
        if t.count(old) == 1: t = t.replace(old, new)
        elif new in t: pass
        else: stop(f"{f.relative_to(ROOT)}: testo inatteso ({old.strip()[:50]})")
    nuovi[f] = t
bk = ROOT / "_backup_v146"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)
try:
    for f, t in nuovi.items(): f.write_text(t, encoding="utf-8")
    SW.write_text(testi[SW].replace(CACHE[0][0], CACHE[0][1]), encoding="utf-8")
    STORIA.write_text(testi[STORIA].rstrip("\n") + "\n- **v146** Meno «io», più funzioni: tolte le frasi su Michele che invecchiano («vent'anni di forno», «curato da anni») dalla Home, dalla voce di Sitor, dall'avvio, da Sapori di Lucania e dalla pagina del lievito; ora dicono cosa fa il sito. Il giornalista automatico non parla più di Michele. Cache v124.\n", encoding="utf-8")
    py_compile.compile(str(GIO), doraise=True)
except Exception as e:
    for f in TUTTI: shutil.copy2(bk / f.relative_to(ROOT), f)
    stop(f"errore, ho rimesso tutto com'era: {e}")
for old in ("_backup_v145", "patch145"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old, ignore_errors=True)
print("V146 OK: testi su cosa fa il sito (Home, voce di Sitor, avvio, Lucania, lievito), giornalista senza biografia, cache v124")
