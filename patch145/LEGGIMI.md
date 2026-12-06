# MikiLab — TUTTO IN UNO (v142 + v143 + v144 + v145)

**Per Emergent.** Estrai lo zip nella cartella principale del progetto (quella con `frontend` e `backend`): devono comparire le cartelle `patch142`, `patch143`, `patch144` e `patch145`. Poi:

```bash
python patch145/applica_tutto.py
sudo supervisorctl restart backend
```

Poi rifai le 15 foto come dice `patch145/IMMAGINI.md` (stessi nomi, stesse cartelle), poi:

```bash
cd frontend && yarn build
```

e pubblica (Deploy). Non fare altro e non modificare altri file. Rispondi a Michele solo con: l'ultima riga dello script (`TUTTO OK` o `TUTTO FERMO`), quante foto hai rifatto e l'esito della build.

Lo script salta da solo le versioni già applicate, e se qualcosa non torna si ferma senza rompere nulla.

Cosa arriva:
- **v142**: Accademia (da zero a maestro), Prova della settimana, Sapori di Lucania, Giornale del Forno che si scrive da solo, sfondo animato del forno.
- **v143**: il lievito madre di Michele (pagina + riquadro in ogni ricetta col lievito madre), il panettone di Michele guidato da Sitor, la scheda del miglioratore.
- **v144**: stile «Brace lucana» (colori nuovi), l'avatar di Michele grande col polpo all'apertura e in Home, «Ascolta Sitor», «Passa MikiLab a un amico»; server più leggero (lista ricette pronta e compressa, IA caricata solo quando serve) per gli avvisi «severe performance issues»; Google: canonical giusto delle ricette.
Nessuna ricetta, dose o id cambia.
- **v145**: La tua attrezzatura (40 attrezzi da panificio e pasticceria): ogni ricetta e Sitor si adattano; nuova icona dell'app col polpo; colori più caldi e meno rossi.
