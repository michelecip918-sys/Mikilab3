# ruff: noqa: F821  (i nomi sono iniettati a runtime dal core via lo shim globals().update)
"""MikiLab — Il Manuale di Sitor · Extra ricetta (collezione NUOVA `recipe_extras`).
Non tocca mai la collezione `recipes` (riscritta dal seed). Qui vivono: difficoltà,
attrezzi, foto reale, verifica, nascondi-pubblico, "il trucco di Michele".
Include il calcolo automatico di difficoltà, allergeni, avvisi di sicurezza e i
modelli di attrezzatura per categoria.
"""
import server as _core
globals().update({k: v for k, v in vars(_core).items() if not k.startswith("__")})

from pydantic import BaseModel as _BM
from typing import Optional as _Opt, List as _List


def _rblob(r: dict) -> str:
    parts = [r.get("name") or "", r.get("real_name") or "", r.get("preferment_type") or "",
             r.get("method_type") or "", r.get("dough_category") or "", r.get("menu_category") or "",
             r.get("procedure") or "", r.get("notes") or "", r.get("flour_type") or ""]
    return " ".join(str(p) for p in parts).lower()


def calc_hydration(r: dict):
    """Idratazione CALCOLATA (acqua ÷ farina × 100). None se non calcolabile o incoerente."""
    try:
        f = float(r.get("flour_grams") or 0)
        w = float(r.get("water_grams") or 0)
        if f <= 0 or w <= 0:
            return None
        h = w / f * 100.0
        if h < 20 or h > 130:
            return None
        return round(h)
    except Exception:
        return None


def _bake_temp(r: dict):
    for k in ("bake_temp", "bake_temp_c", "oven_temp", "temperatura_cottura"):
        try:
            v = r.get(k)
            if v is not None and float(v) > 0:
                return float(v)
        except Exception:
            continue
    return None


def auto_difficulty(r: dict) -> str:
    blob = _rblob(r)
    hyd = r.get("hydration_percent")
    laminated = any(k in blob for k in ["sfogli", "laminaz", "laminat", "croissant", "cornetto sfogli", "pasta sfoglia", "blätterteig", "plunder"])
    lye = any(k in blob for k in ["liscivia", "lauge", "laugen", "soda caustica", "natronlauge", "brezel", "bretzel", "laugengeb"])
    big_leaven = any(k in blob for k in ["panettone", "veneziana", "pandoro", "colomba", "stollen"])
    has_lm = any(k in blob for k in ["lievito madre", "pasta madre", "licoli", "li.co.li", "lievito naturale", "sauerteig", "sourdough", "levain"])
    poolish_biga = any(k in blob for k in ["poolish", "biga", "vorteig"]) or (r.get("preferment_type") or "").lower() in ("poolish", "biga")
    rich = any(k in blob for k in ["brioche", "burro", "butter", "uova", "tuorl", "zucchero", "panettone", "veneziana"])
    try:
        hyd_high = hyd is not None and float(hyd) >= 85
    except Exception:
        hyd_high = False
    calc_h = calc_hydration(r)
    bt = _bake_temp(r)
    is_focaccia = "focaccia" in blob
    # SFIDA
    if laminated or lye:
        return "sfida"
    if big_leaven and has_lm:
        return "sfida"
    if has_lm and hyd_high:
        return "sfida"
    if bt is not None and bt > 280:
        return "sfida"
    # FOCACCE in teglia: ignora l'idratazione. FACILE se non cita lievito madre, altrimenti MEDIA.
    if is_focaccia:
        return "media" if has_lm else "facile"
    # MEDIA
    if poolish_biga or (big_leaven and not has_lm) or rich or has_lm:
        return "media"
    if calc_h is not None and calc_h >= 80:
        return "media"
    # FACILE
    return "facile"


