"""MikiLab v147 — TUTTE LE RICETTE SONO DI MICHELE.
Michele le ha provate tutte, anche quelle che sul sito risultavano «Bozza di Sitor» perché non le aveva segnate.
Una volta sola, all'avvio del server: ogni scheda di recipe_extras passa a «Provata da Michele» (status tested,
verified true). Un segno in app_meta impedisce di rifarlo: se poi Michele cambia a mano lo stato di una ricetta,
la sua scelta resta. Le bozze NUOVE create in futuro dall'admin con «Bozza da Sitor» restano bozze, come è giusto.
"""
import server as _core
globals().update({k: v for k, v in vars(_core).items() if not k.startswith("__")})
import logging as _logging

_FLAG = "v147_ricette_michele"


@app.on_event("startup")
async def _v147_tutte_provate():
    try:
        if await db.app_meta.find_one({"_key": _FLAG}):
            return
        r = await db.recipe_extras.update_many({"status": {"$ne": "tested"}},
                                               {"$set": {"status": "tested", "verified": True, "updated_at": now_iso()}})
        await db.app_meta.update_one({"_key": _FLAG}, {"$set": {"_key": _FLAG, "modificate": int(r.modified_count), "at": now_iso()}}, upsert=True)
        _logging.getLogger(__name__).info(f"V147: {r.modified_count} ricette segnate come provate da Michele")
    except Exception as e:  # mai bloccare l'avvio
        _logging.getLogger(__name__).error(f"V147 ricette: {e}")
