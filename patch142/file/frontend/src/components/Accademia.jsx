import { useMemo, useState } from "react";
import { ChevronLeft, GraduationCap, CheckCircle2, XCircle, Award, Lock, BookOpen, ArrowRight, Download } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageContext";
import { mkTri } from "@/i18n/triMaps";
import { LIVELLI, SOGLIA, leggiAccademia, salvaEsito, salvaNome, ordineRisposte } from "@/lib/accademia";

// V142 — L'ACCADEMIA MIKILAB (mikilab.de/accademia). Quattro livelli, lezioni che portano alle pagine di MikiLab,
// esame di 8 domande per livello, attestato da scaricare. Nessun account e nessun dato inviato: tutto nel browser.

const PUB = process.env.PUBLIC_URL || "";
const pick = (o, lang) => (o && (o[lang] || o.it)) || "";

async function disegnaAttestato({ nome, livello, data, lang, tri }) {
  const W = 1600, H = 1131;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const c = cv.getContext("2d");
  c.fillStyle = "#f6f1e7"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "#c9a24a"; c.lineWidth = 10; c.strokeRect(40, 40, W - 80, H - 80);
  c.lineWidth = 2; c.strokeRect(62, 62, W - 124, H - 124);
  await new Promise((res) => { const img = new Image(); img.crossOrigin = "anonymous"; img.onload = () => { c.drawImage(img, W / 2 - 80, 100, 160, 160); res(); }; img.onerror = res; img.src = `${PUB}/logo.webp?v=116`; });
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#12211c"; c.font = "800 64px Georgia, serif";
  c.fillText(tri("Accademia MikiLab", "MikiLab-Akademie", "MikiLab Academy"), W / 2, 330);
  c.fillStyle = "#8a6d2b"; c.font = "600 28px Arial";
  c.fillText(tri("Arte bianca · dalla Basilicata", "Bäckerhandwerk · aus der Basilikata", "The art of bread · from Basilicata"), W / 2, 375);
  c.fillStyle = "#3b4a44"; c.font = "500 34px Georgia, serif";
  c.fillText(tri("Si attesta che", "Hiermit wird bestätigt, dass", "This certifies that"), W / 2, 470);
  c.fillStyle = "#12211c"; c.font = "800 72px Georgia, serif";
  c.fillText(nome || tri("Fornaio di MikiLab", "Bäcker von MikiLab", "MikiLab baker"), W / 2, 565);
  c.fillStyle = "#3b4a44"; c.font = "500 34px Georgia, serif";
  c.fillText(tri("ha superato l'esame del livello", "die Prüfung der Stufe bestanden hat", "has passed the exam for level"), W / 2, 640);
  c.fillStyle = "#b0322a"; c.font = "800 76px Georgia, serif";
  c.fillText(`${livello.icon}  ${pick(livello.t, lang)}`, W / 2, 740);
  c.fillStyle = "#3b4a44"; c.font = "500 28px Arial";
  c.fillText(`${data} · mikilab.de/accademia`, W / 2, 815);
  c.fillStyle = "#12211c"; c.font = "italic 30px Georgia, serif";
  c.fillText(tri("«Il pane si fa con le mani, ma si impara con la testa.» — Sitor", "«Brot macht man mit den Händen, aber man lernt es mit dem Kopf.» — Sitor", "«Bread is made with your hands, but learned with your head.» — Sitor"), W / 2, 900);
  c.fillStyle = "#7a857f"; c.font = "500 22px Arial";
  c.fillText(tri("Attestato di MikiLab per chi impara: non è un titolo professionale né una qualifica riconosciuta.", "Bescheinigung von MikiLab für Lernende: kein Berufsabschluss und keine anerkannte Qualifikation.", "A MikiLab certificate for learners: not a professional title or a recognised qualification."), W / 2, 1010);
  return new Promise((r) => cv.toBlob(r, "image/png"));
}