_ALLERGEN_KW = {
    "glutine": ["farina", "flour", "mehl", "grano", "weizen", "wheat", "semola", "farro", "spelt", "dinkel", "segale", "roggen", "rye", "malto", "malz", "orzo", "gerste", "barley", "kamut", "manitoba", "00", "tipo 0", "miglioratore", "improver", "verbesserer", "backmittel"],
    "uova": ["uovo", "uova", "egg", " ei", "eier", "tuorl", "albume", "eigelb", "eiweiss"],
    "latte": ["latte", "milch", "milk", "burro", "butter", "panna", "sahne", "cream", "formagg", "käse", "kase", "cheese", "yogurt", "joghurt", "mascarpone", "ricotta", "quark", "siero"],
    "frutta_a_guscio": ["mandorl", "almond", "mandel", "nocciol", "hazelnut", "hasel", "noci", "walnut", "nuss", "pistacch", "pistachio", "anacard", "cashew", "pecan", "pinoli"],
    "sesamo": ["sesamo", "sesam", "sesame"],
    "soia": ["soia", "soja", "soy"],
    "lupino": ["lupino", "lupin", "miglioratore", "improver", "verbesserer", "backmittel"],
    "arachidi": ["arachid", "peanut", "erdnuss"],
}
_ALLERGEN_LABEL = {
    "glutine": {"it": "Glutine", "de": "Gluten", "en": "Gluten"},
    "uova": {"it": "Uova", "de": "Eier", "en": "Eggs"},
    "latte": {"it": "Latte", "de": "Milch", "en": "Milk"},
    "frutta_a_guscio": {"it": "Frutta a guscio", "de": "Schalenfrüchte", "en": "Tree nuts"},
    "sesamo": {"it": "Sesamo", "de": "Sesam", "en": "Sesame"},
    "soia": {"it": "Soia", "de": "Soja", "en": "Soy"},
    "lupino": {"it": "Lupino", "de": "Lupine", "en": "Lupin"},
    "arachidi": {"it": "Arachidi", "de": "Erdnüsse", "en": "Peanuts"},
}


def derive_allergens(r: dict) -> _List[str]:
    ing = " ".join([(i.get("name") or "") for i in (r.get("extra_ingredients") or []) if isinstance(i, dict)]).lower()
    blob = (ing + " " + (r.get("procedure") or "") + " " + (r.get("flour_type") or "") + " " + (r.get("name") or "")).lower()
    found = []
    for key, kws in _ALLERGEN_KW.items():
        if any(k in blob for k in kws):
            found.append(key)
    return found


def derive_safety(r: dict) -> _List[str]:
    blob = _rblob(r)
    out = []
    if any(k in blob for k in ["liscivia", "lauge", "laugen", "soda caustica", "natronlauge", "brezel", "bretzel"]):
        out.append("lye")
    if any(k in blob for k in ["forno", "oven", "backofen", "vapore", "steam", "dampf", "cottura"]):
        out.append("oven")
    bt = _bake_temp(r)
    if bt is not None and bt > 280:
        out.append("hot_high_temp")
    if any(k in blob for k in ["fritt", "friggere", "olio caldo", "panzerotti", "frittelle", "frittieren", "frying", "deep fry"]):
        out.append("frying")
    return out


# Modelli di attrezzatura per categoria (segnati "bozza"). name IT/DE/EN + buy.
_EQ = lambda it, de, en, buy_it, buy_de, buy_en, opt=False: {  # noqa: E731
    "it": it, "de": de, "en": en, "buy": {"it": buy_it, "de": buy_de, "en": buy_en}, "optional": opt}

