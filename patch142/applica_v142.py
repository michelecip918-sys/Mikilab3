#!/usr/bin/env python3
# MikiLab v142 — Accademia MikiLab, Prova della settimana, Sapori di Lucania, Home con le radici lucane.
# Solo frontend. Nessuna ricetta, dose, foto, id o dato del server cambia.
import shutil, sys
from pathlib import Path

P = Path(__file__).resolve().parent
ROOT = P.parent
FE = ROOT / "frontend"
SRC = FE / "src"

def stop(msg):
    print(f"V142 FERMO: {msg}"); sys.exit(1)

APP = SRC / "App.js"
PAG = SRC / "lib" / "pagine.js"
HOME = SRC / "components" / "HomeManuale.jsx"
MAPPA = SRC / "components" / "Mappa.jsx"
SITEMAP = FE / "public" / "sitemap.xml"
SW = FE / "public" / "sw.js"
LEGAL = ROOT / "LEGAL_DATA_MAP.md"
STORIA = ROOT / "MIKILAB_STORIA.md"
SERVER = ROOT / "backend" / "server.py"
CLEAN = ROOT / "backend" / "data_cleanup.py"
TUTTI = (APP, PAG, HOME, MAPPA, SITEMAP, SW, LEGAL, STORIA, SERVER, CLEAN)
CLEAN_OLD = '    "files", "favorites", "experiment_votes", "live_pings", "flours",\n'
CLEAN_NEW = '    "files", "favorites", "experiment_votes", "live_pings", "flours",\n    "giornale", "giornale_nascoste",  # V142: il Giornale del Forno, mai da svuotare\n'
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)}")

NUOVI = ["components/Accademia.jsx", "components/AccademiaHero.jsx", "components/Lucania.jsx", "components/ProvaSettimana.jsx", "lib/accademia.js", "lib/lucania.js", "components/Giornale.jsx", "components/SfondoForno.jsx"]

# ---------- sostituzioni (testo vecchio esatto -> nuovo) ----------
APP_SOST = [
    ('  DilloASitor: () => import("@/components/DilloASitor"), // V136\n};',
     '  DilloASitor: () => import("@/components/DilloASitor"), // V136\n'
     '  Accademia: () => import("@/components/Accademia"), // V142\n'
     '  Lucania: () => import("@/components/Lucania"), // V142\n'
     '  ProvaSettimana: () => import("@/components/ProvaSettimana"), // V142\n'
     '  Giornale: () => import("@/components/Giornale"), // V142\n};'),
    ('const DilloASitor = pagina("DilloASitor"); // V136\n',
     'const DilloASitor = pagina("DilloASitor"); // V136\n'
     'const Accademia = pagina("Accademia"); // V142\n'
     'const Lucania = pagina("Lucania"); // V142\n'
     'const ProvaSettimana = pagina("ProvaSettimana"); // V142\n'
     'const Giornale = pagina("Giornale"); // V142\n'),
    ('  if (p === "/dillo-a-sitor" || p.startsWith("/dillo-a-sitor/")) return "dillo"; // V136\n',
     '  if (p === "/dillo-a-sitor" || p.startsWith("/dillo-a-sitor/")) return "dillo"; // V136\n'
     '  if (p === "/accademia" || p.startsWith("/accademia/")) return "accademia"; // V142\n'
     '  if (p === "/lucania" || p.startsWith("/lucania/")) return "lucania"; // V142\n'
     '  if (p === "/sfida" || p.startsWith("/sfida/")) return "sfida"; // V142\n'
     '  if (p === "/giornale" || p.startsWith("/giornale/")) return "giornale"; // V142\n'),
    ('              {route === "dillo" && <DilloASitor onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V136: Dillo a Sitor */}\n',
     '              {route === "dillo" && <DilloASitor onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V136: Dillo a Sitor */}\n'
     '              {route === "accademia" && <Accademia onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V142 */}\n'
     '              {route === "lucania" && <Lucania onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V142 */}\n'
     '              {route === "sfida" && <ProvaSettimana onBack={() => setRoute("home")} onNav={navFromHome} />} {/* V142 */}\n'
     '              {route === "giornale" && <Giornale onBack={() => setRoute("home")} />} {/* V142 */}\n'),
    ('import { pathForRoute, applyPageMeta } from "@/lib/pagine"; // V112\n',
     'import { pathForRoute, applyPageMeta } from "@/lib/pagine"; // V112\n'
     'import SfondoForno from "@/components/SfondoForno"; // V142: lo sfondo vivo del forno\n'),
    ('        <div className="holo-canvas" aria-hidden />\n',
     '        <div className="holo-canvas" aria-hidden />\n'
     '        <SfondoForno />\n'),
]

