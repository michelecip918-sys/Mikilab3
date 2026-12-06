#!/usr/bin/env python3
# MikiLab v143 — Il cuore di Michele: il lievito madre di Michele (pagina + piano dei rinfreschi in ogni ricetta col
# lievito madre), il panettone di Michele guidato da Sitor, la scheda tecnica del miglioratore. Solo frontend.
# Richiede la v142 già applicata. Nessuna ricetta, dose del ricettario, foto, id o dato del server cambia.
import shutil, sys
from pathlib import Path

P = Path(__file__).resolve().parent
ROOT = P.parent
FE = ROOT / "frontend"
SRC = FE / "src"

def stop(msg):
    print(f"V143 FERMO: {msg}"); sys.exit(1)

APP = SRC / "App.js"
PAG = SRC / "lib" / "pagine.js"
MAPPA = SRC / "components" / "Mappa.jsx"
HERO = SRC / "components" / "AccademiaHero.jsx"
PANEL = SRC / "components" / "RecipeExtrasPanel.jsx"
MIGL = SRC / "components" / "MiglioratorePage.jsx"
SITEMAP = FE / "public" / "sitemap.xml"
SW = FE / "public" / "sw.js"
LEGAL = ROOT / "LEGAL_DATA_MAP.md"
STORIA = ROOT / "MIKILAB_STORIA.md"
TUTTI = (APP, PAG, MAPPA, HERO, PANEL, MIGL, SITEMAP, SW, LEGAL, STORIA)
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)} (la v142 è applicata?)")
NUOVI = ["lib/lievitoMichele.js", "components/LievitoPerRicetta.jsx", "components/LievitoMichele.jsx", "components/PanettoneMichele.jsx", "components/MiglioratoreScheda.jsx"]