EQUIPMENT_TEMPLATES = {
    "panettone": [
        _EQ("Stampi di carta (500 g o 1 kg)", "Papierformen (500 g oder 1 kg)", "Paper moulds (500 g or 1 kg)",
            "articoli per pasticceria / online", "Backbedarf / online", "baking supplies / online"),
        _EQ("Ferri/spiedi lunghi per capovolgere", "Lange Spieße zum Umdrehen", "Long skewers to flip",
            "casalinghi", "Haushaltswaren", "houseware store"),
        _EQ("Due supporti alti per appendere a testa in giù", "Zwei hohe Halter zum Kopfüber-Aufhängen", "Two tall supports to hang upside down",
            "es. due sedie con un bastone", "z. B. zwei Stühle mit einer Stange", "e.g. two chairs with a bar"),
        _EQ("Termometro a sonda (cuore)", "Kernthermometer (Sonde)", "Probe thermometer (core)",
            "casalinghi / online", "Haushalt / online", "houseware / online"),
        _EQ("Termometro da forno", "Ofenthermometer", "Oven thermometer",
            "casalinghi / online", "Haushalt / online", "houseware / online"),
        _EQ("Bilancia (1 g)", "Waage (1 g)", "Scale (1 g)", "casalinghi", "Haushalt", "houseware"),
        _EQ("Planetaria robusta", "Robuste Küchenmaschine", "Sturdy stand mixer",
            "elettrodomestici", "Elektrofachhandel", "appliance store"),
    ],
    "lievito_madre": [
        _EQ("Barattolo di vetro trasparente con elastico", "Durchsichtiges Glas mit Gummiband", "Clear glass jar with rubber band",
            "casalinghi", "Haushaltswaren", "houseware store"),
        _EQ("Termometro ambiente", "Raumthermometer", "Room thermometer",
            "casalinghi / online", "Haushalt / online", "houseware / online"),
    ],
    "generico": [
        _EQ("Bilancia (1 g)", "Waage (1 g)", "Scale (1 g)", "casalinghi", "Haushalt", "houseware"),
        _EQ("Ciotola capiente", "Große Schüssel", "Large bowl", "casalinghi", "Haushalt", "houseware"),
        _EQ("Termometro da forno", "Ofenthermometer", "Oven thermometer",
            "casalinghi / online", "Haushalt / online", "houseware / online", True),
    ],
}


def equipment_template(r: dict) -> _List[dict]:
    blob = _rblob(r)
    items = list(EQUIPMENT_TEMPLATES["generico"])
    if any(k in blob for k in ["panettone", "veneziana", "colomba", "pandoro", "stollen"]):
        items = list(EQUIPMENT_TEMPLATES["panettone"])
    if any(k in blob for k in ["lievito madre", "pasta madre", "licoli", "li.co.li", "sauerteig", "sourdough"]):
        items = items + list(EQUIPMENT_TEMPLATES["lievito_madre"])
    return items


def _leaven_kind(r: dict) -> str:
    blob = _rblob(r)
    if any(k in blob for k in ["licoli", "li.co.li"]) or (r.get("preferment_type") or "").lower() == "licoli":
        return "licoli"
    if any(k in blob for k in ["lievito madre", "pasta madre", "sauerteig", "sourdough", "lievito naturale"]):
        return "lm"
    return ""


import re as _re_mod
_re_v130 = _re_mod.compile(r"^https://(www\.|vm\.|vt\.|m\.)?tiktok\.com/[A-Za-z0-9@._/?=&%-]+$")  # V132: anche vt.tiktok.com
_re_vid = _re_mod.compile(r"/video/\d{8,25}")  # V132: il link lungo contiene il numero del video


async def _tiktok_lungo(u: str) -> str:
    """V132: i link corti di TikTok (vm./vt./tiktok.com/t/…) non contengono il numero del video, che serve per mostrarlo
    dentro MikiLab. Segue i rimandi (senza scaricare la pagina) e restituisce il link lungo /@nome/video/NUMERO.
    Se non ci riesce, tiene il link corto: nella ricetta resta il collegamento «Apri su TikTok»."""
    try:
        import httpx as _hx
        cur = u
        ua = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36"
        async with _hx.AsyncClient(timeout=6.0, follow_redirects=False, headers={"User-Agent": ua}) as cl:
            for _ in range(4):
                if _re_vid.search(cur):
                    break
                resp = await cl.head(cur)
                if resp.status_code in (403, 404, 405):
                    resp = await cl.get(cur)
                loc = resp.headers.get("location")
                if not loc:
                    break
                cur = str(_hx.URL(cur).join(loc))
        m = _re_mod.search(r"https://(?:www\.|m\.)?tiktok\.com/@[A-Za-z0-9._]+/video/\d{8,25}", cur)
        return m.group(0).replace("https://m.tiktok.com/", "https://www.tiktok.com/") if m else u
    except Exception:
        return u


