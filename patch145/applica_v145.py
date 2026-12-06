#!/usr/bin/env python3
# MikiLab v145 — La tua attrezzatura: Sitor si adatta. 40 attrezzi da panificio e pasticceria (dalle mani al forno a
# platea); in ogni ricetta il riquadro «Con la tua attrezzatura» (impasto, acqua, forno, lievitazione, grandi
# lievitati); Sitor in chat riceve gli attrezzi per nome e adatta ogni risposta. Richiede la v144.
import shutil, sys, py_compile
from pathlib import Path

P = Path(__file__).resolve().parent
ROOT = P.parent
FE = ROOT / "frontend"; SRC = FE / "src"; BE = ROOT / "backend"
def stop(msg):
    print(f"V145 FERMO: {msg}"); sys.exit(1)

APP = SRC / "App.js"; PAG = SRC / "lib" / "pagine.js"; MAPPA = SRC / "components" / "Mappa.jsx"
HERO = SRC / "components" / "AccademiaHero.jsx"; PANEL = SRC / "components" / "RecipeExtrasPanel.jsx"
CUC = SRC / "lib" / "mycucina.js"; SP = BE / "sitor_public.py"
SITEMAP = FE / "public" / "sitemap.xml"; SW = FE / "public" / "sw.js"
LEGAL = ROOT / "LEGAL_DATA_MAP.md"; STORIA = ROOT / "MIKILAB_STORIA.md"
MANI = FE / "public" / "manifest.json"; IDX = FE / "public" / "index.html"
TUTTI = (APP, PAG, MAPPA, HERO, PANEL, CUC, SP, SITEMAP, SW, LEGAL, STORIA, MANI, IDX)
ICONE = ["app-polpo-180.png", "app-polpo-192.png", "app-polpo-512.png", "app-polpo-maskable-192.png", "app-polpo-maskable-512.png"]
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)}")
NUOVI = ["lib/attrezzatura.js", "components/Attrezzatura.jsx", "components/AttrezzaturaRicetta.jsx"]
for n in NUOVI:
    if not (P / "file/frontend/src" / n).exists(): stop(f"nello zip manca {n}")
for n in ICONE:
    if not (P / "file/frontend/public" / n).exists(): stop(f"nello zip manca {n}")

