# ruff: noqa: F821  (i nomi del core sono iniettati via globals().update)
"""MikiLab v142 — IL GIORNALE DEL FORNO.
Notizie dal mondo del pane, della farina e dei forni, scritte con parole proprie e con la fonte citata.
Due fonti, unite e ordinate per data:
1) il FEED di Sitor: un file JSON pubblico sul Drive di Michele (MikiLab_Giornale_feed.json), che Sitor
   aggiorna da solo ogni settimana. Il server lo rilegge al massimo ogni 30 minuti: nessuno deve fare nulla.
2) IL GIORNALISTA AUTOMATICO: due volte a settimana (al massimo ogni 3,5 giorni) il server legge i titoli di
   Google News (RSS pubblici) su pane, panifici, farine e grano in italiano, tedesco e inglese; Sitor (IA, con la
   chiave che il sito usa già) sceglie le 4 notizie più utili per chi fa il pane, le riassume con parole sue SOLO
   da titolo e fonte (niente fatti inventati), in 3 lingue, e scrive un breve «Diario di Sitor». Tutto va nella
   collezione NUOVA `giornale` e si pubblica da solo. Nessun intervento di Michele.
3) le notizie aggiunte a mano dall'admin (POST /api/giornale/import) e il pulsante «Cerca adesso».
Lettura pubblica (GET /api/giornale). L'admin può nascondere una notizia (DELETE /api/giornale/{id}),
anche se viene dal feed. Nessun dato dei visitatori viene salvato.
"""
import server as _core
globals().update({k: v for k, v in vars(_core).items() if not k.startswith("__")})

import os as _os
import re as _re
import uuid as _uuid
from typing import List as _List, Optional as _Opt
from pydantic import BaseModel as _BM

_TAGS = {"mercato", "farine", "tecnica", "eventi", "concorsi", "leggi", "salute", "lucania", "germania", "italia", "mondo", "mikilab"}
_URL_RE = _re.compile(r"^https://[^\s<>\"']{4,400}$")
FEED_ID = "1D-n0pcXAbxTgl6c0W7eZO_4eyOTSq5lX"
FEED_URL = f"https://drive.google.com/uc?export=download&id={FEED_ID}"
_feed_cache = {"at": 0.0, "items": []}


def _tri(v, maxlen):
    out = {}
    if isinstance(v, dict):
        for k in ("it", "de", "en"):
            s = str(v.get(k) or "").strip()
            if s:
                out[k] = s[:maxlen]
    return out


def _pulisci(it):
    """Una notizia valida (dict) oppure None. Stesse regole per feed e import."""
    if not isinstance(it, dict):
        return None
    title, testo = _tri(it.get("title"), 160), _tri(it.get("body"), 1400)
    url = str(it.get("source_url") or "").strip()
    data = str(it.get("date") or "")
    if not title.get("it") or not testo.get("it") or not _URL_RE.match(url) or not _re.match(r"^\d{4}-\d{2}-\d{2}$", data):
        return None
    return {"date": data, "title": title, "body": testo, "source_name": str(it.get("source_name") or "").strip()[:80],
            "source_url": url, "tags": [t for t in (it.get("tags") or []) if t in _TAGS][:4]}


async def _feed():
    import time as _t
    if _t.time() - _feed_cache["at"] < 1800:
        return _feed_cache["items"]
    items = _feed_cache["items"]
    try:
        import httpx as _hx
        async with _hx.AsyncClient(timeout=8, follow_redirects=True) as c:
            r = await c.get(FEED_URL)
        if r.status_code == 200:
            dati = r.json()
            lista = dati.get("items", []) if isinstance(dati, dict) else dati
            nuovi = []
            for it in (lista or [])[:80]:
                n = _pulisci(it)
                if n:
                    n["id"] = "f-" + str(_uuid.uuid5(_uuid.NAMESPACE_URL, n["source_url"]))
                    n["feed"] = True
                    nuovi.append(n)
            items = nuovi
    except Exception:
        pass  # rete o file non raggiungibile: restano le notizie dell'ultima lettura buona
    _feed_cache["at"] = _t.time()
    _feed_cache["items"] = items
    return items