class ExtrasUpdate(_BM):
    difficulty: _Opt[str] = None            # facile | media | sfida
    equipment: _Opt[_List[dict]] = None
    real_photo: _Opt[bool] = None
    photo_url: _Opt[str] = None             # V129: la foto vera di Michele ("" = torna l'immagine illustrativa)
    video_url: _Opt[str] = None             # V130: il video TikTok di Michele per questa ricetta ("" = nessuno)
    community_videos: _Opt[_List[dict]] = None  # V132: i video di chi ha rifatto la ricetta, scelti da Michele (max 6)
    verified: _Opt[bool] = None
    hidden_public: _Opt[bool] = None
    michele_tip: _Opt[dict] = None          # {it, de, en}
    status: _Opt[str] = None                # sitor_draft | reviewed | tested
    test_date: _Opt[str] = None             # Diario prove: data ISO della prova
    test_outcome: _Opt[str] = None          # Diario prove: "" | ok | da_rifare
    test_notes: _Opt[str] = None            # Diario prove: note private di Michele


def _recipe_status(stored: dict) -> str:
    """J1: stato ricetta. 'tested' (provata da Michele) > 'reviewed' (verified) > 'sitor_draft'."""
    st = (stored or {}).get("status")
    if st == "tested":
        return "tested"
    if (stored or {}).get("verified"):
        return "reviewed"
    return "tested"  # V147: una ricetta senza scheda è di Michele (le ha provate tutte); le bozze nuove hanno lo stato scritto


def _vera(r: dict, s: dict) -> bool:
    """V132: «Foto di Michele» solo se la foto c'è davvero: caricata con «Metti la tua foto» (photo_url) oppure,
    per le foto messe prima della v129, un'immagine che non è una di quelle illustrative del sito (/recipes/…).
    Prima bastava la spunta «Foto reale» e la scritta poteva finire su un'immagine fatta con l'IA."""
    s = s or {}
    if not s.get("real_photo"):
        return False
    if s.get("photo_url"):
        return True
    img = str((r or {}).get("image_url") or "")
    return bool(img) and not img.startswith("/recipes/")


def _extras_public(r: dict, stored: dict) -> dict:
    stored = stored or {}
    diff = stored.get("difficulty") or auto_difficulty(r)
    equip = stored.get("equipment") or equipment_template(r)
    return {
        "recipe_id": r.get("id"),
        "difficulty": diff,
        "difficulty_auto": auto_difficulty(r),
        "difficulty_overridden": bool(stored.get("difficulty")),
        "equipment": equip,
        "equipment_draft": not bool(stored.get("equipment")),
        "allergens": derive_allergens(r),
        "safety": derive_safety(r),
        "leaven_kind": _leaven_kind(r),
        "calc_hydration": calc_hydration(r),
        "bake_temp": _bake_temp(r),
        "real_photo": _vera(r, stored),  # V132
        "photo_url": stored.get("photo_url") or "",  # V129
        "video_url": stored.get("video_url") or "",  # V130
        "video_added_at": stored.get("video_added_at") or "",  # V132
        "community_videos": stored.get("community_videos") or [],  # V132
        "verified": bool(stored.get("verified")),
        "status": _recipe_status(stored),
        "hidden_public": bool(stored.get("hidden_public")),
        "michele_tip": stored.get("michele_tip") or {},
        "kind": stored.get("kind") or "recipe",
        "mix_unit_g": stored.get("mix_unit_g") or 100,
        "mix_composition": stored.get("mix_composition") or [],
    }


