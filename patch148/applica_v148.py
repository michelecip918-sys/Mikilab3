#!/usr/bin/env python3
# MikiLab v148 — Panettoni con il lievito madre di Michele: 150 g di lievito madre (prima 110) su 500 g di farina
# e il suo metodo dei rinfreschi, nei 15 «Panettone Artigianale MikiLab». Corregge il seed e (all'avvio) il database.
import importlib.util, json, shutil, sys, py_compile
from pathlib import Path
P = Path(__file__).resolve().parent; ROOT = P.parent; BE = ROOT / "backend"; FE = ROOT / "frontend"
def stop(m): print(f"V148 FERMO: {m}"); sys.exit(1)
SERVER = BE / "server.py"; SEED = BE / "mikilab_seed_data.json"; SW = FE / "public" / "sw.js"; STORIA = ROOT / "MIKILAB_STORIA.md"
MOD_SRC = P / "file/backend/v148_panettoni.py"; MOD = BE / "v148_panettoni.py"
TUTTI = [SERVER, SEED, SW, STORIA]
for f in TUTTI:
    if not f.exists(): stop(f"manca {f.relative_to(ROOT)}")
testi = {f: f.read_text(encoding="utf-8") for f in TUTTI}
if "V148" in testi[SW]: stop("la v148 è già applicata")
OLD_SW = 'const CACHE_NAME = "mikilab-v125"; // V147'
if OLD_SW not in testi[SW]: stop("prima va applicata la v147")
A = 'import v147_ricette_michele as _mod_v147  # noqa: E402,F401  V147: tutte le ricette segnate come provate da Michele (una volta)\n'
if testi[SERVER].count(A) != 1: stop("server.py non è quello della v147")
spec = importlib.util.spec_from_file_location("v148_check", MOD_SRC); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
seed = json.loads(testi[SEED]); n = 0
for r in seed:
    ch = m.correggi(r)
    if ch: r.update(ch); n += 1
if n == 0: print("V148: nel seed nessun panettone da correggere (già fatto o modificato a mano)")
bk = ROOT / "_backup_v148"
for f in TUTTI:
    d = bk / f.relative_to(ROOT); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, d)
try:
    shutil.copy2(MOD_SRC, MOD)
    SEED.write_text(json.dumps(seed, ensure_ascii=False, indent=2), encoding="utf-8")
    SERVER.write_text(testi[SERVER].replace(A, A + 'import v148_panettoni as _mod_v148  # noqa: E402,F401  V148: panettoni con 150 g di lievito madre e il metodo di Michele (una volta)\n', 1), encoding="utf-8")
    SW.write_text(testi[SW].replace(OLD_SW, 'const CACHE_NAME = "mikilab-v126"; // V148'), encoding="utf-8")
    STORIA.write_text(testi[STORIA].rstrip("\n") + f"\n- **v148** Panettoni con il lievito madre di Michele: nei {n} «Panettone Artigianale MikiLab» 150 g di lievito madre invece di 110 su 500 g di farina e il passo 1 col suo metodo (bagnetto, 3 rinfreschi 1:2 al 30%, ogni 4 ore a 28 °C); tolta la nota «in prova». Seed e database (una volta). Cache v126.\n", encoding="utf-8")
    for x in (SERVER, MOD): py_compile.compile(str(x), doraise=True)
except Exception as e:
    for f in TUTTI: shutil.copy2(bk / f.relative_to(ROOT), f)
    if MOD.exists(): MOD.unlink()
    stop(f"errore, ho rimesso tutto com'era: {e}")
for old in ("_backup_v147", "patch147"):
    if (ROOT / old).exists(): shutil.rmtree(ROOT / old, ignore_errors=True)
print(f"V148 OK: {n} panettoni con 150 g di lievito madre e il metodo di Michele (seed; database al riavvio), cache v126")