# ---------------------------------------------------------------- IL GIORNALISTA AUTOMATICO
_RSS = [
    ("it", "https://news.google.com/rss/search?q=panificio+OR+panettiere+OR+panificazione+when:7d&hl=it&gl=IT&ceid=IT:it"),
    ("it", "https://news.google.com/rss/search?q=grano+duro+OR+farina+prezzi+OR+%22lievito+madre%22+when:7d&hl=it&gl=IT&ceid=IT:it"),
    ("it", "https://news.google.com/rss/search?q=pane+Matera+OR+Basilicata+forno+when:14d&hl=it&gl=IT&ceid=IT:it"),
    ("de", "https://news.google.com/rss/search?q=B%C3%A4ckerhandwerk+OR+B%C3%A4ckerei+when:7d&hl=de&gl=DE&ceid=DE:de"),
    ("en", "https://news.google.com/rss/search?q=bakery+bread+OR+%22artisan+bread%22+OR+sourdough+when:7d&hl=en-GB&gl=GB&ceid=GB:en"),
]
_GIRO = 3.5 * 86400  # due volte a settimana
_corsa = {"attiva": False}


async def _titoli():
    import xml.etree.ElementTree as _ET
    import httpx as _hx
    out, visti = [], set()
    async with _hx.AsyncClient(timeout=12, follow_redirects=True, headers={"User-Agent": "MikiLab/1.0 (+https://mikilab.de)"}) as c:
        for lingua, url in _RSS:
            try:
                r = await c.get(url)
                if r.status_code != 200:
                    continue
                root = _ET.fromstring(r.content)
                for it in root.iter("item"):
                    t = (it.findtext("title") or "").strip()
                    link = (it.findtext("link") or "").strip()
                    fonte = (it.findtext("source") or "").strip()
                    data = (it.findtext("pubDate") or "").strip()
                    if not t or not link.startswith("https://") or t in visti:
                        continue
                    visti.add(t)
                    out.append({"lingua": lingua, "titolo": t[:220], "fonte": fonte[:80], "link": link[:400], "data": data[:40]})
                    if sum(1 for x in out if x["lingua"] == lingua) >= 25:
                        break
            except Exception:
                continue
    return out[:90]