def _diario_private(stored: dict) -> dict:
    """Diario prove: campi PRIVATI (solo admin) da unire alla risposta pubblica."""
    stored = stored or {}
    return {
        "test_date": stored.get("test_date") or "",
        "test_outcome": stored.get("test_outcome") or "",
        "test_notes": stored.get("test_notes") or "",
    }


@api_router.get("/recipe-extras/{recipe_id}")
async def recipe_extras_get(recipe_id: str, user: _Opt[dict] = Depends(optional_user)):
    r = await db.recipes.find_one({"id": recipe_id}, {"_id": 0})
    if not r:
        raise HTTPException(status_code=404, detail="recipe_not_found")
    stored = await db.recipe_extras.find_one({"recipe_id": recipe_id}, {"_id": 0})
    data = _extras_public(r, stored)
    if user and user.get("role") == "admin":
        data.update(_diario_private(stored))
    return data


@api_router.get("/recipe-extras")
async def recipe_extras_list(user: _Opt[dict] = Depends(optional_user)):
    """Mappa leggera per la galleria: difficoltà + hidden_public per ogni ricetta."""
    stored = {d["recipe_id"]: d async for d in db.recipe_extras.find({}, {"_id": 0})}
    out = {}
    async for r in db.recipes.find({"collection_name": "mikilab", "hidden": {"$ne": True}}, {"_id": 0, "id": 1, "name": 1, "preferment_type": 1, "method_type": 1, "dough_category": 1, "menu_category": 1, "procedure": 1, "notes": 1, "flour_type": 1, "hydration_percent": 1, "image_url": 1}):
        rid = r.get("id")
        s = stored.get(rid) or {}
        out[rid] = {
            "difficulty": s.get("difficulty") or auto_difficulty(r),
            "hidden_public": bool(s.get("hidden_public")),
            "real_photo": _vera(r, s),  # V132
            "video": bool(s.get("video_url")),  # V132: per la pagina /tiktok
            "video_at": s.get("video_added_at") or "",
            "status": _recipe_status(s),
            "verified": bool(s.get("verified")),
        }
    return out


@api_router.put("/recipe-extras/{recipe_id}")
async def recipe_extras_put(recipe_id: str, body: ExtrasUpdate, admin: dict = Depends(require_admin)):
    r = await db.recipes.find_one({"id": recipe_id}, {"_id": 0, "id": 1})
    if not r:
        raise HTTPException(status_code=404, detail="recipe_not_found")
    upd = {k: v for k, v in body.dict().items() if v is not None}
    if body.difficulty is not None and body.difficulty not in ("facile", "media", "sfida"):
        raise HTTPException(status_code=400, detail="difficulty_invalid")
    if body.status is not None and body.status not in ("sitor_draft", "reviewed", "tested"):
        raise HTTPException(status_code=400, detail="status_invalid")
    if body.test_outcome is not None and body.test_outcome not in ("", "ok", "da_rifare"):
        raise HTTPException(status_code=400, detail="test_outcome_invalid")
    if body.photo_url is not None:  # V129: solo foto caricate nell'archivio del sito (o vuoto per toglierla)
        pu = body.photo_url.strip()
        if pu and (len(pu) > 600 or "/api/files/" not in pu or not (pu.startswith("http") or pu.startswith("/api/files/"))):
            raise HTTPException(status_code=400, detail="photo_url_invalid")
        upd["photo_url"] = pu
    if body.video_url is not None:  # V130: solo link di TikTok (o vuoto per toglierlo)
        vu = body.video_url.strip()
        if vu and (len(vu) > 300 or not _re_v130.match(vu)):
            raise HTTPException(status_code=400, detail="video_url_invalid")
        if vu and not _re_vid.search(vu):
            vu = await _tiktok_lungo(vu)  # V132: dal link corto al link col numero del video
        upd["video_url"] = vu
        _prev = await db.recipe_extras.find_one({"recipe_id": recipe_id}, {"_id": 0, "video_url": 1})
        if vu and (not _prev or _prev.get("video_url") != vu):
            upd["video_added_at"] = now_iso()  # V132: la data del video (per Google e per la pagina /tiktok)
    if body.community_videos is not None:  # V132: i video di chi ha rifatto la ricetta (solo link pubblici di TikTok, max 6)
        _out = []
        for _it in body.community_videos[:6]:
            _u = str((_it or {}).get("url") or "").strip()
            if not _u or len(_u) > 300 or not _re_v130.match(_u):
                raise HTTPException(status_code=400, detail="community_video_invalid")
            if not _re_vid.search(_u):
                _u = await _tiktok_lungo(_u)
            _m = _re_mod.search(r"tiktok\.com/@([A-Za-z0-9._]{2,40})", _u)
            _h = _m.group(1) if _m else _re_mod.sub(r"[^A-Za-z0-9._]", "", str((_it or {}).get("handle") or ""))[:40]
            if any(x["url"] == _u for x in _out):
                continue
            _out.append({"url": _u, "handle": _h, "added_at": str((_it or {}).get("added_at") or now_iso())[:40]})
        upd["community_videos"] = _out
    upd["recipe_id"] = recipe_id
    upd["updated_at"] = now_iso()
    await db.recipe_extras.update_one({"recipe_id": recipe_id}, {"$set": upd}, upsert=True)
    stored = await db.recipe_extras.find_one({"recipe_id": recipe_id}, {"_id": 0})
    full = await db.recipes.find_one({"id": recipe_id}, {"_id": 0})
    data = _extras_public(full, stored)
    data.update(_diario_private(stored))
    return data