SOST = {
    APP: [
        ('  Giornale: () => import("@/components/Giornale"), // V142\n',
         '  Giornale: () => import("@/components/Giornale"), // V142\n'
         '  LievitoMichele: () => import("@/components/LievitoMichele"), // V143\n'
         '  PanettoneMichele: () => import("@/components/PanettoneMichele"), // V143\n'),
        ('const Giornale = pagina("Giornale"); // V142\n',
         'const Giornale = pagina("Giornale"); // V142\n'
         'const LievitoMichele = pagina("LievitoMichele"); // V143\n'
         'const PanettoneMichele = pagina("PanettoneMichele"); // V143\n'),
        ('  if (p === "/giornale" || p.startsWith("/giornale/")) return "giornale"; // V142\n',
         '  if (p === "/giornale" || p.startsWith("/giornale/")) return "giornale"; // V142\n'
         '  if (p.startsWith("/lievito-di-michele")) return "lievitomichele"; // V143\n'
         '  if (p.startsWith("/panettone-di-michele")) return "panettonemichele"; // V143\n'),
        ('              {route === "giornale" && <Giornale onBack={() => setRoute("home")} />} {/* V142 */}\n',
         '              {route === "giornale" && <Giornale onBack={() => setRoute("home")} />} {/* V142 */}\n'
         '              {route === "lievitomichele" && <LievitoMichele onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V143 */}\n'
         '              {route === "panettonemichele" && <PanettoneMichele onBack={() => setRoute("home")} />} {/* V143 */}\n'),
    ],
    PAG: [
        ('  giornale: { path: "/giornale",',
         '  lievitomichele: { path: "/lievito-di-michele", t: { it: "Il lievito madre di Michele", de: "Micheles Sauerteig", en: "Michele\'s sourdough starter" }, d: { it: "Il metodo con cui Michele cura il suo lievito madre ogni giorno: bagnetto, rinfreschi, temperature, pH, problemi e soluzioni, e il calcolatore dei rinfreschi.", de: "Die Methode, mit der Michele seinen Sauerteig täglich pflegt: Bad, Auffrischungen, Temperaturen, pH, Probleme und Lösungen, und der Auffrischungsrechner.", en: "The method Michele uses to care for his starter every day: bath, refreshes, temperatures, pH, problems and fixes, and the refresh calculator." } }, // V143\n'
         '  panettonemichele: { path: "/panettone-di-michele", t: { it: "Il panettone di Michele", de: "Micheles Panettone", en: "Michele\'s panettone" }, d: { it: "Il panettone di Michele guidato da Sitor: due impasti, lievito madre, glassa alle mandorle, sei gusti, dosi calcolate sui tuoi pezzi e timer.", de: "Micheles Panettone mit Sitor: zwei Teige, Sauerteig, Mandelglasur, sechs Sorten, Mengen für deine Stücke und Timer.", en: "Michele\'s panettone guided by Sitor: two doughs, sourdough, almond glaze, six flavours, amounts for your pieces and timers." } }, // V143\n'
         '  giornale: { path: "/giornale",'),
    ],
    MAPPA: [
        ('    V("giornale", T("Il Giornale del Forno",',
         '    V("lievitomichele", T("Il lievito madre di Michele", "Micheles Sauerteig", "Michele\'s sourdough starter"), T("il metodo, i problemi e il calcolatore dei rinfreschi", "die Methode, Probleme und der Auffrischungsrechner", "the method, problems and the refresh calculator")), // V143\n'
         '    V("panettonemichele", T("Il panettone di Michele", "Micheles Panettone", "Michele\'s panettone"), T("guidato da Sitor: sei gusti, dosi sui tuoi pezzi, timer", "mit Sitor: sechs Sorten, Mengen für deine Stücke, Timer", "guided by Sitor: six flavours, amounts for your pieces, timers")), // V143\n'
         '    V("giornale", T("Il Giornale del Forno",'),
    ],
    HERO: [
        ('      <button data-testid="hero-giornale"',
         '      <div className="grid grid-cols-2 gap-2">{/* V143: il cuore di MikiLab */}\n'
         '        <button data-testid="hero-lievito" onClick={() => onNav("lievitomichele")} className="text-left rounded-2xl border-2 border-[#c9a24a]/60 bg-[#c9a24a]/10 p-3.5 hover:border-[#c9a24a]">\n'
         '          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#8a6d2b] dark:text-[#e0c27a]">{tri("Il cuore di MikiLab", "Das Herz von MikiLab", "The heart of MikiLab")}</span>\n'
         '          <span className="block font-display text-[17px] font-black leading-tight mt-0.5">{tri("Il lievito madre di Michele", "Micheles Sauerteig", "Michele\'s starter")}</span>\n'
         '        </button>\n'
         '        <button data-testid="hero-panettone" onClick={() => onNav("panettonemichele")} className="text-left rounded-2xl border-2 border-[#7a3b1d]/40 bg-[#7a3b1d]/10 p-3.5 hover:border-[#7a3b1d]">\n'
         '          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#7a3b1d] dark:text-[#e0a36a]">{tri("Guidato da Sitor", "Mit Sitor", "Guided by Sitor")}</span>\n'
         '          <span className="block font-display text-[17px] font-black leading-tight mt-0.5">{tri("Il panettone di Michele", "Micheles Panettone", "Michele\'s panettone")}</span>\n'
         '        </button>\n'
         '      </div>\n\n'
         '      <button data-testid="hero-giornale"'),
    ],
    PANEL: [
        ('import BroselBox from "@/components/BroselBox"; // V121\n',
         'import BroselBox from "@/components/BroselBox"; // V121\n'
         'import LievitoPerRicetta from "@/components/LievitoPerRicetta"; // V143\n'),
        ('      <BroselBox recipe={recipe} flour={flour} /> {/* V121: il tocco di Michele */}\n',
         '      <BroselBox recipe={recipe} flour={flour} /> {/* V121: il tocco di Michele */}\n'
         '      <LievitoPerRicetta recipe={recipe} flour={flour} /> {/* V143: il lievito di Michele per questa ricetta */}\n'),
    ],
    MIGL: [
        ('import HomemadeBox from "@/components/HomemadeBox"; // V122\n',
         'import HomemadeBox from "@/components/HomemadeBox"; // V122\n'
         'import MiglioratoreScheda from "@/components/MiglioratoreScheda"; // V143\n'),
        ('      <HomemadeBox L={L} /> {/* V122 */}\n',
         '      <HomemadeBox L={L} /> {/* V122 */}\n'
         '      <MiglioratoreScheda L={L} /> {/* V143: la scheda tecnica */}\n'),
    ],
}

def url(path, prio):
    alt = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="https://mikilab.de/{l}{path}"/>' for l in ("it", "de", "en"))
    alt += f'<xhtml:link rel="alternate" hreflang="x-default" href="https://mikilab.de/en{path}"/>'
    return "".join(f'<url><loc>https://mikilab.de/{l}{path}</loc><changefreq>monthly</changefreq><priority>{prio}</priority>{alt}</url>\n' for l in ("it", "de", "en"))