async def _scrivi_numero(motivo="auto"):
    """Una tornata del giornalista: titoli → Sitor sceglie e scrive → pubblica. Ritorna quante notizie nuove."""
    if _corsa["attiva"]:
        return 0
    _corsa["attiva"] = True
    try:
        await db.app_meta.update_one({"key": "giornale_ultimo_giro"}, {"$set": {"key": "giornale_ultimo_giro", "at": now_iso(), "motivo": motivo}}, upsert=True)
        titoli = await _titoli()
        if not titoli or not EMERGENT_LLM_KEY:
            return 0
        gia = set()
        async for n in db.giornale.find({}, {"_id": 0, "source_url": 1}).sort("created_at", -1).limit(300):
            gia.add(n.get("source_url"))
        titoli = [t for t in titoli if t["link"] not in gia]
        if not titoli:
            return 0
        oggi = now_iso()[:10]
        elenco = "\n".join(f"{i}. [{t['lingua']}] {t['titolo']} — {t['fonte']} ({t['data']})" for i, t in enumerate(titoli))
        sysmsg = (
            "Sei Sitor, la guida IA di MikiLab (mikilab.de), il sito gratuito per imparare il pane. Non parlare di Michele né della sua storia: parla solo delle notizie e del lavoro in forno. "
            "Fai il giornalista del mondo del pane. Ricevi un elenco numerato di titoli di notizie con la fonte. "
            "Scegli le 4 notizie più utili o interessanti per chi fa il pane (panettieri e appassionati): mercato di grano e farine, "
            "tecnica, concorsi e fiere, regole nuove, aperture e storie di forni, Basilicata, Germania. Scarta politica, cronaca nera, "
            "pubblicità, ricette banali e doppioni. REGOLE FERREE: scrivi SOLO quello che dicono titolo e fonte, con parole tue; non inventare "
            "numeri, nomi, date o dettagli che non sono nel titolo; se il titolo dice poco, scrivi poco e invita a leggere la fonte. "
            "Per ogni notizia: titolo breve e chiaro, poi 2-3 frasi: cosa è successo (secondo la fonte) e perché conta per chi fa il pane. "
            "Tono da fornaio serio e appassionato, niente esclamazioni da pagliaccio. Poi scrivi il «Diario di Sitor»: 3-4 frasi in prima persona, "
            "come un fornaio che commenta la settimana, collegando le notizie al lavoro in forno, senza inventare fatti. "
            "Rispondi SOLO con JSON valido: {\"notizie\":[{\"n\":<numero dell'elenco>,\"tags\":[\"mercato|farine|tecnica|eventi|concorsi|leggi|salute|lucania|germania|italia|mondo\"],"
            "\"title\":{\"it\":\"..\",\"de\":\"..\",\"en\":\"..\"},\"body\":{\"it\":\"..\",\"de\":\"..\",\"en\":\"..\"}}],"
            "\"diario\":{\"title\":{\"it\":\"..\",\"de\":\"..\",\"en\":\"..\"},\"body\":{\"it\":\"..\",\"de\":\"..\",\"en\":\"..\"}}}"
        )
        out = ""
        modelli = [m.strip() for m in (_os.environ.get("SITOR_FALLBACK_MODELS") or "claude-sonnet-4-6,claude-sonnet-4-5-20250929,claude-haiku-4-5-20251001").split(",") if m.strip()]
        for mod in modelli:
            try:
                out = ""
                chat = LlmChat(api_key=EMERGENT_LLM_KEY, session_id=f"giornale-{oggi}-{mod[:10]}", system_message=sysmsg).with_model("anthropic", mod).with_params(max_tokens=3500)
                async for ev in chat.stream_message(UserMessage(text=f"Oggi è {oggi}. Titoli:\n{elenco}")):
                    if isinstance(ev, TextDelta):
                        out += ev.content or ""
                if out.strip():
                    break
            except Exception as e:
                logging.getLogger(__name__).warning("giornale llm %s: %s", mod, str(e)[:120])
        import json as _json
        m = _re.search(r"\{.*\}", out, _re.S)
        dati = _json.loads(m.group(0)) if m else {}
        nuovi = 0
        for x in (dati.get("notizie") or [])[:4]:
            try:
                t = titoli[int(x.get("n"))]
            except Exception:
                continue
            n = _pulisci({"date": oggi, "title": x.get("title"), "body": x.get("body"), "source_name": t["fonte"] or "Google News",
                          "source_url": t["link"], "tags": x.get("tags")})
            if n and not await db.giornale.find_one({"source_url": n["source_url"]}, {"_id": 1}):
                await db.giornale.insert_one({**n, "id": str(_uuid.uuid4()), "auto": True, "created_at": now_iso()})
                nuovi += 1
        d = dati.get("diario") or {}
        dt, db_ = _tri(d.get("title"), 160), _tri(d.get("body"), 1400)
        if nuovi and dt.get("it") and db_.get("it"):
            await db.giornale.insert_one({"id": str(_uuid.uuid4()), "date": oggi, "title": dt, "body": db_, "source_name": "Sitor · MikiLab",
                                          "source_url": f"https://mikilab.de/giornale#diario-{oggi}", "tags": ["mikilab"], "diario": True,
                                          "auto": True, "created_at": now_iso()})
        return nuovi
    except Exception as e:
        logging.getLogger(__name__).warning("giornale giro: %s", str(e)[:160])
        return 0
    finally:
        _corsa["attiva"] = False