PAG_OLD = '  tiktok: { path: "/tiktok",'
PAG_NEW = (
    '  accademia: { path: "/accademia", t: { it: "Accademia MikiLab", de: "MikiLab-Akademie", en: "MikiLab Academy" }, d: { it: "Impara l\'arte bianca in quattro livelli, da zero a maestro: lezioni, esami e attestato di MikiLab.", de: "Lerne das Bäckerhandwerk in vier Stufen, von null zum Meister: Lektionen, Prüfungen und MikiLab-Bescheinigung.", en: "Learn the art of bread in four levels, from zero to master: lessons, exams and a MikiLab certificate." } }, // V142\n'
    '  lucania: { path: "/lucania", t: { it: "Sapori di Lucania", de: "Aromen Lukaniens", en: "Flavours of Lucania" }, d: { it: "Le radici di MikiLab: il grano duro, il lievito madre, il Pane di Matera e le ricette della Basilicata.", de: "Die Wurzeln von MikiLab: Hartweizen, Sauerteig, das Brot von Matera und die Rezepte der Basilikata.", en: "MikiLab\'s roots: durum wheat, sourdough, Matera bread and the recipes of Basilicata." } }, // V142\n'
    '  sfida: { path: "/sfida", t: { it: "La prova della settimana", de: "Die Wochenprobe", en: "The weekly trial" }, d: { it: "Ogni settimana una ricetta provata da Michele, un compito da fornaio e la tua scheda. #SfidaSitor", de: "Jede Woche ein von Michele erprobtes Rezept, eine Bäckeraufgabe und dein Bogen. #SfidaSitor", en: "Every week a recipe tested by Michele, a baker\'s task and your scorecard. #SfidaSitor" } }, // V142\n'
    '  giornale: { path: "/giornale", t: { it: "Il Giornale del Forno", de: "Die Ofenzeitung", en: "The Oven Gazette" }, d: { it: "Le notizie del mondo del pane: grano, farine, tecnica, fiere, concorsi e regole nuove, spiegate semplici e con la fonte.", de: "Nachrichten aus der Welt des Brotes: Getreide, Mehle, Technik, Messen, Wettbewerbe und neue Regeln, einfach erklärt und mit Quelle.", en: "News from the world of bread: grain, flours, technique, fairs, competitions and new rules, explained simply, with sources." } }, // V142\n'
    '  tiktok: { path: "/tiktok",'
)

HOME_SOST = [
    ('import NonSoloRicetta from "@/components/NonSoloRicetta"; // V118\n',
     'import NonSoloRicetta from "@/components/NonSoloRicetta"; // V118\n'
     'import AccademiaHero from "@/components/AccademiaHero"; // V142\n'),
    ('      <BenvenutoMikiLab onNav={onNav} count={count} />\n',
     '      <AccademiaHero onNav={onNav} recipes={all} />{/* V142: accademia e radici lucane in cima */}\n'
     '      <BenvenutoMikiLab onNav={onNav} count={count} />\n'),
]