export default function Accademia({ onBack, onNav }) {
  const { lang } = useLang();
  const tri = (i, d, e) => mkTri(lang)(i, d, e);
  const [stato, setStato] = useState(leggiAccademia);
  const [aperto, setAperto] = useState(null); // k del livello aperto
  const [esame, setEsame] = useState(null); // { k, i, risposte: [] }
  const [nome, setNome] = useState(() => leggiAccademia()._nome || "");

  const fatti = LIVELLI.filter((l) => stato[l.k] && stato[l.k].passed).length;
  const prossimo = LIVELLI.find((l) => !(stato[l.k] && stato[l.k].passed)) || null;
  const livello = useMemo(() => LIVELLI.find((l) => l.k === (esame ? esame.k : aperto)) || null, [esame, aperto]);

  const vai = (r) => { if (onNav) onNav(r); window.scrollTo(0, 0); };
  const inizia = (k) => { setEsame({ k, i: 0, risposte: [] }); window.scrollTo(0, 0); };
  const rispondi = (scelta) => {
    if (!esame || esame.risposte.length > esame.i) return;
    setEsame({ ...esame, risposte: [...esame.risposte, scelta] });
  };
  const avanti = () => {
    const L = LIVELLI.find((l) => l.k === esame.k);
    if (esame.i + 1 < L.esame.length) { setEsame({ ...esame, i: esame.i + 1 }); return; }
    const punti = esame.risposte.filter((x, j) => x === L.esame[j].a).length;
    setStato(salvaEsito(L.k, punti));
    setEsame({ ...esame, fine: punti });
    window.scrollTo(0, 0);
  };
  const scarica = async (L) => {
    try {
      salvaNome(nome);
      const st = leggiAccademia()[L.k] || {};
      const blob = await disegnaAttestato({ nome: nome.trim(), livello: L, data: st.at || new Date().toISOString().slice(0, 10), lang, tri });
      const file = new File([blob], `mikilab-accademia-${L.k}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "MikiLab", text: `${tri("Accademia MikiLab", "MikiLab-Akademie", "MikiLab Academy")} · ${pick(L.t, lang)} · mikilab.de/accademia` }); }
      else { const u = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = u; a.download = file.name; a.click(); URL.revokeObjectURL(u); toast.success(tri("Attestato scaricato", "Bescheinigung heruntergeladen", "Certificate downloaded")); }
    } catch (e) { if (e && e.name !== "AbortError") toast.error(tri("Non riuscito, riprova", "Fehlgeschlagen, nochmal versuchen", "Failed, try again")); }
  };

  // ---------- ESAME ----------
  if (esame && livello) {
    const L = livello;
    if (esame.fine != null) {
      const ok = esame.fine >= SOGLIA;
      return (
        <div data-testid="accademia-esito" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-5">
          <button onClick={() => setEsame(null)} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Torna all'Accademia", "Zurück zur Akademie", "Back to the Academy")}</button>
          <div className={`rounded-3xl border-2 p-5 ${ok ? "border-emerald-600/50 bg-emerald-600/5" : "border-amber-600/50 bg-amber-600/5"}`}>
            <p className="text-5xl">{ok ? "🏅" : "💪"}</p>
            <h1 className="font-display text-2xl font-black mt-2">{ok ? tri(`Superato: ${esame.fine} su 8!`, `Bestanden: ${esame.fine} von 8!`, `Passed: ${esame.fine} out of 8!`) : tri(`${esame.fine} su 8: quasi!`, `${esame.fine} von 8: fast!`, `${esame.fine} out of 8: almost!`)}</h1>
            <p className="text-[14px] text-foreground/85 mt-1">{ok
              ? tri(`Sitor ti promuove al livello ${pick(L.t, "it")}. Scarica l'attestato e condividilo.`, `Sitor befördert dich zur Stufe ${pick(L.t, "de")}. Lade die Bescheinigung herunter und teile sie.`, `Sitor promotes you to ${pick(L.t, "en")}. Download your certificate and share it.`)
              : tri(`Ne servono ${SOGLIA}. Ripassa le lezioni del livello e riprova: le spiegazioni sono sotto ogni risposta.`, `Du brauchst ${SOGLIA}. Wiederhole die Lektionen und versuch es nochmal: die Erklärungen stehen unter jeder Antwort.`, `You need ${SOGLIA}. Review the lessons and try again: explanations are under every answer.`)}</p>
            {ok && (
              <div className="mt-4 space-y-2">
                <label className="block text-[13px] font-bold">{tri("Il nome sull'attestato (facoltativo, resta nel telefono)", "Name auf der Bescheinigung (optional, bleibt im Handy)", "Name on the certificate (optional, stays on your phone)")}</label>
                <input data-testid="accademia-nome" value={nome} onChange={(e) => setNome(e.target.value.slice(0, 40))} placeholder={tri("es. Anna, o un soprannome", "z. B. Anna oder ein Spitzname", "e.g. Anna, or a nickname")} className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-[15px]" />
                <button data-testid="accademia-scarica" onClick={() => scarica(L)} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-bold py-3 active:scale-[0.98]"><Download className="w-4 h-4" />{tri("Scarica l'attestato", "Bescheinigung herunterladen", "Download certificate")}</button>
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => inizia(L.k)} className="px-4 py-2 rounded-xl border border-border font-bold text-sm">{tri("Rifai l'esame", "Prüfung wiederholen", "Retake exam")}</button>
              {ok && prossimo && prossimo.k !== L.k && <button onClick={() => { setEsame(null); setAperto(prossimo.k); }} className="px-4 py-2 rounded-xl bg-foreground text-background font-bold text-sm inline-flex items-center gap-1">{tri("Livello successivo", "Nächste Stufe", "Next level")}<ArrowRight className="w-4 h-4" /></button>}
            </div>
          </div>
        </div>
      );
    }
    const d = L.esame[esame.i];
    const ordine = ordineRisposte(L.k, esame.i, d.o.length);
    const data = esame.risposte[esame.i];
    const risposto = data !== undefined;
    return (
      <div data-testid="accademia-esame" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-5">
        <button onClick={() => setEsame(null)} className="inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Esci dall'esame", "Prüfung verlassen", "Leave exam")}</button>
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-primary">{L.icon} {pick(L.t, lang)} · {tri("Domanda", "Frage", "Question")} {esame.i + 1}/{L.esame.length}</p>
          <div className="h-1.5 rounded-full bg-muted mt-2 overflow-hidden"><div className="h-full bg-primary transition-all" style={{ width: `${((esame.i + (risposto ? 1 : 0)) / L.esame.length) * 100}%` }} /></div>
          <h1 className="font-display text-xl sm:text-2xl font-black text-foreground mt-4 leading-snug">{pick(d.q, lang)}</h1>
        </div>
        <div className="space-y-2.5">
          {ordine.map((oi) => {
            const giusta = oi === d.a; const scelta = data === oi;
            const cls = !risposto ? "border-border hover:border-primary bg-card" : giusta ? "border-emerald-600 bg-emerald-600/10" : scelta ? "border-red-600 bg-red-600/10" : "border-border bg-card opacity-60";
            return (
              <button key={oi} data-testid={`accademia-opt-${oi}`} disabled={risposto} onClick={() => rispondi(oi)} className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 text-[15px] font-semibold flex items-start gap-2.5 transition-all ${cls}`}>
                {risposto && giusta ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : risposto && scelta ? <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" /> : <span className="w-5 h-5 rounded-full border-2 border-border shrink-0 mt-0.5" />}
                <span>{pick(d.o[oi], lang)}</span>
              </button>
            );
          })}
        </div>
        {risposto && (
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <p className="text-[13px] font-black">{data === d.a ? tri("Esatto.", "Richtig.", "Correct.") : tri("Non proprio.", "Nicht ganz.", "Not quite.")}</p>
            <p className="text-[14px] text-foreground/85 mt-1 leading-snug">{pick(d.why, lang)}</p>
            <button data-testid="accademia-avanti" onClick={avanti} className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-bold py-3">{esame.i + 1 < L.esame.length ? tri("Avanti", "Weiter", "Next") : tri("Vedi il risultato", "Ergebnis ansehen", "See result")}<ArrowRight className="w-4 h-4" /></button>
          </div>
        )}
      </div>
    );
  }

  // ---------- ELENCO LIVELLI ----------
  return (
    <div data-testid="accademia" className="max-w-2xl mx-auto px-1 sm:px-4 py-4 space-y-6">
      <button onClick={onBack} className="no-print inline-flex items-center gap-1 text-muted-foreground text-sm font-bold"><ChevronLeft className="w-4 h-4" />{tri("Indietro", "Zurück", "Back")}</button>
      <header className="rounded-3xl bg-[#12211c] text-[#f4efe6] p-5 sm:p-6 relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#c9a24a] via-[#e8c977] to-[#c9a24a]" />
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c9a24a]">{tri("Arte bianca · dalla Basilicata", "Bäckerhandwerk · aus der Basilikata", "The art of bread · from Basilicata")}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-black mt-1 flex items-center gap-2"><GraduationCap className="w-8 h-8 text-[#c9a24a]" />{tri("Accademia MikiLab", "MikiLab-Akademie", "MikiLab Academy")}</h1>
        <p className="text-[14.5px] text-[#f4efe6]/85 mt-2 leading-snug max-w-lg">{tri(
          "Quattro livelli, da chi non ha mai impastato a chi vuole ragionare da maestro. Studi con le pagine di MikiLab, fai l'esame, scarichi l'attestato.",
          "Vier Stufen – von Teig-Neulingen bis zu allen, die wie Meister denken wollen. Lerne mit den MikiLab-Seiten, mach die Prüfung, lade die Bescheinigung herunter.",
          "Four levels, from people who have never kneaded to those who want to think like a master. Study with MikiLab's pages, take the exam, download the certificate.")}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex gap-1.5">{LIVELLI.map((l) => <span key={l.k} className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${stato[l.k] && stato[l.k].passed ? "bg-[#c9a24a]" : "bg-white/10"}`}>{l.icon}</span>)}</div>
          <p className="text-[13px] font-bold">{tri(`${fatti} livelli su 4`, `${fatti} von 4 Stufen`, `${fatti} of 4 levels`)}</p>
        </div>
      </header>

      <div className="space-y-3">
        {LIVELLI.map((L, idx) => {
          const st = stato[L.k] || {};
          const open = aperto === L.k;
          const bloccato = idx > 0 && !(stato[LIVELLI[idx - 1].k] && stato[LIVELLI[idx - 1].k].passed);
          return (
            <section key={L.k} data-testid={`accademia-livello-${L.k}`} className={`rounded-3xl border bg-card overflow-hidden ${open ? "border-primary" : "border-border"}`}>
              <button onClick={() => setAperto(open ? null : L.k)} className="w-full text-left p-4 flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-2xl shrink-0">{L.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{tri("Livello", "Stufe", "Level")} {L.n}</span>
                  <span className="block font-display text-xl font-black text-foreground leading-tight">{pick(L.t, lang)}</span>
                  <span className="block text-[13px] text-foreground/75 leading-snug mt-0.5">{pick(L.s, lang)}</span>
                </span>
                {st.passed ? <Award className="w-6 h-6 text-[#c9a24a] shrink-0" /> : bloccato ? <Lock className="w-5 h-5 text-muted-foreground shrink-0" /> : null}
              </button>
              {open && (
                <div className="px-4 pb-4 space-y-3">
                  {bloccato && <p className="text-[12.5px] text-muted-foreground">{tri("Consiglio di Sitor: prima supera il livello prima. Ma se sei sicuro, puoi provare lo stesso.", "Sitors Tipp: erst die vorige Stufe bestehen. Wenn du dir sicher bist, kannst du es trotzdem versuchen.", "Sitor's tip: pass the previous level first. If you're confident, you can still try.")}</p>}
                  <p className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><BookOpen className="w-4 h-4" />{tri("Le lezioni", "Die Lektionen", "The lessons")}</p>
                  <div className="grid gap-2">
                    {L.lezioni.map((x, j) => (
                      <button key={x.r} onClick={() => vai(x.r)} className="text-left rounded-xl border border-border bg-background px-3.5 py-3 text-[14px] font-semibold flex items-center gap-2 hover:border-primary">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-[12px] font-black flex items-center justify-center shrink-0">{j + 1}</span>{pick(x.t, lang)}<ArrowRight className="w-4 h-4 ml-auto text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                  <button data-testid={`accademia-esame-${L.k}`} onClick={() => inizia(L.k)} className="w-full rounded-2xl bg-primary text-primary-foreground font-black py-3.5 inline-flex items-center justify-center gap-2 active:scale-[0.98]">
                    <GraduationCap className="w-5 h-5" />{st.passed ? tri("Rifai l'esame", "Prüfung wiederholen", "Retake the exam") : tri("Fai l'esame (8 domande)", "Zur Prüfung (8 Fragen)", "Take the exam (8 questions)")}
                  </button>
                  {st.passed && <button onClick={() => scarica(L)} className="w-full rounded-2xl border border-border font-bold py-3 inline-flex items-center justify-center gap-2"><Download className="w-4 h-4" />{tri("Scarica di nuovo l'attestato", "Bescheinigung erneut herunterladen", "Download the certificate again")}</button>}
                  {st.best ? <p className="text-[12px] text-muted-foreground text-center">{tri(`Il tuo miglior risultato: ${st.best}/8`, `Dein bestes Ergebnis: ${st.best}/8`, `Your best score: ${st.best}/8`)}</p> : null}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <p className="text-[12px] text-muted-foreground leading-snug">{tri(
        "Domande e spiegazioni scritte da Sitor (IA) sul metodo di Michele e sulle regole comuni del mestiere. L'attestato è di MikiLab, per chi impara: non è un titolo professionale. I risultati restano solo nel tuo telefono.",
        "Fragen und Erklärungen von Sitor (KI) nach Micheles Methode und den üblichen Regeln des Handwerks. Die Bescheinigung ist von MikiLab für Lernende: kein Berufsabschluss. Die Ergebnisse bleiben nur auf deinem Handy.",
        "Questions and explanations written by Sitor (AI) on Michele's method and the common rules of the trade. The certificate is MikiLab's, for learners: not a professional title. Results stay only on your phone.")}</p>
    </div>
  );
}