SOST = {
    APP: [
        ('  PanettoneMichele: () => import("@/components/PanettoneMichele"), // V143\n',
         '  PanettoneMichele: () => import("@/components/PanettoneMichele"), // V143\n'
         '  Attrezzatura: () => import("@/components/Attrezzatura"), // V145\n'),
        ('const PanettoneMichele = pagina("PanettoneMichele"); // V143\n',
         'const PanettoneMichele = pagina("PanettoneMichele"); // V143\n'
         'const Attrezzatura = pagina("Attrezzatura"); // V145\n'),
        ('  if (p.startsWith("/panettone-di-michele")) return "panettonemichele"; // V143\n',
         '  if (p.startsWith("/panettone-di-michele")) return "panettonemichele"; // V143\n'
         '  if (p === "/attrezzatura" || p.startsWith("/attrezzatura/")) return "attrezzatura"; // V145\n'),
        ('              {route === "panettonemichele" && <PanettoneMichele onBack={() => setRoute("home")} />} {/* V143 */}\n',
         '              {route === "panettonemichele" && <PanettoneMichele onBack={() => setRoute("home")} />} {/* V143 */}\n'
         '              {route === "attrezzatura" && <Attrezzatura onBack={() => setRoute("home")} />} {/* V145 */}\n'),
    ],
    PAG: [
        ('  giornale: { path: "/giornale",',
         '  attrezzatura: { path: "/attrezzatura", t: { it: "La tua attrezzatura: Sitor si adatta", de: "Deine Ausstattung: Sitor passt sich an", en: "Your equipment: Sitor adapts" }, d: { it: "Dalle mani al forno a platea: scegli i tuoi attrezzi da panificio e pasticceria e ogni ricetta ti dice come impastare, che acqua usare, come cuocere e far lievitare con quelli.", de: "Von den Händen bis zum Etagenofen: wähle deine Bäcker- und Konditorgeräte, und jedes Rezept sagt dir, wie du damit knetest, welches Wasser, wie du backst und garen lässt.", en: "From your hands to a deck oven: choose your baking and pastry equipment and every recipe tells you how to mix, what water to use, how to bake and proof with it." } }, // V145\n'
         '  giornale: { path: "/giornale",'),
    ],
    MAPPA: [
        ('    V("giornale", T("Il Giornale del Forno",',
         '    V("attrezzatura", T("La tua attrezzatura", "Deine Ausstattung", "Your equipment"), T("40 attrezzi da panificio e pasticceria: ricette e Sitor si adattano", "40 Bäcker- und Konditorgeräte: Rezepte und Sitor passen sich an", "40 baking and pastry tools: recipes and Sitor adapt")), // V145\n'
         '    V("giornale", T("Il Giornale del Forno",'),
    ],
    HERO: [
        ('      <div className="grid grid-cols-2 gap-2">{/* V143: il cuore di MikiLab */}\n',
         '      <button data-testid="hero-attrezzatura" onClick={() => onNav("attrezzatura")} className="w-full text-left rounded-2xl border-2 border-primary/40 bg-primary/[0.07] hover:border-primary p-3.5 flex items-center gap-3">{/* V145 */}\n'
         '        <span className="w-10 h-10 rounded-xl mk-brace-bg text-[#140d09] flex items-center justify-center shrink-0 font-black">⚙</span>\n'
         '        <span className="min-w-0 flex-1"><span className="block font-black text-[15px] leading-tight">{tri("La tua attrezzatura: Sitor si adatta", "Deine Ausstattung: Sitor passt sich an", "Your equipment: Sitor adapts")}</span><span className="block text-[12.5px] text-muted-foreground leading-snug mt-0.5">{tri("Mani o spirale, forno di casa o a platea: ogni ricetta cambia per te", "Hände oder Spiralkneter, Backofen oder Etagenofen: jedes Rezept passt sich an", "Hands or spiral mixer, home or deck oven: every recipe changes for you")}</span></span>\n'
         '        <ArrowRight className="w-4 h-4 text-primary shrink-0" />\n'
         '      </button>\n\n'
         '      <div className="grid grid-cols-2 gap-2">{/* V143: il cuore di MikiLab */}\n'),
    ],
    PANEL: [
        ('import LievitoPerRicetta from "@/components/LievitoPerRicetta"; // V143\n',
         'import LievitoPerRicetta from "@/components/LievitoPerRicetta"; // V143\n'
         'import AttrezzaturaRicetta from "@/components/AttrezzaturaRicetta"; // V145\n'),
        ('      <LievitoPerRicetta recipe={recipe} flour={flour} /> {/* V143: il lievito di Michele per questa ricetta */}\n',
         '      <LievitoPerRicetta recipe={recipe} flour={flour} /> {/* V143: il lievito di Michele per questa ricetta */}\n'
         '      <AttrezzaturaRicetta recipe={recipe} flour={flour} /> {/* V145: con la tua attrezzatura */}\n'),
    ],
    CUC: [
        ('// Stato "La mia cucina" — TUTTO nel dispositivo, niente sul server.\n',
         'import { attrezziPerSitor } from "@/lib/attrezzatura"; // V145\n'
         '// Stato "La mia cucina" — TUTTO nel dispositivo, niente sul server.\n'),
        ('  const t = { ...getTools() };\n',
         '  const t = {}; // V145: gli attrezzi arrivano a Sitor per nome (non più come codici)\n'
         '  try { const att = attrezziPerSitor("it"); if (att) t.attrezzatura = att; } catch { /* */ }\n'),
    ],
    IDX: [  # V145: l'icona dell'app col polpo (prima il logo, dove il polpo non si vedeva)
        ('<meta name="theme-color" content="#1F2124" />', '<meta name="theme-color" content="#17130F" />'),
        ('href="%PUBLIC_URL%/icon-192.png?v=116"', 'href="%PUBLIC_URL%/app-polpo-192.png?v=145"'),
        ('href="%PUBLIC_URL%/apple-touch-icon.png?v=116"', 'href="%PUBLIC_URL%/app-polpo-180.png?v=145"'),
    ],
    SP: [
        ('            tools_line = "ATTREZZI/FORNO DELL\'UTENTE: " + "; ".join(parts)[:400]\n',
         '            # V145: Sitor adatta SEMPRE la risposta all\'attrezzatura di chi scrive\n'
         '            tools_line = ("ATTREZZATURA DELL\'UTENTE (adatta SEMPRE tempi, velocità d\'impasto, temperatura dell\'acqua, forno, vapore e lievitazione a questi attrezzi; '
         'se gli manca qualcosa che servirebbe, proponi l\'alternativa con quello che ha; non consigliare acquisti se non te lo chiede): " + "; ".join(parts)[:700])\n'),
    ],
}
def url(path, prio):
    alt = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="https://mikilab.de/{l}{path}"/>' for l in ("it", "de", "en"))
    alt += f'<xhtml:link rel="alternate" hreflang="x-default" href="https://mikilab.de/en{path}"/>'
    return "".join(f'<url><loc>https://mikilab.de/{l}{path}</loc><changefreq>monthly</changefreq><priority>{prio}</priority>{alt}</url>\n' for l in ("it", "de", "en"))