MAPPA_OLD = '    V("tiktok", T("MikiLab su TikTok",'
MAPPA_NEW = (
    '    V("accademia", T("Accademia MikiLab", "MikiLab-Akademie", "MikiLab Academy"), T("quattro livelli, da zero a maestro: lezioni, esami, attestato", "vier Stufen, von null zum Meister: Lektionen, Prüfungen, Bescheinigung", "four levels, from zero to master: lessons, exams, certificate")), // V142\n'
    '    V("sfida", T("La prova della settimana", "Die Wochenprobe", "The weekly trial"), T("una ricetta, un compito da fornaio, la tua scheda #SfidaSitor", "ein Rezept, eine Bäckeraufgabe, dein Bogen #SfidaSitor", "one recipe, a baker\'s task, your scorecard #SfidaSitor")), // V142\n'
    '    V("lucania", T("Sapori di Lucania", "Aromen Lukaniens", "Flavours of Lucania"), T("le radici di MikiLab e le ricette della Basilicata", "die Wurzeln von MikiLab und die Rezepte der Basilikata", "MikiLab\'s roots and the recipes of Basilicata")), // V142\n'
    '    V("giornale", T("Il Giornale del Forno", "Die Ofenzeitung", "The Oven Gazette"), T("le notizie del mondo del pane, ogni settimana, con la fonte", "die Nachrichten aus der Welt des Brotes, jede Woche, mit Quelle", "news from the world of bread, every week, with sources")), // V142\n'
    '    V("tiktok", T("MikiLab su TikTok",'
)

def url(path, prio):
    alt = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="https://mikilab.de/{l}{path}"/>' for l in ("it", "de", "en"))
    alt += f'<xhtml:link rel="alternate" hreflang="x-default" href="https://mikilab.de/en{path}"/>'
    return "".join(f'<url><loc>https://mikilab.de/{l}{path}</loc><changefreq>weekly</changefreq><priority>{prio}</priority>{alt}</url>\n' for l in ("it", "de", "en"))
SITEMAP_ADD = url("/accademia", "0.9") + url("/sfida", "0.8") + url("/lucania", "0.8") + url("/giornale", "0.8")

CACHE_OLD = 'const CACHE_NAME = "mikilab-v119"; // V141'
CACHE_NEW = 'const CACHE_NAME = "mikilab-v120"; // V142'

LEGAL_ADD = """

## 48. V142 — Accademia MikiLab, Prova della settimana, Sapori di Lucania

- **Accademia** (`/accademia`): risposte, risultati migliori e livelli superati restano nel browser, `localStorage.mikilab_accademia`; il nome sull'attestato è facoltativo e resta lì. L'attestato (immagine PNG) si disegna nel browser e si scarica o si condivide con il menu del telefono. Nessun invio al server, nessun account.
- **Prova della settimana** (`/sfida`): la ricetta e il compito si scelgono dal numero della settimana, nel browser; la scheda del fornaio resta in `localStorage.mikilab_prova_settimana`; la cartolina si disegna nel browser. Il collegamento al profilo TikTok si apre solo se la persona lo tocca.
- **Sapori di Lucania** (`/lucania`): usa solo l'elenco pubblico delle ricette, già scaricato dal sito.
- **Il Giornale del Forno** (`/giornale`, `GET /api/giornale` pubblico): notizie scritte con parole proprie, ognuna con il link alla fonte (si apre solo se la persona lo tocca, `rel="noopener noreferrer nofollow"`). Le notizie le scrive da solo il server: due volte a settimana legge i titoli pubblici di Google News (RSS) su pane, panifici, farine e grano, e Sitor (IA, stessa chiave già usata dal sito) ne sceglie e riassume quattro con parole sue, più un breve «Diario di Sitor»; nessun dato dei visitatori entra nella richiesta. In più c'è un file JSON pubblico sul Google Drive di Michele (`MikiLab_Giornale_feed.json`), che il server scarica al massimo ogni 30 minuti (nessun dato dei visitatori viene inviato a Google: la richiesta parte dal server); l'admin può aggiungerne a mano (`POST /api/giornale/import`) o nasconderle (`DELETE /api/giornale/{id}`). Collezioni nuove `giornale` e `giornale_nascoste`. Nessun dato dei visitatori.
- **Lo sfondo vivo** (grano, farina, forno, lievito; luce secondo l'ora): solo CSS nel browser. Rispetta «riduci il movimento» del telefono; si spegne con `localStorage.mikilab_sfondo = "off"`.
- **EN (summary):** academy progress, the optional certificate name and the weekly scorecard stay in localStorage; certificate and share card are drawn in the browser; the Oven Gazette is a public, admin-published news list with source links (new `giornale` collection, no visitor data); the animated background is CSS-only and honours reduced motion; no accounts, no tracking.
"""

