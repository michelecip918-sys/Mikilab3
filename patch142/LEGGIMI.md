# MikiLab v142 — Accademia, Giornale del Forno, sfondo vivo e radici lucane

**Per Emergent.** Estrai lo zip nella cartella principale del progetto (quella con `frontend` e `backend`), poi:

```bash
python patch142/applica_v142.py
sudo supervisorctl restart backend
cd frontend && yarn build
```

Non fare altro e non modificare altri file. Rispondi a Michele solo con: la riga che inizia con `V142 OK` (o `V142 FERMO`) e l'esito della build.

Cosa fa: Home con «Impara il pane da un fornaio lucano» (Accademia, Prova della settimana, Sapori di Lucania, Giornale del Forno, ricette lucane); pagine /accademia, /sfida, /lucania, /giornale; backend: modulo v142_giornale.py (legge da solo il file delle notizie sul Drive di Michele; collezioni nuove `giornale` e `giornale_nascoste`; GET pubblico, aggiunta e nascondi solo admin); sfondo animato del forno dietro al sito (solo CSS). Mappa, sitemap (+12), cache v120, LEGAL sez. 48. Nessuna ricetta, dose, foto o id cambia.