@api_router.get("/admin/test-diary")
async def admin_test_diary(admin: dict = Depends(require_admin)):
    """Riepilogo Diario prove (solo admin): tutte le ricette non ancora 'Provata',
    con data/esito dell'ultima prova, + la 'prossima da provare' consigliata da Sitor."""
    stored = {d["recipe_id"]: d async for d in db.recipe_extras.find({}, {"_id": 0})}
    items = []
    tested = 0
    async for r in db.recipes.find(
        {"collection_name": "mikilab", "hidden": {"$ne": True}},
        {"_id": 0, "id": 1, "name": 1, "menu_category": 1},
    ):
        rid = r.get("id")
        s = stored.get(rid) or {}
        st = _recipe_status(s)
        if st == "tested":
            tested += 1
            continue
        items.append({
            "id": rid,
            "name": r.get("name"),
            "menu_category": r.get("menu_category") or "",
            "status": st,
            "test_date": s.get("test_date") or "",
            "test_outcome": s.get("test_outcome") or "",
            "test_notes": s.get("test_notes") or "",
        })

    def _rank(it):
        if not it["test_date"]:
            return 0                      # mai provate → priorità massima
        if it["test_outcome"] == "da_rifare":
            return 1                      # da rifare → poi
        return 2

    items.sort(key=lambda it: (_rank(it), (it["name"] or "").lower()))
    nxt = items[0] if items else None
    tip = None
    if nxt:
        nm = nxt["name"]
        tip = {
            "it": f"Ti consiglio di provare oggi «{nm}»: è tra le bozze che non hai ancora provato. Un passo alla volta e le finiamo tutte!",
            "de": f"Ich empfehle dir, heute «{nm}» zu testen: einer der Entwürfe, die du noch nicht erprobt hast. Schritt für Schritt schaffen wir sie alle!",
            "en": f"I suggest testing «{nm}» today: one of the drafts you haven't tried yet. One step at a time and we'll finish them all!",
        }
    return {"to_test": len(items), "tested": tested, "items": items, "next": nxt, "sitor_tip": tip}


# Pagina guida "Attrezzi": elenco unico di tutti gli attrezzi dei modelli.
@api_router.get("/equipment-guide")
async def equipment_guide():
    seen = {}
    for cat in EQUIPMENT_TEMPLATES.values():
        for it in cat:
            seen[it["it"]] = it
    return {"items": list(seen.values())}