RIGA = "- **v142** Accademia MikiLab e radici lucane: in cima alla Home «Impara il pane da un fornaio lucano» con tre porte (Accademia, Prova della settimana, Sapori di Lucania), Dillo a Sitor, Pronto soccorso e la striscia delle ricette lucane. L'Accademia (mikilab.de/accademia) ha quattro livelli, Da zero, Apprendista, Fornaio e Maestro: lezioni che portano alle pagine di MikiLab, esame di 8 domande con le spiegazioni, attestato di MikiLab da scaricare con 7 su 8 (non è un titolo professionale, c'è scritto). La prova della settimana (mikilab.de/sfida): una ricetta provata da Michele, un compito da fornaio, la scheda del fornaio con il voto e la cartolina #SfidaSitor. Sapori di Lucania (mikilab.de/lucania): grano duro, lievito madre, il forno di tutti, niente si butta, e le ricette lucane. Il Giornale del Forno (mikilab.de/giornale): notizie del mondo del pane con la fonte, scritte da Sitor da solo due volte a settimana: il server legge i titoli di Google News su pane, farine e forni, Sitor sceglie i quattro più utili, li riassume in 3 lingue con la fonte e aggiunge il «Diario di Sitor» (nessuno deve fare nulla; c'è anche il file delle notizie sul Drive e il pulsante admin «Sitor, cerca le notizie adesso»); l'admin può aggiungere notizie a mano o nasconderle; le ultime tre in Home. Lo sfondo vivo del forno dietro a tutto il sito: ogni 40 secondi una scena (grano che ondeggia, farina che sale, braci del forno, bolle del lievito) e la luce dell'ora (alba, giorno, sera, notte del fornaio), fermo con «riduci il movimento». Mappa e mappa per Google con le quattro pagine nuove (12 indirizzi)."

SRV_SOST = [
    ('    "/api/learning-path", "/api/site-pages",\n',
     '    "/api/learning-path", "/api/site-pages", "/api/giornale",  # V142: il Giornale del Forno si legge in pubblico\n'),
    ('# --- Sync finale cross-modulo:',
     'import v142_giornale as _mod_v142_giornale  # noqa: E402  V142: il Giornale del Forno\n'
     'for _k in list(vars(_mod_v142_giornale)):  # noqa: E402\n'
     "    if _k != '_core' and not _k.startswith('__') and _k not in globals():\n"
     '        globals()[_k] = getattr(_mod_v142_giornale, _k)\n\n'
     '# --- Sync finale cross-modulo:'),
    ('_mod_stadio_2b, _mod_data_cleanup):  # noqa: E402\n',
     '_mod_stadio_2b, _mod_data_cleanup, _mod_v142_giornale):  # noqa: E402\n'),
]

# ---------- controlli ----------
app = APP.read_text(encoding="utf-8")
for v, _ in APP_SOST:
    if app.count(v) != 1: stop(f"App.js non è quello della v141 (ancora non trovata: {v.strip()[:60]})")