SITEMAP_ADD = url("/lievito-di-michele", "0.9") + url("/panettone-di-michele", "0.9")
CACHE_OLD = 'const CACHE_NAME = "mikilab-v120"; // V142'
CACHE_NEW = 'const CACHE_NAME = "mikilab-v121"; // V143'

LEGAL_ADD = """

## 49. V143 — Il lievito di Michele, il panettone di Michele, la scheda del miglioratore

- **Il lievito madre di Michele** (`/lievito-di-michele`) e il riquadro «Il lievito madre di Michele» dentro le ricette col lievito madre: grammi e orari dei rinfreschi si calcolano nel browser dall'ora scelta; nulla viene salvato o inviato.
- **Il panettone di Michele** (`/panettone-di-michele`): pezzi, gusti e passi fatti restano nel browser, `localStorage.mikilab_panettone_michele`. «Sitor, leggi» usa la voce già esistente del sito (vedi sezioni sulla voce).
- **La scheda tecnica del miglioratore**: solo testi.
- **EN (summary):** refresh plans are computed in the browser; panettone choices and progress stay in localStorage; no new data is collected or sent.
"""
RIGA = "- **v143** Il cuore di Michele. Il lievito madre di Michele (mikilab.de/lievito-di-michele): il suo metodo (bagnetto a 28 °C, rinfresco di giorno 1:2 al 30% per 4 ore a 28 °C, di sera 1:1 al 45% la notte a 16 °C, pronto a pH 4,1-4,3), i problemi e le soluzioni e il calcolatore dei rinfreschi; senza la storia del lievito, per scelta di Michele. In ogni ricetta col lievito madre il riquadro «Il lievito madre di Michele»: quanti grammi servono per la farina scelta e gli orari di bagnetto e rinfreschi contati all'indietro dall'ora dell'impasto (tre rinfreschi per i grandi lievitati). Il panettone di Michele guidato da Sitor (mikilab.de/panettone-di-michele): formula sua su 1000 g di farina, due impasti, glassa alle mandorle, sei gusti (limone, albicocca e cioccolato bianco, caramello e cocco, biscotto caramellato, cioccolato e noci al miele, solo cioccolato), dosi calcolate sui pezzi scelti, dieci passi letti da Sitor con i timer, forno di casa statico a 160 °C fino a 92 °C al cuore. La scheda tecnica del miglioratore: quando sì e quando no, uso passo per passo, cosa cambia nel pane, problemi e soluzioni, conservazione, la prova del confronto. In Home: il lievito e il panettone di Michele. Mappa e mappa per Google (+6 indirizzi). Foto sbagliate rifatte da Emergent (vedi IMMAGINI_v143.md)."

# ---------- controlli ----------
testi = {f: f.read_text(encoding="utf-8") for f in TUTTI}
if "V143" in testi[APP]: stop("la v143 è già applicata")
if "V142" not in testi[APP]: stop("prima va applicata la v142")
for f, lista in SOST.items():
    for v, _ in lista:
        if testi[f].count(v) != 1: stop(f"{f.relative_to(ROOT)} non è quello atteso ({v.strip()[:50]})")
if testi[SITEMAP].count("</urlset>") != 1: stop("sitemap inattesa")
if CACHE_OLD not in testi[SW]: stop("sw.js non è quello della v142")
for n in NUOVI:
    if not (P / "file" / "frontend" / "src" / n).exists(): stop(f"nello zip manca {n}")

# ---------- backup e applica ----------
bk = ROOT / "_backup_v143"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)
for f, lista in SOST.items():
    t = testi[f]
    for v, n in lista: t = t.replace(v, n, 1)
    f.write_text(t, encoding="utf-8")
SITEMAP.write_text(testi[SITEMAP].replace("</urlset>", SITEMAP_ADD + "</urlset>", 1), encoding="utf-8")
SW.write_text(testi[SW].replace(CACHE_OLD, CACHE_NEW, 1), encoding="utf-8")
LEGAL.write_text(testi[LEGAL].rstrip("\n") + LEGAL_ADD, encoding="utf-8")
STORIA.write_text(testi[STORIA].rstrip("\n") + "\n" + RIGA + "\n", encoding="utf-8")
for n in NUOVI:
    shutil.copy2(P / "file" / "frontend" / "src" / n, SRC / n)
for old in ("_backup_v142", "patch142"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old)
print("V143 OK: lievito di Michele (/lievito-di-michele + riquadro nelle ricette), panettone di Michele (/panettone-di-michele), scheda del miglioratore, Home, Mappa, sitemap +6, cache v121, LEGAL sez. 49, storia aggiornata, backup in _backup_v143")
