#!/usr/bin/env python3
# MikiLab v144 — «Brace lucana»: stile nuovo (colori di brace e grano), l'avatar di Michele col polpo grande all'apertura
# e in cima alla Home, «Ascolta Sitor» e «Passa MikiLab a un amico»; server più leggero (lista ricette pronta e
# compressa, librerie dell'IA caricate solo quando servono); Google: l'indirizzo «buono» (canonical) giusto anche
# mentre una ricetta si sta caricando. Richiede v142 e v143. Nessuna ricetta, dose, foto, id o dato cambia.
import shutil, sys, py_compile
from pathlib import Path

P = Path(__file__).resolve().parent
ROOT = P.parent
FE = ROOT / "frontend"
SRC = FE / "src"
BE = ROOT / "backend"

def stop(msg):
    print(f"V144 FERMO: {msg}"); sys.exit(1)

APP = SRC / "App.js"
CSS = SRC / "index.css"
PAG = SRC / "lib" / "pagine.js"
SERVER = BE / "server.py"
SW = FE / "public" / "sw.js"
LEGAL = ROOT / "LEGAL_DATA_MAP.md"
STORIA = ROOT / "MIKILAB_STORIA.md"
HERO = SRC / "components" / "AccademiaHero.jsx"
SPLASH = SRC / "components" / "SplashScreen.jsx"
TUTTI = (APP, CSS, PAG, SERVER, SW, LEGAL, STORIA, HERO, SPLASH)
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)}")
COPIE = {
    P / "file/frontend/src/components/SitorPolpo.jsx": SRC / "components" / "SitorPolpo.jsx",
    P / "file/frontend/src/components/SplashScreen.jsx": SPLASH,
    P / "file/frontend/src/components/AccademiaHero.jsx": HERO,
    P / "file/backend/v144_veloce.py": BE / "v144_veloce.py",
}
for s in COPIE:
    if not s.exists(): stop(f"nello zip manca {s.relative_to(P)}")
TEMA = (P / "tema_v144.css").read_text(encoding="utf-8") if (P / "tema_v144.css").exists() else stop("nello zip manca tema_v144.css")

SOST = {
    PAG: [
        ('      if (route === "recipes") { const aperta = ricettaAperta(); if (aperta) { applyRecipeSeo(aperta, lang); return; } }\n',
         '      if (route === "recipes") { const aperta = ricettaAperta(); if (aperta) { applyRecipeSeo(aperta, lang); return; } }\n'
         '      // V144 — Google: mentre una ricetta si sta ancora caricando, l\'indirizzo «buono» è quello della ricetta, non la Home\n'
         '      // (prima Google vedeva per un attimo «canonical = Home» e segnalava «Pagina duplicata, Google ha scelto un canonical diverso»).\n'
         '      if (route === "recipes") { const rm = (window.location.pathname || "").match(/^\\/(?:(?:it|de|en)\\/)?(ricetta\\/[^/?#]+(?:\\/[^/?#]+)?)/i); if (rm) { const q = `${SITO}/${linguaIndirizzo(lang)}/${rm[1]}`; setCanonical(q); setMeta(\'meta[property="og:url"]\', "content", q); return; } }\n'),
    ],
    SERVER: [
        ('from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone, ImageContent\n'
         'from elevenlabs import ElevenLabs, VoiceSettings\n',
         '# V144: le librerie dell\'IA si caricano solo alla prima domanda a Sitor (memoria più leggera all\'avvio)\n'
         'from v144_veloce import Pigro as _Pigro, CacheRicette as _CacheRicette  # V144\n'
         'LlmChat = _Pigro("emergentintegrations.llm.chat", "LlmChat")\n'
         'UserMessage = _Pigro("emergentintegrations.llm.chat", "UserMessage")\n'
         'TextDelta = _Pigro("emergentintegrations.llm.chat", "TextDelta")\n'
         'StreamDone = _Pigro("emergentintegrations.llm.chat", "StreamDone")\n'
         'ImageContent = _Pigro("emergentintegrations.llm.chat", "ImageContent")\n'
         'ElevenLabs = _Pigro("elevenlabs", "ElevenLabs")\n'
         'VoiceSettings = _Pigro("elevenlabs", "VoiceSettings")\n'),
        ('app.add_middleware(GateMiddleware)\n',
         'app.add_middleware(_CacheRicette)  # V144: lista pubblica delle ricette pronta e compressa (5 min, svuotata a ogni modifica)\n'
         'app.add_middleware(GateMiddleware)\n'),
    ],
}
CACHE_OLD = 'const CACHE_NAME = "mikilab-v121"; // V143'
CACHE_NEW = 'const CACHE_NAME = "mikilab-v122"; // V144'
MARCA_CSS = "V144 — «BRACE LUCANA»"

