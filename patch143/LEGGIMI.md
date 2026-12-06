# MikiLab v143 — Il lievito madre di Michele, il panettone di Michele, la scheda del miglioratore, foto giuste

**Per Emergent.** Serve la v142 già applicata. Estrai lo zip nella cartella principale del progetto (quella con `frontend` e `backend`), poi:

```bash
python patch143/applica_v143.py
cd frontend && yarn build
```

Poi esegui il punto 2 di `patch143/IMMAGINI_v143.md` (rifare 15 foto sbagliate, stessi nomi e stesse cartelle) e rifai `cd frontend && yarn build`.

Non fare altro e non modificare altri file. Rispondi a Michele solo con: la riga che inizia con `V143 OK` (o `V143 FERMO`), quante foto hai rifatto e l'esito della build.

Cosa fa (solo frontend, il backend non cambia):
- pagina /lievito-di-michele: metodo del lievito madre di Michele, calcolatore dei rinfreschi, problemi e soluzioni;
- in ogni ricetta col lievito madre il riquadro «Il lievito madre di Michele» (grammi e orari dei rinfreschi);
- pagina /panettone-di-michele: formula di Michele, sei gusti, dieci passi letti da Sitor con i timer;
- scheda tecnica completa dentro la pagina del miglioratore naturale;
- due schede nuove in Home; Mappa, sitemap (+6), cache v121, LEGAL sez. 49.
Nessuna ricetta, dose o id esistente cambia.
