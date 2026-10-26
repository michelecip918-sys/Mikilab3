# -*- coding: utf-8 -*-
"""MikiLab V141 — Sitor non tace piu' in silenzio.
- modelli(): elenco dei modelli da provare in fila (il primo che risponde vince).
- segna_errore()/segna_ok(): l'ultimo errore vero dell'IA resta nel database, cosi' l'admin lo legge in Costi.
- restituisci(): se Sitor non ha risposto, il messaggio non conta nel limite del giorno.
- spiega(): traduce l'errore tecnico in una frase chiara per Michele.
- prova(): risposta di prova (10 token) da ogni modello, per la pagina Costi.
"""
import os
import logging
from datetime import datetime, timezone

_LOG = logging.getLogger("v141")
_DEF_FALLBACK = "claude-sonnet-4-6,claude-sonnet-4-5-20250929,claude-haiku-4-5-20251001"


def _split(voce: str):
    voce = (voce or "").strip()
    if ":" in voce:
        prov, mod = voce.split(":", 1)
        return prov.strip() or "anthropic", mod.strip()
    return "anthropic", voce


def modelli(*primi):
    """I modelli scelti dal sito, poi quelli di riserva (variabile SITOR_FALLBACK_MODELS), senza doppioni."""
    extra = (os.environ.get("SITOR_FALLBACK_MODELS") or _DEF_FALLBACK).split(",")
    out, visti = [], set()
    for m in list(primi) + extra:
        m = (m or "").strip()
        if m and m not in visti:
            visti.add(m)
            out.append(m)
    return out


def provider_modello(voce: str):
    return _split(voce)


def spiega(testo: str) -> str:
    t = (testo or "").lower()
    if not t:
        return "Nessun errore registrato."
    if "llm_key_missing" in t:
        return "Manca la chiave dell'IA (EMERGENT_LLM_KEY) nel backend: chiedi a Emergent di rimetterla."
    if any(k in t for k in ("budget", "balance", "insufficient", "credit", "quota", "exceeded your", "payment", "402", "billing")):
        return ("Il SALDO dell'IA è finito. In Emergent: Profilo → Universal Key → aggiungi saldo "
                "(oppure attiva la ricarica automatica). Sitor torna a rispondere subito dopo.")
    if any(k in t for k in ("not found", "does not exist", "invalid model", "unknown model", "model_not_found", "404", "deprecated", "no longer")):
        return "Il modello dell'IA non esiste più o ha cambiato nome: Sitor usa già quelli di riserva; se fallisce anche così, chiedi a Emergent il nome del modello Claude attuale."
    if any(k in t for k in ("rate limit", "429", "too many", "overloaded", "529")):
        return "L'IA è sovraccarica o ha ricevuto troppe richieste: di solito passa da sola in pochi minuti."
    if any(k in t for k in ("auth", "401", "403", "api key", "invalid key", "unauthorized", "forbidden")):
        return "La chiave dell'IA non è valida: chiedi a Emergent di controllare EMERGENT_LLM_KEY."
    if any(k in t for k in ("timeout", "timed out", "connection", "network")):
        return "L'IA non ha risposto in tempo (rete). Riprova tra qualche minuto."
    return "Errore dell'IA non riconosciuto: manda a Claude il testo qui sotto."


async def segna_errore(db, dove: str, modello: str, err) -> None:
    testo = str(err)[:400]
    _LOG.warning("V141 sitor %s fail (%s): %s", dove, modello, testo[:200])
    try:
        await db.app_meta.update_one({"_key": "v141_llm"}, {"$set": {
            "_key": "v141_llm", "last_error": testo, "last_error_model": modello, "last_error_where": dove,
            "last_error_at": datetime.now(timezone.utc).isoformat()}}, upsert=True)
    except Exception:
        pass


async def segna_ok(db, dove: str, modello: str) -> None:
    try:
        await db.app_meta.update_one({"_key": "v141_llm"}, {"$set": {
            "_key": "v141_llm", "last_ok_model": modello, "last_ok_where": dove,
            "last_ok_at": datetime.now(timezone.utc).isoformat()}}, upsert=True)
    except Exception:
        pass


async def restituisci(db, dev: str) -> None:
    """Sitor non ha risposto: il messaggio non si conta nei limiti del giorno."""
    for ident in (f"sitor_user_daily:{dev}", "sitor_global_daily:all"):
        try:
            await db.rate_limits.update_one({"_id": ident, "count": {"$gt": 0}}, {"$inc": {"count": -1}})
        except Exception:
            pass


async def stato(db) -> dict:
    try:
        s = await db.app_meta.find_one({"_key": "v141_llm"}, {"_id": 0}) or {}
    except Exception:
        s = {}
    s["spiegazione"] = spiega(s.get("last_error") or "") if s.get("last_error") else ""
    return s


async def prova(LlmChat, UserMessage, TextDelta, chiave, elenco) -> list:
    out = []
    if not chiave:
        return [{"modello": "-", "ok": False, "errore": "llm_key_missing", "spiegazione": spiega("llm_key_missing")}]
    for voce in elenco:
        prov, mod = _split(voce)
        try:
            txt = ""
            chat = LlmChat(api_key=chiave, session_id="v141-prova", system_message="Rispondi solo con la parola OK.").with_model(prov, mod).with_params(max_tokens=10)
            async for ev in chat.stream_message(UserMessage(text="Prova")):
                if isinstance(ev, TextDelta):
                    txt += ev.content or ""
            ok = bool(txt.strip())
            out.append({"modello": voce, "ok": ok, "risposta": txt.strip()[:40], "errore": "" if ok else "risposta vuota",
                        "spiegazione": "" if ok else "Il modello ha risposto vuoto."})
        except Exception as e:
            out.append({"modello": voce, "ok": False, "errore": str(e)[:300], "spiegazione": spiega(str(e))})
    return out