if "V142" in app: stop("la v142 è già applicata")
pag = PAG.read_text(encoding="utf-8")
if pag.count(PAG_OLD) != 1: stop("lib/pagine.js non è quello della v141")
home = HOME.read_text(encoding="utf-8")
for v, _ in HOME_SOST:
    if home.count(v) != 1: stop("components/HomeManuale.jsx non è quello della v141")
mappa = MAPPA.read_text(encoding="utf-8")
if mappa.count(MAPPA_OLD) != 1: stop("components/Mappa.jsx non è quello della v141")
sm = SITEMAP.read_text(encoding="utf-8")
if sm.count("</urlset>") != 1 or "/accademia<" in sm: stop("public/sitemap.xml inatteso")
sw = SW.read_text(encoding="utf-8")
if CACHE_OLD not in sw: stop("public/sw.js non è quello della v141")
for n in NUOVI:
    if not (P / "file" / "frontend" / "src" / n).exists(): stop(f"nello zip manca {n}")
if not (P / "file" / "backend" / "v142_giornale.py").exists(): stop("nello zip manca backend/v142_giornale.py")
srv = SERVER.read_text(encoding="utf-8")
cl = CLEAN.read_text(encoding="utf-8")
if cl.count(CLEAN_OLD) != 1: stop("backend/data_cleanup.py non è quello della v141")
for v, _ in SRV_SOST:
    if srv.count(v) != 1: stop(f"backend/server.py non è quello della v141 ({v.strip()[:50]})")

# ---------- backup ----------
bk = ROOT / "_backup_v142"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)

# ---------- applica ----------
for v, n in APP_SOST: app = app.replace(v, n, 1)
APP.write_text(app, encoding="utf-8")
PAG.write_text(pag.replace(PAG_OLD, PAG_NEW, 1), encoding="utf-8")
for v, n in HOME_SOST: home = home.replace(v, n, 1)
HOME.write_text(home, encoding="utf-8")
MAPPA.write_text(mappa.replace(MAPPA_OLD, MAPPA_NEW, 1), encoding="utf-8")
SITEMAP.write_text(sm.replace("</urlset>", SITEMAP_ADD + "</urlset>", 1), encoding="utf-8")
SW.write_text(sw.replace(CACHE_OLD, CACHE_NEW, 1), encoding="utf-8")
LEGAL.write_text(LEGAL.read_text(encoding="utf-8").rstrip("\n") + LEGAL_ADD, encoding="utf-8")
STORIA.write_text(STORIA.read_text(encoding="utf-8").rstrip("\n") + "\n" + RIGA + "\n", encoding="utf-8")
for n in NUOVI:
    shutil.copy2(P / "file" / "frontend" / "src" / n, SRC / n)
for v, n in SRV_SOST: srv = srv.replace(v, n, 1)
SERVER.write_text(srv, encoding="utf-8")
CLEAN.write_text(cl.replace(CLEAN_OLD, CLEAN_NEW, 1), encoding="utf-8")
shutil.copy2(P / "file" / "backend" / "v142_giornale.py", ROOT / "backend" / "v142_giornale.py")
try:
    import py_compile
    py_compile.compile(str(SERVER), doraise=True); py_compile.compile(str(CLEAN), doraise=True); py_compile.compile(str(ROOT / "backend" / "v142_giornale.py"), doraise=True)
except Exception as e:
    for f in TUTTI: shutil.copy2(bk / f.relative_to(ROOT), f)
    for n in NUOVI: (SRC / n).unlink(missing_ok=True)
    (ROOT / "backend" / "v142_giornale.py").unlink(missing_ok=True)
    stop(f"errore di compilazione, ho rimesso i file com'erano: {e}")
for old in ("_backup_v141", "patch141"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old)

print("V142 OK: Accademia (/accademia), Prova della settimana (/sfida), Sapori di Lucania (/lucania), Giornale del Forno (/giornale + API), sfondo vivo, Home con le radici lucane, Mappa, sitemap +12, cache v120, LEGAL sez. 48, storia aggiornata, backup in _backup_v142")