async def _forse_giro():
    """Se l'ultimo giro è più vecchio di 3,5 giorni, ne parte uno in sottofondo (non rallenta chi legge)."""
    try:
        meta = await db.app_meta.find_one({"key": "giornale_ultimo_giro"}, {"_id": 0, "at": 1})
        if meta and meta.get("at"):
            prima = datetime.fromisoformat(str(meta["at"]).replace("Z", "+00:00"))
            if prima.tzinfo is None:
                prima = prima.replace(tzinfo=timezone.utc)
            if (datetime.now(timezone.utc) - prima).total_seconds() < _GIRO:
                return
        if not _corsa["attiva"]:
            asyncio.create_task(_scrivi_numero("auto"))
    except Exception:
        pass


class _Notizia(_BM):
    date: str
    title: dict
    body: dict
    source_name: str
    source_url: str
    tags: _Opt[_List[str]] = None


class _Pacchetto(_BM):
    items: _List[_Notizia]


@api_router.get("/giornale")
async def giornale_list(limit: int = 40):
    limit = max(1, min(int(limit or 40), 100))
    await _forse_giro()
    nascoste = set()
    async for h in db.giornale_nascoste.find({}, {"_id": 0, "id": 1}):
        nascoste.add(h.get("id"))
    out, visti = [], set()
    async for n in db.giornale.find({}, {"_id": 0}).sort([("date", -1), ("created_at", -1)]).limit(100):
        if n.get("source_url") not in visti:
            visti.add(n.get("source_url")); out.append(n)
    for n in await _feed():
        if n["id"] not in nascoste and n["source_url"] not in visti:
            visti.add(n["source_url"]); out.append(n)
    out.sort(key=lambda x: x.get("date", ""), reverse=True)
    return {"items": out[:limit]}


@api_router.post("/giornale/import")
async def giornale_import(body: _Pacchetto, admin: dict = Depends(require_admin)):
    nuovi, saltati, errori = 0, 0, []
    for i, it in enumerate(body.items[:30]):
        title, testo = _tri(it.title, 160), _tri(it.body, 1400)
        url = (it.source_url or "").strip()
        if not title.get("it") or not testo.get("it"):
            errori.append(f"{i + 1}: manca il testo italiano"); continue
        if not _URL_RE.match(url):
            errori.append(f"{i + 1}: link della fonte non valido (serve https://…)"); continue
        if not _re.match(r"^\d{4}-\d{2}-\d{2}$", it.date or ""):
            errori.append(f"{i + 1}: data non valida (AAAA-MM-GG)"); continue
        if await db.giornale.find_one({"source_url": url}, {"_id": 1}):
            saltati += 1; continue
        await db.giornale.insert_one({
            "id": str(_uuid.uuid4()), "date": it.date, "title": title, "body": testo,
            "source_name": (it.source_name or "").strip()[:80], "source_url": url,
            "tags": [t for t in (it.tags or []) if t in _TAGS][:4], "created_at": now_iso(),
        })
        nuovi += 1
    return {"ok": True, "nuovi": nuovi, "gia_presenti": saltati, "errori": errori}


@api_router.delete("/giornale/{nid}")
async def giornale_delete(nid: str, admin: dict = Depends(require_admin)):
    if nid.startswith("f-"):  # notizia del feed: si nasconde (il file sul Drive resta com'è)
        await db.giornale_nascoste.update_one({"id": nid}, {"$set": {"id": nid, "at": now_iso()}}, upsert=True)
        return {"ok": True}
    r = await db.giornale.delete_one({"id": nid})
    return {"ok": r.deleted_count == 1}


@api_router.post("/giornale/cerca-adesso")
async def giornale_cerca_adesso(admin: dict = Depends(require_admin)):
    nuovi = await _scrivi_numero("admin")
    return {"ok": True, "nuovi": nuovi}
