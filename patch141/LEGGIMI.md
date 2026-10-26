# MikiLab v141 — Sitor non tace più in silenzio

**Per Emergent.** Estrai lo zip nella cartella principale del progetto (quella con `frontend` e `backend`), poi:

```bash
python patch141/applica_v141.py
sudo supervisorctl restart backend
cd frontend && yarn build
```

Non fare altro e non modificare altri file. Rispondi a Michele solo con: la riga che inizia con `V141 OK` (o `V141 FERMO`) e l'esito della build.

Cosa fa: la chat di Sitor prova modelli di riserva se il primo non risponde; registra l'ultimo errore vero dell'IA; nella pagina Costi (admin) aggiunge «Sitor risponde?» con il pulsante «Prova Sitor adesso», che dice la causa in parole semplici. Un messaggio non riuscito non conta nel limite del giorno. Nessuna ricetta, dose, foto o id cambia.
