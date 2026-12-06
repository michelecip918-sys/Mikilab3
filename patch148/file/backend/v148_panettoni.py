"""MikiLab v148 — I PANETTONI CON IL LIEVITO MADRE DI MICHELE.
Decisione di Michele (7 dicembre 2026): nei 15 «Panettone Artigianale MikiLab» (base 60/40) più lievito madre,
150 g invece di 110 g su 500 g di farina, e il lievito gestito col SUO metodo (bagnetto, 3 rinfreschi 1:2 al 30%
d'acqua, ogni 4 ore a 28 °C) invece del vecchio 1:1:0,5. Tutto il resto della ricetta resta com'è.
La stessa funzione corregge il file del seed (quando si applica la patch) e il database (una volta, all'avvio).
Non tocca le ricette modificate a mano da Michele (user_edited).
"""
import re as _re

LM_OLD, LM_NEW = 110, 150
_NOTE = {
    "notes": ("Base MikiLab 60/40 in prova: dosi e tempi da confermare dopo la prima cottura.", "Base MikiLab 60/40 con il lievito madre di Michele."),
    "notes_de": ("MikiLab-Basis 60/40 in Erprobung: Mengen und Zeiten nach dem ersten Backen zu bestätigen.", "MikiLab-Basis 60/40 mit Micheles Sauerteig."),
    "notes_en": ("MikiLab 60/40 base under testing: quantities and times to be confirmed after the first bake.", "MikiLab 60/40 base with Michele's sourdough."),
}
_STEP1 = {
    "procedure": "1) LIEVITO MADRE (metodo di Michele): bagnetto di 15 minuti in acqua a 28 °C, poi strizzalo. Fai 3 rinfreschi 1:2 (1 parte di lievito, 2 di farina, acqua pari al 30% della farina), ogni 4 ore a 28 °C. Usalo al picco, quando ha triplicato, il giorno stesso del 1° impasto. Gli orari esatti sono nel riquadro «Il lievito madre di Michele» di questa ricetta.",
    "procedure_de": "1) SAUERTEIG (Micheles Methode): 15 Minuten Bad in 28 °C warmem Wasser, dann ausdrücken. 3 Auffrischungen 1:2 (1 Teil Sauerteig, 2 Teile Mehl, Wasser 30 % vom Mehl), alle 4 Stunden bei 28 °C. Auf dem Höhepunkt verwenden, wenn er sich verdreifacht hat, am selben Tag wie den 1. Teig. Die genauen Uhrzeiten stehen im Kasten «Micheles Sauerteig» dieses Rezepts.",
    "procedure_en": "1) SOURDOUGH (Michele's method): 15-minute bath in water at 28 °C, then squeeze it out. Do 3 refreshes 1:2 (1 part starter, 2 parts flour, water 30% of the flour), every 4 hours at 28 °C. Use it at its peak, when it has tripled, on the same day as the 1st dough. The exact times are in the «Michele's starter» box of this recipe.",
}
_LM_TXT = {"procedure": ("110 g di lievito madre", "150 g di lievito madre"),
           "procedure_de": ("110 g Sauerteig", "150 g Sauerteig"),
           "procedure_en": ("110 g sourdough", "150 g sourdough")}


def da_correggere(r: dict) -> bool:
    n = str(r.get("name") or "")
    return (n.startswith("Panettone Artigianale MikiLab") and "Canapa" not in n and not r.get("user_edited")
            and int(float(r.get("sourdough_grams") or 0)) == LM_OLD)


def correggi(r: dict) -> dict:
    """Restituisce i campi da cambiare (vuoto se la ricetta non è da toccare)."""
    if not da_correggere(r):
        return {}
    out = {"sourdough_grams": LM_NEW}
    for k, (a, b) in _LM_TXT.items():
        t = r.get(k)
        if not t:
            continue
        t = t.replace(a, b, 1)
        t = _re.sub(r"^1\)[^\n]*", lambda _m: _STEP1[k], t, count=1)
        out[k] = t
    for k, (a, b) in _NOTE.items():
        if r.get(k) and a in r[k]:
            out[k] = r[k].replace(a, b)
    return out


try:  # parte che gira dentro il server (non quando lo script della patch importa questo file)
    import server as _core
    globals().update({k: v for k, v in vars(_core).items() if not k.startswith("__")})
    import logging as _logging

    @app.on_event("startup")  # noqa: F821
    async def _v148_panettoni():
        try:
            if await db.app_meta.find_one({"_key": "v148_panettoni"}):  # noqa: F821
                return
            n = 0
            async for r in db.recipes.find({"collection_name": "mikilab", "name": {"$regex": "^Panettone Artigianale MikiLab"}}, {"_id": 0}):  # noqa: F821
                ch = correggi(r)
                if ch:
                    ch["updated_at"] = now_iso()  # noqa: F821
                    await db.recipes.update_one({"collection_name": "mikilab", "name": r["name"]}, {"$set": ch})  # noqa: F821
                    n += 1
            await db.app_meta.update_one({"_key": "v148_panettoni"}, {"$set": {"_key": "v148_panettoni", "corrette": n, "at": now_iso()}}, upsert=True)  # noqa: F821
            _logging.getLogger(__name__).info(f"V148: {n} panettoni corretti")
        except Exception as e:
            _logging.getLogger(__name__).error(f"V148 panettoni: {e}")
except Exception:  # importato fuori dal server (dallo script della patch): solo le funzioni
    pass
