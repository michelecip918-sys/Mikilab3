# -*- coding: utf-8 -*-
"""MikiLab V141 — lancia dalla cartella principale del progetto: python patch141/applica_v141.py
Controlla prima che il progetto sia quello con la v140; se qualcosa non torna si ferma senza toccare niente."""
import shutil, sys, py_compile
from pathlib import Path

ROOT = Path.cwd()
P = Path(__file__).resolve().parent
B = ROOT / "backend"
SP = B / "sitor_public.py"
SERVER = B / "server.py"
AC = ROOT / "frontend" / "src" / "components" / "AdminCosts.jsx"
SW = ROOT / "frontend" / "public" / "sw.js"
STORIA = ROOT / "MIKILAB_STORIA.md"


def stop(msg):
    print("V141 FERMO: " + msg + " — non ho toccato niente.")
    sys.exit(1)


SOST = [  # (vecchio, nuovo) in sitor_public.py: ognuno deve comparire UNA volta sola
    ("from course_builder import build_course as _build_course, proc_hash as _proc_hash\n",
     "from course_builder import build_course as _build_course, proc_hash as _proc_hash\nimport v141_sitor_diag as _v141  # V141\n"),
    ("    for _mdl in ([model, SITOR_PUBLIC_MODEL] if model != SITOR_PUBLIC_MODEL else [model]):  # V113: se il modello grande non risponde, riprova col normale\n",
     "    for _mdl in _v141.modelli(model, SITOR_PUBLIC_MODEL):  # V113+V141: se un modello non risponde, prova i successivi\n"
     "        _prov141, _mod141 = _v141.provider_modello(_mdl)\n"),
    ('system_message=sysmsg).with_model("anthropic", _mdl).with_params(max_tokens=max_tok)',
     'system_message=sysmsg).with_model(_prov141, _mod141).with_params(max_tokens=max_tok)'),
    ("            if reply:\n                break\n",
     "            if reply:\n                await _v141.segna_ok(db, \"chat\", _mdl)  # V141\n                break\n"),
    ('            logging.getLogger(__name__).warning("sitor chat fail (%s): %s", _mdl, str(e)[:120])\n',
     '            logging.getLogger(__name__).warning("sitor chat fail (%s): %s", _mdl, str(e)[:120])\n'
     '            await _v141.segna_errore(db, "chat", _mdl, e)  # V141\n'),
    ('        fb = {"it": "Scusa, ho avuto un intoppo. Riprova tra poco.",\n',
     '        await _v141.restituisci(db, dev)  # V141: il messaggio non riuscito non conta nel limite\n'
     '        fb = {"it": "Scusa, ho avuto un intoppo. Riprova tra poco.",\n'),
    ('        logging.getLogger(__name__).warning("photo diag fail: %s", str(e)[:120])\n',
     '        logging.getLogger(__name__).warning("photo diag fail: %s", str(e)[:120])\n'
     '        await _v141.segna_errore(db, "foto", SITOR_PUBLIC_MODEL, e)  # V141\n'),
    ('        logging.getLogger(__name__).warning("plan fail: %s", str(e)[:120])\n        return {"ok": False, "recipes": []}\n',
     '        logging.getLogger(__name__).warning("plan fail: %s", str(e)[:120])\n'
     '        await _v141.segna_errore(db, "piano", SITOR_FAST or SITOR_BRAIN, e)  # V141\n'
     '        _fb141 = {"it": "Sitor adesso non risponde. Il piano qui sopra funziona lo stesso, senza IA.",\n'
     '                  "de": "Sitor antwortet gerade nicht. Der Plan oben funktioniert trotzdem, ohne KI.",\n'
     '                  "en": "Sitor isn\'t answering right now. The plan above still works, without AI."}\n'
     '        return {"ok": False, "recipes": [], "reply": _fb141.get(lang2, _fb141["it"])}\n'),
]

FINE = '''

# ---------------------------------------------------------------------------
# V141 — «Sitor risponde?»: stato e prova dell'IA, solo admin (pagina Costi)
# ---------------------------------------------------------------------------
@api_router.get("/admin/sitor-diag")
async def v141_sitor_diag(admin: dict = Depends(require_admin)):
    return await _v141.stato(db)


@api_router.post("/admin/sitor-diag/prova")
async def v141_sitor_diag_prova(admin: dict = Depends(require_admin)):
    slevel = await _savings_level()
    _u, _g, _t, base = _chat_limits(slevel)
    elenco = _v141.modelli(base, SITOR_PUBLIC_MODEL, SITOR_FAST)
    modelli = await _v141.prova(LlmChat, UserMessage, TextDelta, EMERGENT_LLM_KEY, elenco)
    for m in modelli:
        if m.get("ok"):
            await _v141.segna_ok(db, "prova", m["modello"])
            break
    else:
        if modelli:
            await _v141.segna_errore(db, "prova", modelli[0]["modello"], modelli[0].get("errore") or "")
    return {"modelli": modelli, "livello_risparmio": slevel, "stato": await _v141.stato(db)}
'''

