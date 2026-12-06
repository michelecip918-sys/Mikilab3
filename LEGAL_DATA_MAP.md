# LEGAL_DATA_MAP — Il Manuale di Sitor
Mappa dei dati che escono dal sito, ricavata dal codice reale. Serve a Michele per compilare
il generatore di informativa privacy / Datenschutz. (Documento tecnico, non è l'informativa.)

## 1. Hosting e archiviazione
- **Hosting**: piattaforma Emergent (frontend React + backend FastAPI + database MongoDB), stessa infrastruttura.
- **Database (MongoDB)**: ricette, `recipe_extras`, `recipe_courses_v2`, `technique_pages`, account admin,
  sessioni admin, contatori dei limiti (rate limit). NON contiene i testi delle chat pubbliche.

## 2. Servizio di Intelligenza Artificiale (Sitor)
- **Fornitore**: Anthropic (modello Claude), tramite la chiave universale Emergent LLM.
- **Quando**: generazione dei corsi passo-passo, delle pagine Tecniche, della funzione "cosa posso fare"
  e delle risposte della **chat di Sitor**.
- **Cosa esce**: per la chat, gli ultimi ~10 messaggi della conversazione (presi dal browser dell'utente)
  e, se l'utente lo ha impostato, il suo profilo attrezzi/forno. Per i corsi/tecniche escono solo i dati della ricetta.
- **Cosa NON viene salvato**: i testi delle chat pubbliche NON sono memorizzati sul server; restano solo nel
  browser dell'utente. Il server conserva solo **contatori numerici** dei limiti giornalieri, identificati da un
  hash di IP + user-agent + cookie (nessun testo, nessun nome).

## 3. Radio del Fornaio (solo su clic dell'utente)
- L'audio parte **solo** quando l'utente preme play. In quel momento il browser si collega direttamente
  ai server di streaming di terze parti, che ricevono l'indirizzo IP:
  - RAI (`icestreaming.rai.it`), Shoutcast (`streamingv2.shoutcast.com`), United Radio (`icy.unitedradio.it`).
- Prima del clic non viene caricato né inviato nulla verso questi host.

## 4. Immagini e file statici
- Le immagini delle ricette sono file **locali** serviti dall'app (`/recipes/*.webp`) — nessun servizio esterno.
- Illustrazioni delle Tecniche: file locali statici in `/tecniche/<slug>/*.webp`.

## 5. Memoria locale del dispositivo (nessun server)
Salvati SOLO nel browser (localStorage), mai inviati al server:
- lingua, livello ("sto imparando/so già"), modalità Casa/Esperto, preferiti, "i miei attrezzi",
  storico della chat, categorie aperte. Nessun banner cookie: sono dati funzionali locali.

## 6. Account e cookie
- **Registrazione pubblica DISATTIVATA**; login **solo admin** (email + password). Google login disattivato.
- Cookie impostato: `session_token` (solo dopo il login admin). Nessun cookie di statistica/tracciamento.

## 7. Log del server
- Log applicativi standard della piattaforma (richieste HTTP). Contatori dei limiti in MongoDB.

## 9. Novità (percorso, condivisione, TikTok)
- **Progressi del percorso** ("Segna come fatta"): salvati SOLO nel browser (`localStorage: mikilab_done`). Non inviati al server.
- **Chat "cosa faccio dopo?"**: il browser invia a Sitor (Anthropic) solo i NOMI delle ricette segnate come fatte e i titoli dei livelli attivi. Nessun salvataggio sul server.
- **TikTok**: solo un LINK al profilo (`https://www.tiktok.com/@<handle>`), aperto in nuova scheda al clic. Nessun embed/script/iframe/pixel. L'IP arriva a TikTok solo al clic.
- **Nessun numero di telefono pubblico** (STADIO Q1): rimosso ogni numero WhatsApp dai valori di default nel codice. `GET /api/site-settings` (pubblico) restituisce SOLO una lista bianca di campi: `tiktok_handle`, `hashtag`, `site_url`, `folder_covers`. Mai numeri di telefono, social vecchi (WhatsApp/Facebook/Instagram) o dati personali. Se un numero fosse presente nel DB da configurazioni precedenti, NON viene esposto pubblicamente.
- **Condivisione ricette** (STADIO Q3): "Condividi" usa `navigator.share`; in fallback copia il link/testo negli appunti locali. Nessun link o logo a WhatsApp o Facebook.
- **Regala MikiLab**: QR generato nel browser (libreria `qrcode`), nessun servizio esterno. "Condividi" usa `navigator.share` (o copia link). Copia hashtag/testo usano la clipboard locale.
- **Anteprima link (Open Graph)**: immagine `hero-ricette.jpg`; rimosso l'uso della vecchia og-image sci-fi.
- Nessuna nuova statistica, nessun pixel, nessun cookie nuovo.

## 8. Nota (dati storici ancora nel DB, non usati dal sito)
Restano nel database dati aziendali di versioni precedenti (volti squadra, operatori, turni, magazzino,
consegne, compliance, community, utenti). NON sono più raggiungibili da un visitatore anonimo
(vedi STADIO 6b e STADIO A: DEFAULT DENY su letture E scritture). Andranno cancellati in una fase separata dedicata.

## 10. Contatti e newsletter
Rimossi dall'interfaccia e da questa mappa (COMANDO 5B): nessun modulo contatti né iscrizione
newsletter è presente o raggiungibile. Non esiste alcun flusso che raccolga email dei visitatori.

## 12. Nuovi flussi COMANDO 2A (STADI F, G — backend) + C8 offline
- **Contatori anonimi** (`usage_daily`): solo numeri per giorno (chat, corsi, tecniche, piano, foto, ping live, done). Nessun dato personale.
- **Modalità risparmio** (`site_settings.savings_level` 0-3) e **feature flags** (`FEATURE_*`): letti a ogni chiamata IA. Livello 3 = nessuna chiamata IA pubblica.
- **Cache chat** (`chat_cache`): risposte a domande identiche (stessa lingua+livello) per 24h, SOLO se la domanda non contiene email/telefono, non supera 300 caratteri e non ha profilo/conversazione. Nessuna domanda personale in cache.
- **"Cosa faccio"** (`POST /api/sitor/plan`): il browser invia solo il testo libero (max 300); il server passa al modello l'elenco delle ricette VISIBILI e accetta SOLO id esistenti e non nascosti (Sitor non inventa). Limite 3/giorno (2 in risparmio).
- **Live** (`GET /api/live`, `GET /api/time`, `POST /api/live/ping`): il ping usa un token casuale NON salvato in modo persistente (solo per contare i partecipanti dell'ultimo minuto; ping più vecchi di 10 min eliminati). Nessun identificativo personale.
- **"Quanti l'hanno fatta"** (`POST /api/done-ping`): incrementa un contatore aggregato per ricetta/mese; l'hash dispositivo serve SOLO al limite 1/giorno. Mostrato solo se ≥ 20. Nessun dato personale.
- **Offline (sw.js v63)**: copia offline (network-first, max 150 voci) delle GET già visitate di ricette, corso, tecniche, equipment-guide, learning-path, site-pages. MAI in cache `/sitor/*`, `/live*`, `/done-ping` né richieste POST.
- **Voce (comandi vocali e chat vocale)**: il riconoscimento vocale usa la funzione DEL BROWSER (Web Speech API). A seconda del browser (per esempio Chrome/Google o Safari/Apple) **l'audio può essere elaborato sui server del produttore del browser**. Il microfono parte solo dopo un tocco esplicito dell'utente e accanto a ogni pulsante microfono compare un avviso visibile. A Sitor arriva SOLO il testo riconosciuto, come se fosse digitato. La voce di risposta è la voce sintetica del dispositivo.
- **Impressum e Datenschutz**: compilati con i testi di Michele (bozza, da verificare) in IT/DE/EN alle rotte `/impressum` e `/datenschutz` (link nel footer).


- **DEFAULT DENY totale**: un anonimo può leggere solo l'allowlist pubblica (ricette, extras, tecniche,
  equipment-guide, site-settings, auth/me, learning-path, site-pages, sitemap, experiments, flour-types,
  bread-calendar, time, live, features) e scrivere solo `/sitor/chat`, `/sitor/plan`, `/sitor/photo`,
  `/live/ping`, `/done-ping`, `/experiments/vote`, `/auth/login`, `/auth/logout`,
  `/auth/forgot-password`, `/auth/reset-password`.
  Ogni altra rotta (GET o scrittura) richiede sessione con `role == "admin"`, altrimenti **404**.
- **Login solo admin**: gli account non-admin ricevono 403 (dopo verifica password, nessuna enumerazione).
  Brute-force: 5 tentativi falliti = blocco 15 min. Cookie `session_token`: Secure, HttpOnly, SameSite=Lax.
- Verifica anonima (curl) su tutte le 443 rotte / 529 combinazioni metodo×path: **0 rotte fuori lista**
  rispondono 200/422/500 (solo 18 combinazioni pubbliche consentite).


## 9. STADIO 2B — nuovi flussi (giugno 2026)
- **Avatar di Sitor**: il volto di Sitor è una **rappresentazione sintetica del titolare del sito** (Michele)
  trasformata in avatar IA. Nessuna voce/video imita Michele: la voce è quella sintetica del dispositivo.
- **"Com'è venuto?" (analisi foto, `POST /sitor/photo`)**: attiva solo con l'interruttore `FEATURE_PHOTO_DIAG`.
  La foto è **ridotta nel browser a max 1024px e ricodificata in JPEG** (toglie l'EXIF), inviata al servizio IA
  (Anthropic Claude, vision) SOLO dopo consenso esplicito, usata per l'analisi e **subito scartata**:
  NON viene scritta su disco né nel database. Limite 3 foto/giorno per dispositivo (contatore `vision_calls`).
- **Stato ricette**: `recipe_extras.status` (sitor_draft / reviewed / tested) — solo etichette, nessun dato utente.
- **Bozza da Sitor (admin)**: genera una ricetta NASCOSTA (hidden_public) da rivedere; nessun dato utente.
- **Test del mese (`experiments`)**: voti **anonimi**, il documento del voto contiene SOLO le scelte a tocchi
  e il giorno — nessun IP, nessun identificativo. L'hash dispositivo serve solo al limite (un voto) e NON è
  salvato col voto. Risultati mostrati solo con ≥30 voti. Nessuna chiamata IA nel percorso pubblico del voto.
  (STADIO Q4) Il parametro `reveal` è stato RIMOSSO: i risultati dell'esperimento aperto arrivano SOLO nella
  risposta al proprio voto (decisione lato server), o nell'archivio dei test chiusi con ≥30 voti.
- **Traduttore farine (`flour_types`)** e **Calendario del pane (`bread_calendar`)**: solo contenuti redazionali
  (bozze approvate da Michele). Nessun dato personale. La data di Pasqua è calcolata localmente (algoritmo di Gauss).
- **Contenuti personali sul dispositivo (localStorage)**: diario, "La mia cucina", correzione forno, piano
  settimanale, mensola, promemoria `.ics` (generati nel browser), cache offline, voto del Test del mese.
  Nessun account, nessuna registrazione, nessun contenuto degli utenti pubblicato sul sito.
- **Rotte pubbliche aggiunte**: GET `experiments`, `flour-types`, `bread-calendar`; POST `sitor/photo`,
  `experiments/vote/{slug}`. Tutte le rotte admin del 2B (draft-recipe, admin/experiments, PUT su
  experiments/flour-types/bread-calendar) restano negate (404) agli anonimi.

## 10. STADIO Y — "Crea il tuo lievito" (COMANDO 5A, giugno 2026)
- Guida per creare licoli/lievito madre di grano e Sauerteig di segale DA ZERO, percorso a giorni.
- **Tutto sul dispositivo (localStorage)**: giorni completati (`mikilab_lievito_<variante>`), promemoria `.ics`
  generati nel browser (un evento al giorno con allarme). Nessun dato lascia il dispositivo.
- **"Come va?"** a tocchi: causa/rimedio statici, senza IA. "Chiedi a Sitor" apre la chat pubblica (nessun
  salvataggio sul server). Etichetta "Bozza di Sitor: da verificare da Michele".
- **Nessuna nuova rotta pubblica**: la pagina riusa la chat esistente e il generatore `.ics` lato browser.


## STADIO 2 — Stampa/PDF e Condivisione (20 settembre 2026)
- **Stampa / PDF ricetta**: genera lato browser una scheda dedicata (logo MikiLab, nome, dosi, procedimento,
  temperature/tempi, allergeni, riga di copyright) tramite `window.print()` + `@media print`. Nessun dato inviato al server.
- **Condividi**: crea nel browser (canvas 1080x1350) un'immagine con logo MikiLab, nome, tempo/difficoltà e il
  link a mikilab.de (senza dosi né procedimento), poi `navigator.share` o download. Tutto sul dispositivo, nessun invio.
- Nessuna modifica alla Privacy necessaria: le funzioni non raccolgono né trasmettono dati personali.

## 13. V84 — strumenti locali (segreto del 16 ottobre, banco delle prove, il mio forno)
- **Il forno si accende** (`LancioSegreto.jsx`): conto alla rovescia calcolato nel browser. `localStorage`: `mikilab_forno_trovato` (chi ha trovato il segreto), `mikilab_forno_banner_chiuso`. Il promemoria è un file `.ics` creato in locale (Blob). Condivisione via `navigator.share` o clipboard. Nessuna chiamata al server, nessun contatore.
- **Il banco delle prove** (`BancoProve.jsx`): nessun dato salvato né inviato; "Chiedi a Sitor" precompila la chat con il testo scelto (stesso flusso della chat pubblica).
- **Il mio forno** (`MioForno.jsx`): foto (ridotte nel browser), voto e note salvati SOLO in IndexedDB (`mikilab-offline`, chiave `mioforno`), mai inviati. "Esporta" crea un `.json` locale. "Chiedi a Sitor" invia alla chat solo nome ricetta, voto e nota scritti dall'utente: MAI la foto.
- Nessun cookie nuovo, nessuna statistica, nessun servizio esterno.
## 14. V85 — lievito madre, mappa del forno, primo giro, condimenti
- **Il mio lievito madre** (`MioLievito.jsx`): nome, data di nascita, tipo, rinfreschi, traguardi e "fratelli" (solo nomi scritti dall'utente) in `localStorage` (`mikilab_lievito_figlio`). Certificato di nascita generato nel browser (canvas) e condiviso via `navigator.share` o download. Promemoria compleanno come `.ics` locale. "Chiedi a Sitor" invia alla chat solo il testo della visita di controllo scelto dall'utente.
- **La mappa del tuo forno** (`MappaForno.jsx`): 9 valori chiaro/giusto/scuro in `localStorage` (`mikilab_oven_map`); può impostare `mikilab_oven_adj` (±10 °C). Se «Sitor ricorda la mia cucina» è attivo, nella chat entra UNA riga di testo (es. "scalda di più dietro"), come già per forno/attrezzi.
- **Il primo giro con Sitor** (`PrimoGiro.jsx`): `localStorage` `mikilab_giro_visto`; **Modo grande**: `mikilab_modo_grande` (solo una classe CSS). Nessun invio.
- **Sopra la focaccia**: testi statici al posto dei sughi da pasta. Nessuna IA, nessuna rete.
- Nessun cookie nuovo, nessuna statistica, nessun servizio esterno.

## 15. V86 — il pane parla, sveglia, pane del paese, lievito che viaggia, senza bilancia, modo notte, cura del lievito
- **Il pane parla** (`AscoltaCrosta.jsx`): microfono acceso SOLO dopo un tocco, audio analizzato in tempo reale nel browser (Web Audio API), MAI registrato né inviato; si spegne uscendo dalla pagina. Nessun dato salvato.
- **La sveglia del panettiere** (`SvegliaPanettiere.jsx`): legge il corso già pubblico (`/recipes/{id}/course-v2`), calcola nel browser, `.ics` locale. Nessun dato inviato.
- **Il pane del mio paese** (`PaneDelPaese.jsx`): regione scelta in `localStorage` (`mikilab_paese`); abbinamento per parole chiave nel nome della ricetta. Testi regionali: bozze di Sitor (IA).
- **Il lievito viaggia** (in `MioLievito.jsx`): QR/link `mikilab.de/?lievito=…` contenente SOLO nome, data di nascita e tipo del lievito (nessun dato personale); generato nel browser (libreria `qrcode`). Chi lo apre crea il "figlio" nel proprio telefono.
- **Pane senza bilancia** (`SenzaBilancia.jsx`): tabella statica, nessun dato salvato.
- **Curare il lievito madre** (`CuraLievito.jsx`): guida statica, bozza di Sitor (IA).
- **Modo notte** (`lib/notte.js`, `tts.js`): `localStorage` `mikilab_modo_notte`; abbassa il volume della voce sintetica del dispositivo.
- Nessun cookie nuovo, nessuna statistica, nessun servizio esterno.
## 16. V87 — indirizzi delle ricette, festa del 16 ottobre, volantino
- **Indirizzi delle ricette** (`lib/recipeSeo.js`): quando si apre una scheda l'indirizzo diventa `mikilab.de/ricetta/<id>/<nome>` (solo lato client, `history.replaceState`), il titolo e i meta Open Graph mostrano nome e foto della ricetta, e un blocco JSON-LD schema.org/Recipe (nome, foto, tempi, ingredienti base, autore "Michele (MikiLab)") aiuta Google. Nessun dato personale, nessuna richiesta nuova.
- **Sitemap** (`public/sitemap.xml`): elenca la Home, Impressum, Datenschutz, il volantino e le ricette pubbliche.
- **Festa del 16 ottobre** (`FestaLancio.jsx`): il nome scritto per il certificato NON viene salvato né inviato (vive solo nello stato della pagina); il certificato è un'immagine creata nel browser. `localStorage` `mikilab_festa_vista`. La voce di benvenuto è la voce sintetica del dispositivo (già dichiarata).
- **Volantino** (`Volantino.jsx`): QR generato nel browser che porta solo a mikilab.de.
- Nessun cookie nuovo, nessuna statistica, nessun servizio esterno.
## 17. V88 — La tua bottega
- **La tua bottega** (`LaTuaBottega.jsx`, `lib/bottega.js`): nome facoltativo in `localStorage` (`mikilab_nome`, cancellabile con un tocco dallo stesso blocco), ultima ricetta aperta (`mikilab_last_recipe`), pane della settimana scelto (`mikilab_pane_settimana`). Legge, senza scriverli, il lievito (`mikilab_lievito_figlio`), le ricette fatte (`mikilab_done`) e il quaderno del forno (IndexedDB `mioforno`). Il pane della settimana è calcolato dal numero della settimana: nessun server. Nulla viene inviato; il nome NON entra nella chat di Sitor.
## 18. V89 — Da Miglionico a Stoccarda
- **Dedica** (`Dedica.jsx`, `mikilab.de/miglionico`): pagina statica con il testo di Michele. Nessun dato raccolto. I nomi eventualmente elencati sono inseriti da Michele nel codice (persone che ha scelto di ringraziare); nessun dato di visitatori.
## 19. V90 — Il gusto di giocare (festa, medaglie, sorprendimi, Sitor dice)
- **Medaglie** (`lib/medaglie.js`, `LeMieMedaglie.jsx`): 18 traguardi salvati SOLO in `localStorage` (`mikilab_medaglie`); nessuna classifica, nessun invio, nessun confronto tra persone. "Fornaio di notte" guarda solo l'ora del dispositivo.
- **Festa** (`Festa.jsx`): animazione locale (farina) quando si segna un pane come fatto o si prende una medaglia. Nessun suono (il sito resta muto per scelta), nessun dato.
- **Sorprendimi** (`Sorprendimi.jsx`): scelta casuale tra le ricette già pubbliche. **Sitor dice** (`SitorDice.jsx`): frasi statiche, bozze di Sitor (IA).
- Nessun cookie nuovo, nessuna statistica, nessun servizio esterno.
## 20. V91 — L'etichetta MikiLab
- **Etichetta** (`EtichettaMikiLab.jsx`): valori calcolati nel browser dai dati della ricetta (ore di lievitazione, tipo di lievito, sale e grassi per 100 g di farina, zuccheri, cereali integrali). Solo fatti sul procedimento; nessun claim salutistico o nutrizionale (Reg. UE 1924/2006), con avvertenza esplicita "non è un'etichetta nutrizionale né un consiglio medico". Nessun dato raccolto.
## 21. V92 — L'Officina di Sitor (13 attrezzi)
- **Tutto nel browser**: ogni attrezzo (`OfficinaSitor.jsx`, `StrumentiRicetta.jsx`, `components/officina/*`, `lib/sitorTools.js`) calcola in locale a partire dai dati della ricetta già caricata. Nessuna chiamata di rete aggiuntiva, nessun dato inviato al server o a terzi, nessun tracciamento.
- **L'occhio di Sitor**: la foto scelta dall'utente è disegnata su un canvas e letta pixel per pixel nel dispositivo; non viene caricata, salvata né inviata. Il risultato è un'indicazione sul colore della crosta e sull'apertura della mollica, non un giudizio di qualità o sicurezza alimentare.
- **Dati salvati solo in localStorage del dispositivo** (cancellabili dall'utente svuotando i dati del sito): prezzi degli ingredienti e del kWh (`mikilab_prezzi`, `mikilab_prezzo_kwh`), letture del righello (`mikilab_righello_<id>`, 24 h), misure dello stampo (`mikilab_stampo`), nome per la cartolina (`mikilab_cartolina_nome`). Nessun dato personale obbligatorio; il nome sulla cartolina è facoltativo e scelto dall'utente.
- **Cartolina e bigliettino**: la lista "Contiene" è dedotta dagli ingredienti della ricetta (cereali con glutine, uova, latte, frutta a guscio, sesamo, soia, senape, sedano, lupini, arachidi) come promemoria per chi regala pane fatto in casa; non sostituisce l'etichettatura obbligatoria per la vendita (Reg. UE 1169/2011); il bigliettino stesso invita a controllare le etichette degli ingredienti usati.
- **Il pane in agenda**: il file .ics è generato nel browser e consegnato all'app calendario dell'utente; nessun calendario viene letto.
- **Quanto ti costa**: stime economiche a scopo informativo, basate su prezzi inseriti dall'utente; nessuna raccolta.
- **Pronto soccorso, Lievitazione a casa tua, Acqua giusta, Disegna il taglio, Metti a confronto**: contenuti tecnici di panificazione; nessun claim salutistico o nutrizionale. Le dosi delle ricette non vengono mai modificate.
## 22. V93 — Il laboratorio, il primo pane, la bottega risponde, voce gratis
- **Voce**: di serie parla la sintesi vocale del dispositivo (gratuita, nessuna richiesta al server). La voce del server (OpenAI/ElevenLabs, a pagamento) è disattivata di default e si accende solo dall'admin (`FEATURE_VOICE_SERVER`, pagina Costi); il server la rifiuta (424) finché è spenta. La traduzione automatica prima della voce avviene solo su richiesta esplicita (`translate`) e con il modello economico.
- **La bottega risponde** (`lib/bottega.js`): le domande più comuni scritte a Sitor (termini del glossario, sintomi del pronto soccorso, dati della ricetta aperta, dove trovare le cose) ricevono una risposta calcolata nel browser dal testo già presente nel sito, senza chiamare l'IA; l'utente può sempre chiedere la risposta dell'IA con un tocco. Nessun dato inviato per queste risposte.
- **Il laboratorio** (`Laboratorio.jsx`, `components/laboratorio/*`): foglio di produzione, programmazione a freddo, conversioni, carico del forno: calcoli nel browser dalle ricette del sito; impostazioni salvate solo in localStorage (`mikilab_lab_*`); file .ics generato localmente. Nessun dato inviato.
- **Il tuo primo pane in 7 giorni** (`PrimoPane.jsx`): percorso didattico; i giorni fatti restano in localStorage (`mikilab_primopane`). **Le parole della ricetta** e **Prima che succeda**: testi tecnici, nessun claim salutistico.
- Cartelle `patch83`…`patch92` e `v92` rimosse dal repository (patch già applicate; non facevano parte del sito servito).
## 23. V94 — Il sommelier del pane, correzioni
- **Il sommelier del pane** (`Sommelier.jsx`, /sommelier): degustazione guidata (occhio, orecchio, naso, mano, bocca) con parole scelte dall'utente; scheda, verdetto tecnico e abbinamenti generati nel browser; schede salvate solo in localStorage (`mikilab_sommelier`); condivisione come testo tramite il menu del telefono. Nessun dato inviato, nessun claim salutistico.
- Correzione: il bottone "Miglionico" nella scheda Basilicata di "Il pane del mio paese" apriva una pagina inesistente; ora apre la dedica. Sitemap: aggiunte /laboratorio, /primopane, /sommelier. Cartelle `patch93`, `patch93b`, `v93` rimosse dal repository.
## 24. V95 — Stasera ho ospiti, la carta dei pani, i cartellini del banco, l'attestato
- **Stasera ho ospiti** (`Ospiti.jsx`, /ospiti): pani del sito scalati a persona, orari a ritroso e lista della spesa, calcolati nel browser; impostazioni in localStorage (`mikilab_ospiti`); file .ics generato localmente. Nessun dato inviato.
- **La carta dei pani** (`CartaDeiPani.jsx`, /carta) e **Cartellini del banco** (`laboratorio/Cartellini.jsx`): pagine da stampare dal dispositivo; descrizioni e "contiene" dedotti dalle ricette; prezzi e note inseriti dall'utente restano in localStorage. I cartellini dichiarano di non sostituire l'etichettatura obbligatoria (Reg. UE 1169/2011). Nessun claim salutistico.
- **Attestato del fornaio di casa** (`officina/Attestato.jsx`): immagine disegnata su canvas nel dispositivo con il nome scelto dall'utente (facoltativo, localStorage `mikilab_cartolina_nome`); condivisa solo tramite il menu del telefono. Sitemap: /ospiti, /carta. Cartelle `patch94`, `v94` rimosse.
## 25. V96 — Il tuo anno da fornaio, soprannome, privacy aggiornata
- **Il tuo anno da fornaio** (`AnnoDaFornaio.jsx`, /anno): riepilogo calcolato dai soli dati locali del dispositivo (pani fatti, preferiti, medaglie, lievito, assaggi, giorni); manifesto disegnato su canvas e condiviso solo dal menu del telefono; data della prima visita in localStorage (`mikilab_prima_visita`). Nessun dato inviato.
- **Soprannome al posto del nome**: in La tua cucina, cartolina, attestato e festa del 16 ottobre il sito chiede un soprannome facoltativo (minimizzazione dei dati); resta in localStorage.
- **Datenschutzerklärung**: aggiunta la sezione 10 "Attrezzi nel browser" (IT/DE/EN): calcoli locali, foto mai inviate, file generati sul dispositivo, soprannome, voce del dispositivo e voce del server spenta di default. Cartelle `patch95`, `v95` rimosse.
## 26. V97 — La valigia della bottega, il libro di pane, pulizia
- **La valigia della bottega** (`Valigia.jsx`, /valigia): esporta in un file JSON, creato sul dispositivo e consegnato solo al menu di condivisione/salvataggio del telefono, le chiavi localStorage del sito (impostazioni, preferiti, lievito, medaglie, note, attrezzi; escluso lo sblocco admin e le cache); importa un file dello stesso tipo scelto dall'utente. Nessun server coinvolto; è l'esercizio pratico del diritto alla portabilità dei dati locali.
- **Il mio libro di pane** (`LibroDiPane.jsx`, /libro): pagina di stampa delle ricette preferite (dosi originali, procedimento), generata nel browser; soprannome facoltativo in copertina.
- Rimosse dal repository le cartelle `capacitor-plugins` (plugin nativo non usato), `patch96` e `v96`.
## 27. V98 — I miei appunti, tazze e once, da evitare
- **I miei appunti** (`officina/MieiAppunti.jsx`): stelle, date in cui la ricetta è stata fatta e testo libero dell'utente, salvati solo in localStorage (`mikilab_appunti_<id>`); inclusi nella valigia e stampati nel libro di pane. Nessun invio.
- **In tazze e once** (`officina/TazzeOnce.jsx`): conversione delle dosi con densità per ingrediente; le dosi in grammi restano quelle della ricetta.
- **Da evitare** (in Cosa posso fare adesso?): filtro locale per latte/burro, uova, frutta a guscio, sesamo, soia, zucchero, carne, dedotto dagli ingredienti della ricetta con invito a verificare le etichette; non è un'indicazione medica. Cartelle `patch97`, `v97` rimosse.
## 28. V99 — Comodità d'uso
- Nessuna funzione nuova che tratti dati: testi degli attrezzi un gradino più grandi, tabelle riorganizzate per gli schermi stretti (confronto, tazze e once, totali), card dell'Officina più larghe. In Strumenti: casella di ricerca e "usati di recente" (chiave localStorage `mikilab_recenti`, solo i nomi delle pagine aperte, nel dispositivo). Cartelle `patch98`, `v98` rimosse.
## 29. V100 — La mappa di MikiLab
- **La mappa** (`Mappa.jsx`, /mappa): pagina statica di orientamento (elenco degli attrezzi con una riga di spiegazione e collegamenti); nessun dato trattato. `MIKILAB_STORIA.md` nella radice del progetto: cronologia delle versioni. Rimosse le cartelle `patch99`, `v99` e, a fine applicazione, `patch100`: il repository non contiene più cartelle di patch.
## 30. V101 — L'almanacco del fornaio
- **Almanacco** (`Almanacco.jsx`, /oggi; card `OggiInBottega.jsx` in Home): contenuti fissi (feste, proverbi, gesti) scelti in base alla data nel browser; il "pane di oggi" è scelto tra le ricette per giorno della settimana. I timbri dei giorni di visita (`mikilab_bottega_giorni`, solo date) e il promemoria scelto (`mikilab_promemoria`) restano in localStorage; nessun invio, nessuna notifica push: il promemoria è un file .ics ricorrente che l'utente salva nel proprio calendario. Nuova medaglia "Sette giorni in bottega". Cartelle di patch rimosse a fine applicazione.
## 31. V102 — Acqua e farina: la pasta di casa
- **Sezione creata dall'IA** (`PastaDiCasa.jsx`, `lib/pastaDiCasa.js`, /pasta): dodici ricette di pasta fresca scritte da Sitor secondo la tradizione, dichiarate in pagina come create dall'IA e distinte dalle ricette di Michele. Contenuti statici nel frontend, nessun dato trattato; le dosi a persona sono calcolate nel browser; il numero di persone e gli appunti restano in localStorage. Nessun claim salutistico; gli allergeni (glutine, uova nelle tagliatelle) sono evidenti dagli ingredienti.
## 32. V103 — Il pane dei piccoli; "Le mani in pasta"
- **Il pane dei piccoli** (`PaneDeiPiccoli.jsx`, `lib/paneDeiPiccoli.js`, /piccoli): sezione scritta da Sitor (IA) e dichiarata come tale, distinta dalle ricette di Michele: impasto base, sei forme, cinque regole di sicurezza (forno solo all'adulto, niente impasto crudo, forbici a punta tonda, acqua tiepida), diploma disegnato sul dispositivo con nome o soprannome scelto dall'adulto. Nessun dato inviato; numero di bambini in localStorage. Nessuna raccolta di dati di minori: il sito non chiede né salva nulla sul server.
- La sezione della pasta cambia nome in "Le mani in pasta" (nessuna modifica di funzionamento).
## 33. V104 — I filetti d'oro, la lettera al fornaio che sarai
- Modifiche solo grafiche (CSS: striscia dorata in cima e righe sotto i titoli). **La lettera al fornaio che sarai** (nell'almanacco): testo scritto dall'utente, con la data di apertura scelta, salvato solo in localStorage (`mikilab_lettera`) e mostrato solo su quel dispositivo dal giorno scelto; nessun invio. È inclusa nella valigia come ogni altra chiave `mikilab_*`.
## 34. V105 — Sitor maestro
- Solo istruzioni al modello (prompt di sistema) e contesto della ricetta calcolato sul server dai dati già pubblici della ricetta: nessun dato nuovo raccolto, stessi limiti giornalieri, stessa cache. Nuovo interruttore admin `FEATURE_SITOR_MAESTRO` (spento di default): usa un modello più grande per la chat; il fornitore riceve gli stessi dati di prima (domanda, ricetta aperta, profilo attrezzi facoltativo).
## 35. V106 — Dati strutturati Ricetta completi
- Il blocco JSON-LD schema.org/Recipe di ogni ricetta include ora anche le istruzioni passo per passo (dal procedimento già pubblico), gli ingredienti aggiuntivi in grammi, la resa e il tempo di preparazione. Non vengono aggiunti valori nutrizionali (nessun dato di laboratorio, nessun claim), voti aggregati (non esiste un sistema di voti: inventarli violerebbe le regole di Google) né video (non ce ne sono). Nessun dato personale.
## 36. V107 — Il benvenuto, Il pane che salva
- **Benvenuto** (`BenvenutoMikiLab.jsx`, in Home): testo fisso e collegamenti; salva solo la data in cui è stato chiuso (`mikilab_benvenuto_visto`) in localStorage.
- **Il pane che salva** (`PaneCheSalva.jsx`, `lib/paneCheSalva.js`, /salva): sezione scritta da Sitor (IA), dichiarata e distinta dalle ricette di Michele; contenuti statici; la dispensa di scorta calcola nel browser (persone e giorni in localStorage `mikilab_scorta`). Avvertenze di sicurezza per il fuoco e per il bicarbonato. Nessun dato inviato, nessun claim salutistico. Rimossa di nuovo la cartella `capacitor-plugins`.
## 37. V108 — Cerca, Le collezioni, Le domande del fornaio
- **Cerca in tutto MikiLab** (`Cerca.jsx`, /cerca): ricerca locale su ricette già caricate e contenuti statici; il testo cercato resta in sessionStorage per la durata della scheda. **Le collezioni** (`Collezioni.jsx`, /collezioni): raggruppamenti calcolati dai dati delle ricette. **Le domande del fornaio** (`Domande.jsx`, /domande): risposte già presenti nel sito (glossario e pronto soccorso) con dati strutturati FAQPage (schema.org) per i motori di ricerca. Nessun dato inviato, nessuna IA, nessun claim salutistico. **Forno in °F** nell'attrezzo tazze e once.
## 38. V111 — Il pane dei piccoli: schede
- **IT:** 38. Il pane dei piccoli (/piccoli). Le cinque schede (dodici forme, la storia del pane, la notte del fornaio, il gioco del lievito, un'ora in classe) sono contenuti statici scritti da Sitor. Nel browser restano solo il numero di bambini (mikilab_piccoli), il soprannome facoltativo per il diploma (mikilab_cartolina_nome) e la medaglia «Piccolo fornaio» (mikilab_medaglie). Nulla viene inviato.
- **DE:** 38. Das Brot der Kleinen (/piccoli). Die fünf Reiter (zwölf Formen, Brotgeschichte, Nacht des Bäckers, Hefespiel, eine Stunde in der Klasse) sind statische Inhalte von Sitor. Im Browser bleiben nur die Kinderzahl (mikilab_piccoli), der optionale Spitzname für die Urkunde (mikilab_cartolina_nome) und die Medaille „Kleiner Bäcker“ (mikilab_medaglie). Nichts wird gesendet.
- **EN:** 38. Bread for little ones (/piccoli). The five tabs (twelve shapes, the story of bread, the baker's night, the yeast game, one hour in class) are static content written by Sitor. Only the number of children (mikilab_piccoli), the optional nickname for the diploma (mikilab_cartolina_nome) and the “Little baker” medal (mikilab_medaglie) stay in the browser. Nothing is sent.

## 39. V111 — MikiLab a scuola
- **IT:** 39. MikiLab a scuola (/scuola). Il quaderno della classe salva nel browser di chi insegna (localStorage, chiave mikilab_scuola) soltanto: il soprannome della classe, il numero di bambini, l'anno scolastico, il nome e la data di nascita del lievito madre della classe, le lezioni segnate come fatte, le date scelte per l'agenda, appunti liberi e la lingua scelta. Non vanno inseriti nomi di bambini. Nulla viene inviato a MikiLab o a terzi; i dati si cancellano con il tasto «Cancella il quaderno» o cancellando i dati del sito.
- **DE:** 39. MikiLab in der Schule (/scuola). Das Klassenheft speichert im Browser der Lehrkraft (localStorage, Schlüssel mikilab_scuola) nur: den Spitznamen der Klasse, die Anzahl der Kinder, das Schuljahr, Name und Geburtsdatum des Klassen-Sauerteigs, die als erledigt markierten Stunden, die gewählten Kalenderdaten, freie Notizen und die gewählte Sprache. Kindernamen dürfen nicht eingetragen werden. Nichts wird an MikiLab oder Dritte gesendet; die Daten lassen sich mit „Heft löschen“ oder durch Löschen der Website-Daten entfernen.
- **EN:** 39. MikiLab at school (/scuola). The class notebook stores in the teacher's browser (localStorage, key mikilab_scuola) only: the class nickname, the number of children, the school year, the name and birth date of the class sourdough, the lessons marked as done, the chosen calendar dates, free notes and the chosen language. Children's names must not be entered. Nothing is sent to MikiLab or to third parties; the data can be removed with "Delete the notebook" or by clearing the site data.

## 40. V127 — La calcolatrice del fornaio

- **La calcolatrice del fornaio** (`components/Calcolatrice.jsx`, `components/calcolatrice/*`, `lib/fornaio.js`; indirizzi /calcolatrice, /pizza, /rinfresco, /formule): tutti i calcoli avvengono nel browser, senza chiamate di rete. In localStorage: la formula aperta (`mikilab_calc_impasto`, `mikilab_calc_pizza`), le impostazioni del «lievito pronto» (`mikilab_calc_lievito`) e le formule salvate (`mikilab_formule`: nome scelto dall'utente e numeri, al massimo 60). Entrano nella Valigia come le altre chiavi mikilab_*.
- **Condivisione**: la formula è codificata nel link dopo il segno # (frammento). Il browser non invia il frammento al server; nessun registro, nessun tracciamento. Il file .ics del piano è creato sul dispositivo e condiviso solo col menu del telefono.
- **«Segna nel mio forno»**: nome e riassunto passano a «Il mio forno» tramite localStorage (`mikilab_mioforno_prefill`), cancellata appena letta. **«Chiedi a Sitor»**: apre la chat con il testo già scritto; parte solo se l'utente lo invia (come le altre domande a Sitor, sez. 5).
- **Scheda ricetta**: «Pezzi e peso» (`PezziPeso.jsx`) calcola la farina nel browser e usa lo stesso comando dei bottoni 250/500/750/1000; non salva nulla. **Home**: riquadro `CalcolaInHome.jsx` con un esempio calcolato nel browser.
- «Incolla una ricetta» legge il testo incollato solo nel browser, senza IA e senza invio.
- Informativa, sez. 10 aggiornata (IT/DE/EN). Mappa: corretto il testo del «Banco delle prove».
- **EN (summary):** the baker's calculator computes everything in the browser; formulas stay in localStorage (mikilab_formule); shared links carry the numbers after # (never sent to the server); no tracking.

## 41. V128 — Tutto più semplice: Comincia da qui, il percorso, Tutto MikiLab

- **Comincia da qui** (`CominciaDaQui.jsx`, `lib/piano.js`, in Home): la scelta «Sto imparando» / «So già panificare» resta in localStorage (`mikilab_skill`, come prima, e `mikilab_recipe_mode`). Per mostrare ricette sempre diverse il browser ricorda gli id delle ultime 48 ricette mostrate (`mikilab_home_visti`) e, per la durata della scheda, le quattro di questa visita (sessionStorage `mikilab_home_scelta`). Nessuna chiamata nuova: le ricette e le difficoltà arrivano dalle stesse richieste pubbliche di prima (`/api/recipes`, `/api/recipe-extras`).
- **Il percorso in sei tappe** (`PercorsoPage.jsx`, stesso `lib/piano.js`): usa le ricette segnate «fatte» (`mikilab_done`, come prima) e salva solo le tappe saltate (`mikilab_piano_salti`). Non usa più `/api/learning-path`.
- **Tutto MikiLab** (`Mappa.jsx`, /mappa): una pagina sola al posto di Strumenti e Mappa; ricorda per la durata della scheda le stanze aperte (sessionStorage `mikilab_stanza`) e, come prima Strumenti, gli ultimi attrezzi usati (`mikilab_recenti`). Le pagine senza contenuto pubblicato o spente non compaiono.
- **Chat di Sitor**: nelle informazioni già inviate insieme alla domanda (attrezzi e forno del dispositivo) ora c'è anche la tappa del percorso, se l'utente la segue, e i nomi delle ricette segnate «fatte» (al massimo 15). Nessun dato personale.
- **Rimossi**: `Strumenti.jsx`, `CalcolaInHome.jsx` (la calcolatrice resta, in «Calcoli e orari»), `BambiniInHome.jsx`, `NovitaColorate.jsx`, `VetrineReparti.jsx`: non salvavano nulla.
- Informativa, sez. 10 aggiornata (IT/DE/EN): una frase su `mikilab_home_visti` e `mikilab_piano_salti`.
- **EN (summary):** the Home page remembers, only on the device, which recipes it has already shown (last 48 ids) and, for users following the six-stage path, which stages they skipped; open rooms of «All of MikiLab» are kept in sessionStorage; nothing new is sent to the server.

## 42. V129 — La foto di Michele

- **Chi carica**: solo l'admin (Michele), dentro la scheda ricetta («La tua foto», `FotoDiMichele.jsx`). I visitatori non caricano nulla.
- **Prima dell'invio**: il browser ridimensiona la foto (lato lungo 1600 px) e la ridisegna in JPEG: così spariscono i dati nascosti del file (EXIF: posizione GPS, modello del telefono, data e ora).
- **Dove finisce**: nell'archivio immagini già esistente del sito (`POST /api/upload`, collezione `files`, servita da `/api/files/…`); l'indirizzo è salvato in `recipe_extras.photo_url` con `real_photo: true`. La collezione delle ricette non viene toccata.
- **Chi la vede**: tutti, al posto dell'immagine illustrativa; `GET /api/recipes` restituisce la foto vera come `image_url`. Sopra la foto compare «Foto di Michele» (`FotoBadge.jsx`, che legge `/api/recipe-extras` come prima).
- Nessun dato dei visitatori; nessuna modifica all'informativa.
- **EN (summary):** only the site owner can upload a real photo of a recipe; the browser resizes and re-encodes it (removing EXIF data such as GPS location) before upload; it is stored in the site's existing image archive and shown publicly with the label «Photo by Michele». No visitor data involved.

## 43. V130 — Il perché, il video di Michele, il logo nuovo per tutti

- **Il perché** (`PercheRicetta.jsx`, `lib/perche.js`): testi fissi scritti da Sitor (IA) e dichiarati come tali, mostrati sotto il procedimento quando la ricetta nomina quel passaggio. Nessun dato, nessuna chiamata.
- **Il video di Michele**: l'admin salva in `recipe_extras.video_url` un link di TikTok (il server accetta solo indirizzi `https://www.tiktok.com/…`, `vm.tiktok.com` o `m.tiktok.com`). Nella ricetta compare un semplice collegamento «Guarda Michele che la fa»: nessun video incorporato, nessuno script di TikTok nel sito. TikTok riceve dati solo se la persona tocca il collegamento e apre la sua pagina.
- **Logo**: gli indirizzi del logo e delle icone hanno ora `?v=116`, così i telefoni scaricano il logo della v116 invece di una copia vecchia. Nessun dato.
- **EN (summary):** static «why» explanations written by Sitor (AI) and labelled as such; a plain link (no embed, no TikTok script) to Michele's TikTok video for a recipe; versioned logo URLs so phones fetch the current logo.

## 44. V131 — Il miglioratore per la tua ricetta

- **La pagina** (`MiglioratorePerTe.jsx`, /miglioratore-per-te): la persona incolla una ricetta qualsiasi o scrive i grammi di farina; il testo viene letto nel browser con lo stesso lettore della calcolatrice (`leggiRicetta`) e la tabella si calcola nel browser. Il testo incollato non viene salvato (né in localStorage né altrove) e non viene inviato. Nessuna chiamata di rete nuova.
- **Le note delle ricette**: una migrazione una tantum sul database (`app_meta.v131_dose`) cambia soltanto il testo «2-4%» in «2-3%» nelle note sul miglioratore; il seed è allineato. Nessun dato personale.
- **EN (summary):** a browser-only calculator that tells anyone how much of Michele's natural improver to add to any recipe; the pasted recipe is neither stored nor sent.

## 45. V132 — TikTok dentro MikiLab, le ricette alla canapa, i controlli

- **Video di TikTok nella ricetta** (`TikTokRicetta.jsx`, `lib/tiktok.js`): il lettore ufficiale di TikTok (`https://www.tiktok.com/player/v1/<id>`) si carica in un iframe **solo dopo il tocco** su «Carica il video»; prima nessuna connessione a TikTok. Il testo accanto al bottone lo dice e rimanda alla Privacy, punto 11 (consenso: art. 6.1.a GDPR, § 25 TDDDG). Nessuno script di TikTok nella pagina.
- **I vostri video**: l'admin salva in `recipe_extras.community_videos` fino a 6 link pubblici di TikTok (url, nome utente preso dal link, data). Solo link: nessun file, nessun dato di chi guarda.
- **Link corti**: quando l'admin salva un link `vm./vt.tiktok.com`, il server segue i rimandi di TikTok (solo intestazioni) per trovare il link lungo col numero del video. È una richiesta del server verso TikTok, senza dati di utenti. `recipe_extras.video_added_at`: la data del video (per il JSON-LD VideoObject e la pagina /tiktok).
- **Fai il tuo video**: copione, didascalia e numero della ricetta si preparano nel browser; il video scelto dal telefono passa a TikTok solo con la condivisione del telefono, se la persona la usa. MikiLab non riceve il video.
- **Numeri delle ricette** (`lib/codici.js`, mikilab.de/42) e pagina **/tiktok**: dati fissi nel codice, nessun dato personale.
- **Schermo acceso** nella ricetta: Wake Lock API del browser, solo su richiesta, finché la ricetta è aperta. Nessun dato.
- **Canapa**: undici ricette nuove scritte da Sitor (IA), inserite una volta nel database (`app_meta.v132_canapa`) con stato «Bozza»; nei procedimenti di 14 ricette la parentesi del vecchio miglioratore ora nomina solo gli ingredienti che la ricetta ha. Nessun dato personale.
- **EN (summary):** TikTok's player loads only after an explicit tap (consent); admin-picked public TikTok links from other bakers; short links resolved server-side without user data; recipe numbers and a /tiktok landing page; optional screen wake lock; eleven new AI-written hemp recipes marked as drafts; «Kokosfett» translated in the Italian and English texts (text only).

## 46. V136 — «Dillo a Sitor»

- La frase («pizza sabato alle 20 per 6») si capisce nel browser con regole in italiano, tedesco e inglese: nessun invio.
- Il piano (ricetta, farina, orari dei passaggi, spesa spuntata, passaggi fatti, voto) resta nel browser: `localStorage.mikilab_piano_sitor`. Il quaderno dei voti per ricetta (ultime 5 volte: data, voto, sintomi scelti dall'elenco del Pronto soccorso): `localStorage.mikilab_diario_sitor`. Il voto aggiunge la data anche agli appunti della ricetta (`mikilab_appunti_<id>`) e alle ricette fatte (`mikilab_done`), come il bottone «L'ho fatta».
- Il file .ics dei promemoria si crea nel browser e si apre con il calendario del telefono.
- Usano l'IA solo due cose già esistenti e dichiarate: «Chiedi a Sitor (IA)» (endpoint `/sitor/plan`, la frase scritta, con il limite giornaliero) e il parere sulla foto (PhotoDiag). Nessun nuovo dato sul server.
- **EN (summary):** the sentence is parsed in the browser; plan, ticks and ratings stay in localStorage; the .ics file is made locally; only the existing, declared AI features are called on request.

## 47. V137 — Un indirizzo per ogni lingua

- Cambiano solo gli indirizzi e le intestazioni che legge Google (`<link rel="canonical">`, `hreflang`, `public/sitemap.xml`): nessun dato nuovo, nessun invio.
- La lingua si legge dal prefisso dell'indirizzo (`/it/`, `/de/`, `/en/`). Senza prefisso valgono, come prima, la scelta salvata (`localStorage.mikilab_lang`) e poi la lingua del browser. La scelta salvata si scrive alla prima visita e quando la persona usa il selettore delle lingue; aprire un link in un'altra lingua non la cambia più.
- **EN (summary):** the language now comes from the URL prefix; canonical/hreflang tags and the sitemap list every page in three languages; no new data is collected or sent; the stored language preference (`mikilab_lang`) is written only on first visit or when the user picks a language.

## 48. V142 — Accademia MikiLab, Prova della settimana, Sapori di Lucania

- **Accademia** (`/accademia`): risposte, risultati migliori e livelli superati restano nel browser, `localStorage.mikilab_accademia`; il nome sull'attestato è facoltativo e resta lì. L'attestato (immagine PNG) si disegna nel browser e si scarica o si condivide con il menu del telefono. Nessun invio al server, nessun account.
- **Prova della settimana** (`/sfida`): la ricetta e il compito si scelgono dal numero della settimana, nel browser; la scheda del fornaio resta in `localStorage.mikilab_prova_settimana`; la cartolina si disegna nel browser. Il collegamento al profilo TikTok si apre solo se la persona lo tocca.
- **Sapori di Lucania** (`/lucania`): usa solo l'elenco pubblico delle ricette, già scaricato dal sito.
- **Il Giornale del Forno** (`/giornale`, `GET /api/giornale` pubblico): notizie scritte con parole proprie, ognuna con il link alla fonte (si apre solo se la persona lo tocca, `rel="noopener noreferrer nofollow"`). Le notizie le scrive da solo il server: due volte a settimana legge i titoli pubblici di Google News (RSS) su pane, panifici, farine e grano, e Sitor (IA, stessa chiave già usata dal sito) ne sceglie e riassume quattro con parole sue, più un breve «Diario di Sitor»; nessun dato dei visitatori entra nella richiesta. In più c'è un file JSON pubblico sul Google Drive di Michele (`MikiLab_Giornale_feed.json`), che il server scarica al massimo ogni 30 minuti (nessun dato dei visitatori viene inviato a Google: la richiesta parte dal server); l'admin può aggiungerne a mano (`POST /api/giornale/import`) o nasconderle (`DELETE /api/giornale/{id}`). Collezioni nuove `giornale` e `giornale_nascoste`. Nessun dato dei visitatori.
- **Lo sfondo vivo** (grano, farina, forno, lievito; luce secondo l'ora): solo CSS nel browser. Rispetta «riduci il movimento» del telefono; si spegne con `localStorage.mikilab_sfondo = "off"`.
- **EN (summary):** academy progress, the optional certificate name and the weekly scorecard stay in localStorage; certificate and share card are drawn in the browser; the Oven Gazette is a public, admin-published news list with source links (new `giornale` collection, no visitor data); the animated background is CSS-only and honours reduced motion; no accounts, no tracking.

## 49. V143 — Il lievito di Michele, il panettone di Michele, la scheda del miglioratore

- **Il lievito madre di Michele** (`/lievito-di-michele`) e il riquadro «Il lievito madre di Michele» dentro le ricette col lievito madre: grammi e orari dei rinfreschi si calcolano nel browser dall'ora scelta; nulla viene salvato o inviato.
- **Il panettone di Michele** (`/panettone-di-michele`): pezzi, gusti e passi fatti restano nel browser, `localStorage.mikilab_panettone_michele`. «Sitor, leggi» usa la voce già esistente del sito (vedi sezioni sulla voce).
- **La scheda tecnica del miglioratore**: solo testi.
- **EN (summary):** refresh plans are computed in the browser; panettone choices and progress stay in localStorage; no new data is collected or sent.

## 50. V144 — Stile «Brace lucana», avatar col polpo, server più leggero

- **Avatar all'apertura e in Home**: solo l'immagine già pubblicata `sitor_official.webp`; nessun dato. La schermata d'apertura usa come prima `sessionStorage.mikilab_splash_shown`.
- **«Ascolta Sitor»**: la voce del dispositivo (vedi sezioni sulla voce); nessun invio al server.
- **«Passa MikiLab a un amico»**: usa la condivisione del telefono (Web Share) o copia il link negli appunti; MikiLab non vede a chi lo mandi.
- **Server**: la lista pubblica delle ricette viene tenuta in memoria per 5 minuti (uguale per tutti, senza dati personali); chi ha una sessione (admin) la riceve sempre fresca.
- **EN (summary):** visual restyle, avatar image, device voice, device share sheet; the server caches the public recipe list for 5 minutes. No new personal data is collected.

## 51. V145 — La tua attrezzatura

- **La tua attrezzatura** (`/attrezzatura`) e il riquadro «Con la tua attrezzatura» nelle ricette: gli attrezzi scelti restano nel browser (`localStorage.mikilab_my_tools`, la stessa chiave di prima); i consigli si calcolano nel browser.
- **Sitor**: quando scrivi in chat, l'elenco dei tuoi attrezzi (solo i nomi, es. «Planetaria; Forno ventilato») viene mandato insieme alla domanda, come già succedeva per «La mia cucina». Nessun altro dato.
- **EN (summary):** equipment choices stay in localStorage; only the list of equipment names is sent with a chat question so Sitor can adapt.

## 52. V147 — Home rivista, Novità dal mondo del pane

- Nessun dato nuovo. «Novità dal mondo del pane» (/novita-dal-mondo) è testo statico scritto da Sitor (IA) e dichiarato come tale.
- Tutte le ricette sono segnate «Provata da Michele» (dichiarazione di Michele, 7 dicembre 2026).
