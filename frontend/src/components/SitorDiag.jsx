import { useState, useEffect } from "react";
import { Stethoscope } from "lucide-react";
import { api } from "@/lib/api";

// V141: «Sitor risponde?» — nella pagina Costi (solo admin). Mostra l'ultimo errore vero dell'IA spiegato in parole semplici
// e prova adesso ogni modello con una risposta di 10 token.
export default function SitorDiag({ tri }) {
  const [st, setSt] = useState(null);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.get("/admin/sitor-diag").then((r) => setSt(r.data)).catch(() => {}); }, []);
  const prova = async () => {
    setBusy(true); setRes(null);
    try { const r = await api.post("/admin/sitor-diag/prova"); setRes(r.data); setSt(r.data.stato || st); }
    catch { setRes({ errore: tri("Il server non risponde.", "Der Server antwortet nicht.", "The server is not answering.") }); }
    finally { setBusy(false); }
  };
  const ora = (s) => (s ? new Date(s).toLocaleString() : "—");
  const tuttiKo = res && Array.isArray(res.modelli) && res.modelli.length > 0 && res.modelli.every((m) => !m.ok);
  const primoKo = tuttiKo ? res.modelli[0] : null;
  return (
    <div data-testid="sitor-diag" className="rounded-2xl border border-border bg-background p-4 space-y-3">
      <p className="text-[11px] font-black uppercase tracking-wide text-muted-foreground flex items-center gap-1.5"><Stethoscope className="w-3.5 h-3.5" />{tri("Sitor risponde?", "Antwortet Sitor?", "Is Sitor answering?")}</p>
      {st && (
        <div className="text-sm space-y-1">
          <p>{tri("Ultima risposta riuscita", "Letzte erfolgreiche Antwort", "Last good answer")}: <b>{ora(st.last_ok_at)}</b>{st.last_ok_model ? ` · ${st.last_ok_model}` : ""}</p>
          <p>{tri("Ultimo errore", "Letzter Fehler", "Last error")}: <b>{ora(st.last_error_at)}</b>{st.last_error_where ? ` · ${st.last_error_where}` : ""}</p>
          {st.spiegazione && <p className="rounded-xl bg-mattone/15 border border-mattone/40 p-2.5 font-semibold">{st.spiegazione}</p>}
          {st.last_error && <p className="text-[11px] text-muted-foreground break-words">{st.last_error}</p>}
        </div>
      )}
      <button data-testid="sitor-diag-prova" onClick={prova} disabled={busy}
        className="w-full py-3 rounded-xl font-bold text-sm bg-primary text-primary-foreground active:scale-95 disabled:opacity-60">
        {busy ? tri("Provo…", "Teste…", "Testing…") : tri("Prova Sitor adesso", "Sitor jetzt testen", "Test Sitor now")}
      </button>
      {res && res.errore && <p className="text-sm text-mattone font-semibold">{res.errore}</p>}
      {res && Array.isArray(res.modelli) && (
        <div className="space-y-1.5">
          {res.modelli.some((m) => m.ok)
            ? <p className="rounded-xl bg-accent/20 border border-accent/40 p-2.5 text-sm font-bold">{tri("✓ Sitor risponde. Tutto a posto.", "✓ Sitor antwortet. Alles in Ordnung.", "✓ Sitor is answering. All good.")}</p>
            : <p className="rounded-xl bg-mattone/15 border border-mattone/40 p-2.5 text-sm font-bold">{tri("✗ Nessun modello risponde. ", "✗ Kein Modell antwortet. ", "✗ No model answers. ")}{primoKo ? primoKo.spiegazione : ""}</p>}
          {res.modelli.map((m) => (
            <p key={m.modello} className="text-[11.5px] break-words"><b>{m.ok ? "●" : "○"} {m.modello}</b>{m.ok ? ` — OK` : ` — ${m.errore}`}</p>
          ))}
        </div>
      )}
    </div>
  );
}