AC_IMP_OLD = 'import { toast } from "sonner";\n'
AC_IMP_NEW = 'import { toast } from "sonner";\nimport SitorDiag from "@/components/SitorDiag"; // V141\n'
AC_OLD = '      {alerts.length > 0 && (\n'
AC_NEW = '      <SitorDiag tri={tri} />\n\n      {alerts.length > 0 && (\n'
CACHE_OLD, CACHE_NEW = 'const CACHE_NAME = "mikilab-v118"; // V140', 'const CACHE_NAME = "mikilab-v119"; // V141'
API_OLD, API_NEW = 'const API_CACHE = "mikilab-api-v65"; // V140', 'const API_CACHE = "mikilab-api-v66"; // V141'
RIGA = ("- **v141** Sitor non tace più in silenzio: se un modello dell'IA non risponde ne prova altri di riserva; "
        "l'ultimo errore vero resta registrato e nella pagina Costi c'è «Sitor risponde?» con «Prova Sitor adesso» "
        "e la causa spiegata in parole semplici (saldo dell'IA finito, modello cambiato, rete); un messaggio non "
        "riuscito non conta più nel limite del giorno; «Dillo a Sitor» non dice più «riprova domani» quando l'IA non risponde.\n")

# --- controlli: niente si tocca se qualcosa non torna ---
sp = SP.read_text(encoding="utf-8")
if "_v141" in sp: stop("la v141 è già applicata")
if "v140_farine" not in SERVER.read_text(encoding="utf-8"): stop("il progetto non ha la v140")
for vecchio, _ in SOST:
    n = sp.count(vecchio)
    if n != 1: stop(f"in backend/sitor_public.py trovo {n} volte: {vecchio.strip()[:70]}")
ac = AC.read_text(encoding="utf-8")
if ac.count(AC_IMP_OLD) != 1 or ac.count(AC_OLD) != 1: stop("frontend/src/components/AdminCosts.jsx non è quello atteso")
sw = SW.read_text(encoding="utf-8")
if CACHE_OLD not in sw or API_OLD not in sw: stop("frontend/public/sw.js non è quello della v140")

# --- backup ---
bk = ROOT / "_backup_v141"
for f in (SP, AC, SW, STORIA):
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)

# --- applica ---
for vecchio, nuovo in SOST:
    sp = sp.replace(vecchio, nuovo, 1)
sp = sp.rstrip("\n") + FINE
SP.write_text(sp, encoding="utf-8")
shutil.copy2(P / "file" / "backend" / "v141_sitor_diag.py", B / "v141_sitor_diag.py")
shutil.copy2(P / "file" / "frontend" / "src" / "components" / "SitorDiag.jsx", ROOT / "frontend" / "src" / "components" / "SitorDiag.jsx")
AC.write_text(ac.replace(AC_IMP_OLD, AC_IMP_NEW, 1).replace(AC_OLD, AC_NEW, 1), encoding="utf-8")
SW.write_text(sw.replace(CACHE_OLD, CACHE_NEW).replace(API_OLD, API_NEW), encoding="utf-8")
STORIA.write_text(STORIA.read_text(encoding="utf-8").rstrip("\n") + "\n" + RIGA, encoding="utf-8")
for old in ("_backup_v139", "_backup_v140", "patch140"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old)

try:
    py_compile.compile(str(SP), doraise=True); py_compile.compile(str(B / "v141_sitor_diag.py"), doraise=True)
except Exception as e:
    for f in (SP, AC, SW, STORIA):
        shutil.copy2(bk / f.relative_to(ROOT), f)
    (B / "v141_sitor_diag.py").unlink(missing_ok=True)
    (ROOT / "frontend" / "src" / "components" / "SitorDiag.jsx").unlink(missing_ok=True)
    stop(f"errore di compilazione, ho rimesso i file com'erano: {e}")
print("V141 OK: Sitor con modelli di riserva e diagnosi, pannello «Sitor risponde?» in Costi, cache v119/api v66, storia aggiornata, backup in _backup_v141")
