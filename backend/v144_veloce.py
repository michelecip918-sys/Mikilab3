# MikiLab v144 — IL SERVER PIÙ LEGGERO. Emergent avvisava: «Your app has severe performance issues» (il piano
# Starter ha 0,05 CPU e 200 MB di memoria, e MikiLab li superava all'85% decine di volte al giorno). Due cause:
# 1) ogni visita rifaceva da capo la lista delle ricette (~170 schede, quasi 2 MB): lettura dal database, controllo
#    di ogni campo, conversione in JSON. Ora la lista pubblica (chi non è admin) si prepara una volta e si tiene
#    pronta per 5 minuti, già compressa; qualsiasi modifica (POST/PUT/PATCH/DELETE riuscita) la butta e la rifà.
#    L'admin la riceve sempre fresca, come prima.
# 2) le librerie dell'IA (emergentintegrations, elevenlabs) si caricavano all'avvio anche se nessuno chiedeva nulla
#    a Sitor: decine di MB di memoria fermi. Ora si caricano solo alla prima domanda (Pigro).
# Nessun dato cambia, nessuna risposta cambia nel contenuto.
import gzip
import importlib
import time


class Pigro:
    """Un nome (classe o funzione) di una libreria che si carica solo quando serve davvero.
    Si usa come l'originale: Pigro(...)(argomenti), isinstance(x, Pigro(...)), Pigro(...).attributo."""
    __slots__ = ("_m", "_n", "_v")

    def __init__(self, modulo, nome):
        self._m = modulo
        self._n = nome
        self._v = None

    def _get(self):
        if self._v is None:
            self._v = getattr(importlib.import_module(self._m), self._n)
        return self._v

    def __call__(self, *a, **k):
        return self._get()(*a, **k)

    def __instancecheck__(self, obj):
        return isinstance(obj, self._get())

    def __getattr__(self, k):
        return getattr(self._get(), k)

    def __repr__(self):
        return f"<Pigro {self._m}.{self._n}>"


_TTL = 300  # secondi
_HEADERS_SICUREZZA = [
    (b"x-content-type-options", b"nosniff"),
    (b"referrer-policy", b"strict-origin-when-cross-origin"),
    (b"x-frame-options", b"DENY"),
    (b"permissions-policy", b"microphone=(self), camera=(self)"),
]


def _cacheabile(scope):
    if scope.get("type") != "http" or scope.get("method") not in ("GET", "HEAD"):
        return False
    if scope.get("path") != "/api/recipes":
        return False
    qs = (scope.get("query_string") or b"").decode("latin-1")
    parti = [p for p in qs.split("&") if p]
    for p in parti:
        k, _, v = p.partition("=")
        if k == "collection_name" and v == "mikilab":
            continue
        if k in ("_", "t", "v"):  # parametri anti-cache del browser: ininfluenti
            continue
        return False
    for k, v in scope.get("headers") or []:
        if k == b"authorization":
            return False
        if k == b"cookie" and b"session_token=" in v:
            return False
    return True


def _accetta_gzip(scope):
    for k, v in scope.get("headers") or []:
        if k == b"accept-encoding" and b"gzip" in v:
            return True
    return False


class CacheRicette:
    """Middleware ASGI: tiene pronta la lista pubblica delle ricette e la svuota a ogni modifica."""

    def __init__(self, app):
        self.app = app
        self.voce = None  # (scadenza, corpo, corpo_gzip, content_type)

    async def __call__(self, scope, receive, send):
        if scope.get("type") != "http":
            return await self.app(scope, receive, send)
        metodo = scope.get("method")
        if metodo in ("POST", "PUT", "PATCH", "DELETE") and (scope.get("path") or "").startswith("/api"):
            stato = {"s": 500}

            async def send_scrivi(msg):
                if msg.get("type") == "http.response.start":
                    stato["s"] = msg.get("status", 500)
                await send(msg)
            try:
                await self.app(scope, receive, send_scrivi)
            finally:
                if stato["s"] < 400:
                    self.voce = None
            return
        if not _cacheabile(scope):
            return await self.app(scope, receive, send)

        v = self.voce
        if v and v[0] > time.time():
            return await self._manda(scope, send, v)

        inizio, pezzi = {}, []

        async def send_cattura(msg):
            if msg.get("type") == "http.response.start":
                inizio["s"] = msg.get("status", 500)
                inizio["h"] = list(msg.get("headers") or [])
            elif msg.get("type") == "http.response.body":
                pezzi.append(msg.get("body", b""))
                if not msg.get("more_body", False):
                    corpo = b"".join(pezzi)
                    ct = b"application/json"
                    gia_compresso = False
                    for k, val in inizio.get("h", []):
                        if k == b"content-type":
                            ct = val
                        if k == b"content-encoding":
                            gia_compresso = True
                    if inizio.get("s") == 200 and not gia_compresso and corpo:
                        self.voce = (time.time() + _TTL, corpo, gzip.compress(corpo, 6), ct)
                        return await self._manda(scope, send, self.voce)
                    await send({"type": "http.response.start", "status": inizio.get("s", 500), "headers": inizio.get("h", [])})
                    await send({"type": "http.response.body", "body": corpo})

        await self.app(scope, receive, send_cattura)

    async def _manda(self, scope, send, v):
        _, corpo, corpo_gz, ct = v
        usa_gz = _accetta_gzip(scope)
        dati = corpo_gz if usa_gz else corpo
        h = [(b"content-type", ct), (b"content-length", str(len(dati)).encode()), (b"vary", b"Accept-Encoding"),
             (b"cache-control", b"no-cache"), (b"x-mikilab-cache", b"1")] + _HEADERS_SICUREZZA
        if usa_gz:
            h.append((b"content-encoding", b"gzip"))
        await send({"type": "http.response.start", "status": 200, "headers": h})
        await send({"type": "http.response.body", "body": b"" if scope.get("method") == "HEAD" else dati})