LEGAL_ADD = """

## 50. V144 — Stile «Brace lucana», avatar col polpo, server più leggero

- **Avatar all'apertura e in Home**: solo l'immagine già pubblicata `sitor_official.webp`; nessun dato. La schermata d'apertura usa come prima `sessionStorage.mikilab_splash_shown`.
- **«Ascolta Sitor»**: la voce del dispositivo (vedi sezioni sulla voce); nessun invio al server.
- **«Passa MikiLab a un amico»**: usa la condivisione del telefono (Web Share) o copia il link negli appunti; MikiLab non vede a chi lo mandi.
- **Server**: la lista pubblica delle ricette viene tenuta in memoria per 5 minuti (uguale per tutti, senza dati personali); chi ha una sessione (admin) la riceve sempre fresca.
- **EN (summary):** visual restyle, avatar image, device voice, device share sheet; the server caches the public recipe list for 5 minutes. No new personal data is collected.
"""
RIGA = ("- **v144** «Brace lucana». Stile nuovo di MikiLab con i colori del forno lucano: brace (arancio fuoco), grano duro (oro), tufo dei Sassi (crema) e la notte del fornaio (nero caldo), chiaro e scuro; striscia di brace che scorre in cima. "
        "All'apertura e in cima alla Home l'avatar di Michele grande, col polpo sull'avambraccio sinistro acceso da un anello di brace e la targhetta «Il polpo: la firma di Michele» (prima, all'apertura, c'era il logo piccolo e il polpo non si vedeva). "
        "In Home «Ascolta Sitor» (presentazione a voce) e «Passa MikiLab a un amico» (condivisione del telefono). "
        "Server più leggero per l'avviso di Emergent «severe performance issues»: lista pubblica delle ricette pronta e compressa per 5 minuti, svuotata a ogni modifica; librerie dell'IA caricate alla prima domanda. "
        "Google: durante il caricamento di una ricetta il canonical è già quello della ricetta (prima per un attimo era la Home: «Pagina duplicata, Google ha scelto un canonical diverso»).")

# ---------- controlli ----------
testi = {f: f.read_text(encoding="utf-8") for f in TUTTI}
if MARCA_CSS in testi[CSS] or "V144" in testi[SERVER]: stop("la v144 è già applicata")
if "V143" not in testi[APP]: stop("prima vanno applicate la v142 e la v143")
if "V143: il cuore di MikiLab" not in testi[HERO]: stop("AccademiaHero.jsx non è quello della v143")
for f, lista in SOST.items():
    for v, _ in lista:
        if testi[f].count(v) != 1: stop(f"{f.relative_to(ROOT)} non è quello atteso ({v.strip()[:60]})")
if CACHE_OLD not in testi[SW]: stop("sw.js non è quello della v143")

# ---------- backup e applica ----------
bk = ROOT / "_backup_v144"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)
def ripristina():
    for f in TUTTI: shutil.copy2(bk / f.relative_to(ROOT), f)
    for s, d in COPIE.items():
        if d not in TUTTI and d.exists(): d.unlink()
try:
    for f, lista in SOST.items():
        t = testi[f]
        for v, n in lista: t = t.replace(v, n, 1)
        f.write_text(t, encoding="utf-8")
    CSS.write_text(testi[CSS].rstrip("\n") + "\n" + TEMA, encoding="utf-8")
    SW.write_text(testi[SW].replace(CACHE_OLD, CACHE_NEW, 1), encoding="utf-8")
    LEGAL.write_text(testi[LEGAL].rstrip("\n") + LEGAL_ADD, encoding="utf-8")
    STORIA.write_text(testi[STORIA].rstrip("\n") + "\n" + RIGA + "\n", encoding="utf-8")
    for s, d in COPIE.items(): shutil.copy2(s, d)
    py_compile.compile(str(SERVER), doraise=True)
    py_compile.compile(str(BE / "v144_veloce.py"), doraise=True)
except Exception as e:
    ripristina()
    stop(f"errore, ho rimesso tutto com'era: {e}")
for old in ("_backup_v142", "_backup_v143", "patch142", "patch143"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old, ignore_errors=True)
print("V144 OK: stile Brace lucana, avatar col polpo all'apertura e in Home, Ascolta Sitor, Passa MikiLab, server più leggero (cache ricette + IA pigra), canonical delle ricette, cache v122, LEGAL sez. 50, storia aggiornata, backup in _backup_v144")