CACHE_OLD = 'const CACHE_NAME = "mikilab-v122"; // V144'
CACHE_NEW = 'const CACHE_NAME = "mikilab-v123"; // V145'
LEGAL_ADD = """

## 51. V145 — La tua attrezzatura

- **La tua attrezzatura** (`/attrezzatura`) e il riquadro «Con la tua attrezzatura» nelle ricette: gli attrezzi scelti restano nel browser (`localStorage.mikilab_my_tools`, la stessa chiave di prima); i consigli si calcolano nel browser.
- **Sitor**: quando scrivi in chat, l'elenco dei tuoi attrezzi (solo i nomi, es. «Planetaria; Forno ventilato») viene mandato insieme alla domanda, come già succedeva per «La mia cucina». Nessun altro dato.
- **EN (summary):** equipment choices stay in localStorage; only the list of equipment names is sent with a chat question so Sitor can adapt.
"""
RIGA = ("- **v145** La tua attrezzatura: Sitor si adatta (mikilab.de/attrezzatura). 40 attrezzi da panificio e pasticceria in sei gruppi (impastare, cuocere, far lievitare, misurare, formare e incidere, pasticceria e grandi lievitati), tre partenze pronte (casa, appassionato, laboratorio), capienza delle impastatrici. "
        "In ogni ricetta il riquadro «Con la tua attrezzatura»: velocità e minuti d'impasto per spirale, planetaria, forcella, Bimby o mani; temperatura dell'acqua calcolata con la regola del fornaio (attrito della macchina, cucina, lievito madre); forno statico, ventilato, a platea, a legna, fornetto pizza, pietra, acciaio, ghisa, vapore; cella, frigo, forno con la luce; cottura al cuore; panettone capovolto anche senza aghi; abbattitore e sfogliatrice. "
        "Sitor in chat riceve gli attrezzi per nome e adatta ogni risposta. Card in Home, Mappa, sitemap +3, cache v123, LEGAL sez. 51. Nuova icona dell'app (telefono e schermata d'avvio di Android): l'avatar di Michele col polpo visibile, su fondo scuro caldo.")

testi = {f: f.read_text(encoding="utf-8") for f in TUTTI}
if "V145" in testi[APP]: stop("la v145 è già applicata")
if CACHE_OLD not in testi[SW]: stop("prima va applicata la v144 (sw.js non è quello atteso)")
for f, lista in SOST.items():
    for v, _ in lista:
        if testi[f].count(v) != 1: stop(f"{f.relative_to(ROOT)} non è quello atteso ({v.strip()[:60]})")
if testi[SITEMAP].count("</urlset>") != 1: stop("sitemap inattesa")

bk = ROOT / "_backup_v145"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)
try:
    for f, lista in SOST.items():
        t = testi[f]
        for v, n in lista: t = t.replace(v, n, 1)
        f.write_text(t, encoding="utf-8")
    SITEMAP.write_text(testi[SITEMAP].replace("</urlset>", url("/attrezzatura", "0.8") + "</urlset>", 1), encoding="utf-8")
    SW.write_text(testi[SW].replace(CACHE_OLD, CACHE_NEW, 1), encoding="utf-8")
    LEGAL.write_text(testi[LEGAL].rstrip("\n") + LEGAL_ADD, encoding="utf-8")
    STORIA.write_text(testi[STORIA].rstrip("\n") + "\n" + RIGA + "\n", encoding="utf-8")
    for n in NUOVI: shutil.copy2(P / "file/frontend/src" / n, SRC / n)
    for n in ICONE: shutil.copy2(P / "file/frontend/public" / n, FE / "public" / n)
    import json as _json
    man = _json.loads(testi[MANI])
    man["icons"] = [i for i in man.get("icons", []) if "32x32" in str(i.get("sizes"))] + [
        {"src": "app-polpo-192.png?v=145", "type": "image/png", "sizes": "192x192", "purpose": "any"},
        {"src": "app-polpo-512.png?v=145", "type": "image/png", "sizes": "512x512", "purpose": "any"},
        {"src": "app-polpo-maskable-192.png?v=145", "type": "image/png", "sizes": "192x192", "purpose": "maskable"},
        {"src": "app-polpo-maskable-512.png?v=145", "type": "image/png", "sizes": "512x512", "purpose": "maskable"}]
    man["theme_color"] = "#17130F"; man["background_color"] = "#17130F"
    MANI.write_text(_json.dumps(man, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    py_compile.compile(str(SP), doraise=True)
except Exception as e:
    for f in TUTTI: shutil.copy2(bk / f.relative_to(ROOT), f)
    for n in NUOVI:
        if (SRC / n).exists(): (SRC / n).unlink()
    stop(f"errore, ho rimesso tutto com'era: {e}")
for old in ("_backup_v144", "patch144"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old, ignore_errors=True)
print("V145 OK: icona dell'app col polpo, La tua attrezzatura (/attrezzatura), riquadro nelle ricette, Sitor adatta le risposte, card in Home, Mappa, sitemap +3, cache v123, LEGAL sez. 51, backup in _backup_v145")
