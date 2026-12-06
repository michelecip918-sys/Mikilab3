#!/usr/bin/env python3
# MikiLab — TUTTO IN UNO: applica in fila v142, v143, v144, v145, v146, v147 e v148, saltando quelle già applicate.
# Uso (dalla cartella principale del progetto):  python patch148/applica_tutto.py
import subprocess, sys
from pathlib import Path

P = Path(__file__).resolve().parent
ROOT = P.parent
APP = ROOT / "frontend" / "src" / "App.js"
CSS = ROOT / "frontend" / "src" / "index.css"

def gia(versione):
    app = APP.read_text(encoding="utf-8") if APP.exists() else ""
    if versione == "v142": return "// V142" in app
    if versione == "v143": return "// V143" in app
    if versione == "v144": return "V144 — «BRACE LUCANA»" in (CSS.read_text(encoding="utf-8") if CSS.exists() else "")
    if versione == "v145": return "// V145" in app
    if versione == "v148": return "V148" in ((ROOT / "frontend" / "public" / "sw.js").read_text(encoding="utf-8") if (ROOT / "frontend" / "public" / "sw.js").exists() else "")
    if versione == "v147": return any(m in ((ROOT / "frontend" / "public" / "sw.js").read_text(encoding="utf-8") if (ROOT / "frontend" / "public" / "sw.js").exists() else "") for m in ("V147", "V148"))
    if versione == "v146": return any(m in ((ROOT / "frontend" / "public" / "sw.js").read_text(encoding="utf-8") if (ROOT / "frontend" / "public" / "sw.js").exists() else "") for m in ("V146", "V147", "V148"))
    return False

PASSI = [("v142", ROOT / "patch142" / "applica_v142.py"), ("v143", ROOT / "patch143" / "applica_v143.py"), ("v144", ROOT / "patch144" / "applica_v144.py"), ("v145", ROOT / "patch145" / "applica_v145.py"), ("v146", ROOT / "patch146" / "applica_v146.py"), ("v147", ROOT / "patch147" / "applica_v147.py"), ("v148", P / "applica_v148.py")]
for v, script in PASSI:
    if gia(v):
        print(f"{v.upper()} già applicata: salto"); continue
    if not script.exists():
        print(f"TUTTO FERMO: manca {script.relative_to(ROOT)}"); sys.exit(1)
    r = subprocess.run([sys.executable, str(script)], cwd=str(ROOT))
    if r.returncode != 0:
        print(f"TUTTO FERMO alla {v}: leggi la riga sopra"); sys.exit(1)
print("TUTTO OK: MikiLab è alla v148")
