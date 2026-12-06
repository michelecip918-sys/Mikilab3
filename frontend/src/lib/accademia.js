// V142 — L'ACCADEMIA MIKILAB. Quattro livelli per imparare l'arte bianca dentro MikiLab, da chi non sa nulla a chi
// vuole ragionare da maestro: Da zero → Apprendista → Fornaio → Maestro. Ogni livello ha le sue lezioni (pagine e
// attrezzi che MikiLab ha già) e un esame di 8 domande; con 7 risposte giuste su 8 si scarica l'attestato di MikiLab.
// L'attestato NON è un titolo professionale: lo dice chiaramente. Tutto nel browser (localStorage.mikilab_accademia).
// Domande scritte da Sitor sul metodo di Michele e sulle regole comuni del mestiere; numeri controllati.

const T = (it, de, en) => ({ it, de, en });
const Q = (q, o, a, why) => ({ q, o, a, why });

export const LIVELLI = [
  {
    k: "zero", n: 0, icon: "🌱",
    t: T("Da zero", "Von null", "From zero"),
    s: T("Per chi non ha mai fatto il pane. Si parte da qui, senza paura.", "Für alle, die noch nie Brot gebacken haben. Hier geht's los, ohne Angst.", "For anyone who has never baked bread. Start here, no fear."),
    lezioni: [
      { r: "primopane", t: T("Il tuo primo pane in 7 giorni", "Dein erstes Brot in 7 Tagen", "Your first bread in 7 days") },
      { r: "inizia", t: T("Prima di iniziare: cosa serve in cucina", "Bevor du anfängst: was du brauchst", "Before you start: what you need") },
      { r: "bilancia", t: T("Il pane senza bilancia", "Brot ohne Waage", "Bread without scales") },
      { r: "percorso", t: T("Il percorso in sei tappe", "Der Weg in sechs Etappen", "The six-step path") },
    ],
    esame: [
      Q(T("Per fare il pane più semplice ti servono…", "Für das einfachste Brot brauchst du…", "For the simplest bread you need…"),
        [T("Farina, acqua, sale e lievito", "Mehl, Wasser, Salz und Hefe", "Flour, water, salt and yeast"), T("Farina, latte e zucchero", "Mehl, Milch und Zucker", "Flour, milk and sugar"), T("Solo farina e uova", "Nur Mehl und Eier", "Just flour and eggs")], 0,
        T("Il pane vero nasce da quattro cose: farina, acqua, sale e un lievito. Il resto è un di più.", "Echtes Brot entsteht aus vier Dingen: Mehl, Wasser, Salz und Triebmittel. Der Rest ist Zugabe.", "Real bread comes from four things: flour, water, salt and a leavening. Everything else is extra.")),
      Q(T("Perché l'impasto va lasciato riposare coperto?", "Warum muss der Teig abgedeckt ruhen?", "Why should the dough rest covered?"),
        [T("Per non far seccare la superficie mentre lievita", "Damit die Oberfläche beim Gehen nicht austrocknet", "So the surface doesn't dry out while it rises"), T("Perché la luce lo rovina", "Weil Licht ihn verdirbt", "Because light spoils it"), T("Non serve coprirlo", "Abdecken ist unnötig", "Covering isn't needed")], 0,
        T("Scoperto fa la crosticina: poi non si allarga e in forno si strappa.", "Offen bildet sich eine Haut: dann dehnt er sich nicht und reißt im Ofen.", "Uncovered it forms a skin: it won't stretch and tears in the oven.")),
      Q(T("Il sale va messo…", "Das Salz kommt…", "Salt goes in…"),
        [T("Pesato, circa 2 g ogni 100 g di farina", "Abgewogen, etwa 2 g pro 100 g Mehl", "Weighed, about 2 g per 100 g of flour"), T("A occhio, una manciata", "Nach Gefühl, eine Handvoll", "By eye, a handful"), T("Mai, il pane non ne ha bisogno", "Nie, Brot braucht keins", "Never, bread doesn't need it")], 0,
        T("Il 2% sulla farina dà sapore e rinforza l'impasto. A occhio si sbaglia facilmente.", "2 % aufs Mehl gibt Geschmack und stärkt den Teig. Nach Gefühl liegt man leicht daneben.", "2% of the flour gives flavour and strengthens the dough. By eye it's easy to get wrong.")),
      Q(T("Come capisci che l'impasto è lievitato abbastanza?", "Woran erkennst du, dass der Teig genug gegangen ist?", "How do you know the dough has risen enough?"),
        [T("È cresciuto e, premuto col dito, torna su piano", "Er ist gewachsen und kommt nach Fingerdruck langsam zurück", "It has grown and springs back slowly when pressed"), T("Quando è passata esattamente un'ora", "Wenn genau eine Stunde vorbei ist", "When exactly one hour has passed"), T("Quando diventa duro", "Wenn er hart wird", "When it gets hard")], 0,
        T("Il tempo cambia con la temperatura della cucina: conta come si presenta l'impasto, non l'orologio.", "Die Zeit hängt von der Küchentemperatur ab: es zählt der Teig, nicht die Uhr.", "Time depends on your kitchen's temperature: watch the dough, not the clock.")),
      Q(T("Perché si accende il forno molto prima di infornare?", "Warum heizt man den Ofen lange vorher an?", "Why heat the oven well before baking?"),
        [T("Perché il pane ha bisogno subito di tanto calore per crescere", "Weil Brot sofort viel Hitze zum Aufgehen braucht", "Because bread needs strong heat right away to rise"), T("Per risparmiare corrente", "Um Strom zu sparen", "To save energy"), T("Non serve, si accende con il pane dentro", "Unnötig, man schaltet ihn mit dem Brot ein", "No need, switch it on with the bread inside")], 0,
        T("Nei primi minuti il calore fa la spinta. Forno tiepido = pane basso e pallido.", "In den ersten Minuten sorgt die Hitze für den Trieb. Lauwarmer Ofen = flaches, blasses Brot.", "The first minutes of heat give the lift. A lukewarm oven means a flat, pale loaf.")),
      Q(T("Appena sfornato, il pane…", "Frisch aus dem Ofen sollte das Brot…", "Straight from the oven, bread…"),
        [T("Va lasciato raffreddare su una griglia prima di tagliarlo", "Auf einem Gitter auskühlen, bevor man es schneidet", "Should cool on a rack before slicing"), T("Va chiuso subito in un sacchetto di plastica", "Sofort in eine Plastiktüte", "Goes straight into a plastic bag"), T("Va tagliato subito, è più buono", "Sofort angeschnitten werden, so ist es besser", "Should be cut at once, it's better")], 0,
        T("Dentro sta ancora cuocendo col vapore: tagliato caldo diventa colloso, chiuso caldo si ammolla la crosta.", "Innen gart er mit Dampf weiter: heiß angeschnitten wird er klebrig, heiß verpackt weicht die Kruste auf.", "It's still cooking inside with steam: cut hot it turns gummy, bagged hot the crust goes soft.")),
      Q(T("Hai le mani appiccicose di impasto. Cosa fai?", "Deine Hände kleben am Teig. Was tust du?", "Your hands are sticky with dough. What do you do?"),
        [T("Le bagni appena con un po' d'acqua e lavori veloce", "Leicht mit Wasser befeuchten und zügig arbeiten", "Wet them lightly and work quickly"), T("Aggiungo tanta farina all'impasto", "Viel Mehl in den Teig geben", "Add lots of flour to the dough"), T("Butto via tutto", "Alles wegwerfen", "Throw it all away")], 0,
        T("Troppa farina cambia la ricetta e fa un pane secco. Mani umide e gesti decisi.", "Zu viel Mehl verändert das Rezept und macht das Brot trocken. Feuchte Hände, entschlossene Griffe.", "Too much flour changes the recipe and dries the bread. Damp hands, confident moves.")),
      Q(T("Il pane è venuto basso e pesante. La causa più comune è…", "Das Brot ist flach und schwer. Die häufigste Ursache ist…", "The bread came out flat and heavy. The most common cause is…"),
        [T("Ha lievitato troppo poco (o il lievito era vecchio)", "Er ist zu wenig gegangen (oder die Hefe war alt)", "It didn't rise enough (or the yeast was old)"), T("C'era troppo poco sale", "Zu wenig Salz", "Too little salt"), T("Il forno era troppo pulito", "Der Ofen war zu sauber", "The oven was too clean")], 0,
        T("Quasi sempre è la lievitazione. Nel Pronto soccorso di MikiLab trovi tutti i sintomi.", "Fast immer ist es die Gare. In der Ersten Hilfe von MikiLab findest du alle Symptome.", "It's almost always the rise. MikiLab's dough first aid lists every symptom.")),
    ],
  },
  {
    k: "apprendista", n: 1, icon: "🥖",
    t: T("Apprendista", "Lehrling", "Apprentice"),
    s: T("Le basi del mestiere: farine, acqua, sale, tempi e forno.", "Die Grundlagen: Mehl, Wasser, Salz, Zeiten und Ofen.", "The basics: flours, water, salt, timing and oven."),
    lezioni: [
      { r: "farine", t: T("Le farine e la forza (W)", "Die Mehle und ihre Stärke (W)", "Flours and strength (W)") },
      { r: "tecniche", t: T("Le tecniche: pieghe, forme, tagli", "Die Techniken: Falten, Formen, Einschnitte", "Techniques: folds, shaping, scoring") },
      { r: "ricette-cat:pane", t: T("Le ricette di pane provate da Michele", "Micheles erprobte Brotrezepte", "Michele's tested bread recipes") },
      { r: "domande", t: T("Le domande del fornaio", "Die Fragen des Bäckers", "The baker's questions") },
    ],
    esame: [
      Q(T("1000 g di farina e 650 g di acqua: che idratazione è?", "1000 g Mehl und 650 g Wasser: welche Hydration?", "1000 g flour and 650 g water: what hydration?"),
        [T("65%", "65 %", "65%"), T("35%", "35 %", "35%"), T("6,5%", "6,5 %", "6.5%")], 0,
        T("Idratazione = acqua ÷ farina × 100. 650 ÷ 1000 × 100 = 65%.", "Hydration = Wasser ÷ Mehl × 100. 650 ÷ 1000 × 100 = 65 %.", "Hydration = water ÷ flour × 100. 650 ÷ 1000 × 100 = 65%.")),
      Q(T("Cosa indica la «W» di una farina?", "Was gibt das «W» eines Mehls an?", "What does a flour's «W» tell you?"),
        [T("La forza: quanto regge lavorazioni e lievitazioni lunghe", "Die Stärke: wie viel Kneten und lange Gare es aushält", "Its strength: how well it handles working and long rises"), T("Il colore della farina", "Die Farbe des Mehls", "The flour's colour"), T("Quanta crusca contiene", "Wie viel Kleie es enthält", "How much bran it contains")], 0,
        T("W alta (300 e più) = farina forte, adatta a biga, lievito madre e grandi lievitati.", "Hohes W (300 und mehr) = starkes Mehl, für Biga, Sauerteig und große Hefeteige.", "High W (300+) = strong flour, for biga, sourdough and enriched doughs.")),
      Q(T("A cosa serve l'autolisi?", "Wozu dient die Autolyse?", "What is autolysis for?"),
        [T("Farina e acqua riposano prima: il glutine si forma da solo e l'impasto si allunga meglio", "Mehl und Wasser ruhen vorher: das Gluten bildet sich von selbst, der Teig wird dehnbarer", "Flour and water rest first: gluten forms on its own and the dough stretches better"), T("A far fermentare il sale", "Das Salz gären lassen", "To ferment the salt"), T("A raffreddare l'impasto", "Den Teig abkühlen", "To cool the dough")], 0,
        T("Venti-sessanta minuti di riposo prima di lievito e sale: meno impastamento, più estensibilità.", "20–60 Minuten Ruhe vor Hefe und Salz: weniger Kneten, mehr Dehnbarkeit.", "20–60 minutes' rest before yeast and salt: less kneading, more extensibility.")),
      Q(T("Le pieghe (stretch and fold) durante la puntata servono a…", "Die Falten (Dehnen und Falten) während der Stockgare dienen…", "Stretch and folds during bulk fermentation are for…"),
        [T("Rinforzare la maglia glutinica e dare forma all'impasto", "Das Glutennetz zu stärken und dem Teig Spannung zu geben", "Strengthening the gluten network and giving the dough structure"), T("Togliere tutta l'aria", "Alle Luft herauszudrücken", "Removing all the air"), T("Far sciogliere il sale", "Das Salz aufzulösen", "Dissolving the salt")], 0,
        T("Con impasti molto idratati le pieghe sostituiscono buona parte dell'impastamento.", "Bei sehr weichen Teigen ersetzen die Falten einen Großteil des Knetens.", "With wet doughs, folds replace much of the kneading.")),
      Q(T("Perché si dà vapore all'inizio della cottura?", "Warum gibt man zu Beginn des Backens Dampf?", "Why add steam at the start of baking?"),
        [T("La superficie resta morbida, il pane si sviluppa e la crosta viene lucida", "Die Oberfläche bleibt weich, das Brot geht auf und die Kruste glänzt", "The surface stays soft, the loaf expands and the crust shines"), T("Per cuocere più in fretta", "Um schneller zu backen", "To bake faster"), T("Per abbassare la temperatura del forno", "Um die Ofentemperatur zu senken", "To lower the oven temperature")], 0,
        T("Senza vapore la crosta si chiude subito: pane più piccolo, tagli che non si aprono, crosta opaca.", "Ohne Dampf schließt sich die Kruste sofort: kleineres Brot, Einschnitte öffnen nicht, matte Kruste.", "Without steam the crust sets at once: smaller loaf, cuts don't open, dull crust.")),
      Q(T("Un pane comune è cotto quando al cuore arriva a…", "Ein normales Brot ist durch, wenn es im Kern…", "A regular loaf is baked when its core reaches…"),
        [T("Circa 96–98 °C", "etwa 96–98 °C erreicht", "About 96–98 °C"), T("60 °C", "60 °C erreicht", "60 °C"), T("150 °C", "150 °C erreicht", "150 °C")], 0,
        T("Con la sonda non si sbaglia. (Il panettone, più ricco, si toglie a 92 °C.)", "Mit dem Thermometer liegt man richtig. (Panettone, reichhaltiger, kommt bei 92 °C raus.)", "A probe never lies. (Richer panettone comes out at 92 °C.)")),
      Q(T("Il lievito madre «si rinfresca». Cosa vuol dire?", "Der Sauerteig wird «aufgefrischt». Was heißt das?", "Sourdough gets «refreshed». What does it mean?"),
        [T("Gli si dà farina e acqua nuove per nutrirlo e rimetterlo in forza", "Man gibt ihm frisches Mehl und Wasser, um ihn zu füttern und zu stärken", "You give it fresh flour and water to feed it and bring it back to strength"), T("Lo si mette in frigo", "Man stellt ihn in den Kühlschrank", "You put it in the fridge"), T("Lo si lava con acqua", "Man wäscht ihn mit Wasser", "You wash it with water")], 0,
        T("Il metodo di Michele: rinfreschi a 26–28 °C finché è pronto (pH 4,1–4,3).", "Micheles Methode: Auffrischen bei 26–28 °C, bis er bereit ist (pH 4,1–4,3).", "Michele's method: refreshes at 26–28 °C until ready (pH 4.1–4.3).")),
      Q(T("Perché si fanno i tagli sul pane prima di infornarlo?", "Warum schneidet man das Brot vor dem Backen ein?", "Why score bread before baking?"),
        [T("Per guidare dove il pane si apre crescendo in forno", "Um zu lenken, wo das Brot beim Aufgehen im Ofen aufreißt", "To guide where the loaf opens as it rises in the oven"), T("Solo per bellezza", "Nur zur Zierde", "Only for looks"), T("Per farlo cuocere meno", "Damit es weniger backt", "So it bakes less")], 0,
        T("Senza taglio il pane si strappa dove capita. Il taglio è una valvola, e poi anche una firma.", "Ohne Schnitt reißt es irgendwo. Der Schnitt ist ein Ventil – und eine Unterschrift.", "Unscored, it tears anywhere. The cut is a valve – and a signature.")),
    ],
  },
  {
    k: "fornaio", n: 2, icon: "🔥",
    t: T("Fornaio", "Bäcker", "Baker"),
    s: T("Prefermenti, temperature, tempi lunghi e i pani della Basilicata.", "Vorteige, Temperaturen, lange Führungen und die Brote der Basilikata.", "Pre-ferments, temperatures, long fermentation and the breads of Basilicata."),
    lezioni: [
      { r: "calcolatrice", t: T("La calcolatrice del fornaio", "Der Bäckerrechner", "The baker's calculator") },
      { r: "curalievito", t: T("Curare il lievito madre", "Den Sauerteig pflegen", "Caring for sourdough") },
      { r: "miglioratore", t: T("Il miglioratore naturale di Michele", "Micheles natürlicher Backverbesserer", "Michele's natural improver") },
      { r: "lucania", t: T("I pani della Basilicata", "Die Brote der Basilikata", "The breads of Basilicata") },
    ],
    esame: [
      Q(T("La biga classica è un prefermento…", "Die klassische Biga ist ein Vorteig…", "A classic biga is a pre-ferment…"),
        [T("Asciutto: circa 45% di acqua, 1% di lievito, 16–24 ore a 16–18 °C", "Fest: etwa 45 % Wasser, 1 % Hefe, 16–24 Std. bei 16–18 °C", "Stiff: about 45% water, 1% yeast, 16–24 h at 16–18 °C"), T("Liquido: stessa acqua e farina", "Flüssig: gleich viel Wasser und Mehl", "Liquid: equal water and flour"), T("Fatto solo di farina e sale", "Nur aus Mehl und Salz", "Made only of flour and salt")], 0,
        T("La biga è asciutta e lenta: dà struttura e un profumo pulito. Quella liquida al 100% è il poolish.", "Die Biga ist fest und langsam: sie gibt Struktur und sauberes Aroma. Die flüssige mit 100 % ist der Poolish.", "Biga is stiff and slow: it gives structure and a clean aroma. The 100% liquid one is poolish.")),
      Q(T("Il poolish ha un'idratazione del…", "Der Poolish hat eine Hydration von…", "Poolish has a hydration of…"),
        [T("100%: stesso peso di acqua e farina", "100 %: gleich viel Wasser und Mehl", "100%: equal weights of water and flour"), T("45%", "45 %", "45%"), T("200%", "200 %", "200%")], 0,
        T("Nel metodo di Michele: 100 g di farina, 100 g di acqua, 0,5 g di lievito, 12–16 ore.", "In Micheles Methode: 100 g Mehl, 100 g Wasser, 0,5 g Hefe, 12–16 Stunden.", "In Michele's method: 100 g flour, 100 g water, 0.5 g yeast, 12–16 hours.")),
      Q(T("A che temperatura deve uscire un impasto di pane dall'impastatrice?", "Mit welcher Temperatur soll ein Brotteig aus der Knetmaschine kommen?", "At what temperature should bread dough leave the mixer?"),
        [T("Intorno a 24–26 °C", "Um 24–26 °C", "Around 24–26 °C"), T("Intorno a 10 °C", "Um 10 °C", "Around 10 °C"), T("Intorno a 40 °C", "Um 40 °C", "Around 40 °C")], 0,
        T("Fuori da questa fascia i tempi saltano: troppo freddo non parte, troppo caldo corre e perde gusto.", "Außerhalb davon stimmen die Zeiten nicht: zu kalt startet er nicht, zu warm rennt er und verliert Geschmack.", "Outside this range timings break: too cold won't start, too warm races and loses flavour.")),
      Q(T("Come si calcola la temperatura dell'acqua (impasto diretto, impastatrice a spirale)?", "Wie berechnet man die Wassertemperatur (direkter Teig, Spiralkneter)?", "How do you calculate water temperature (straight dough, spiral mixer)?"),
        [T("T impasto voluta × 3 − T farina − T ambiente − riscaldamento dell'impastatrice", "Gewünschte Teigtemperatur × 3 − Mehl-T − Raum-T − Knetwärme", "Target dough T × 3 − flour T − room T − mixer friction"), T("Sempre 37 °C", "Immer 37 °C", "Always 37 °C"), T("T ambiente + 10 °C", "Raum-T + 10 °C", "Room T + 10 °C")], 0,
        T("È la regola del «×3». La calcolatrice di MikiLab la fa da sola, anche col ghiaccio.", "Das ist die «×3»-Regel. Der MikiLab-Rechner macht es selbst, auch mit Eis.", "That's the «×3» rule. MikiLab's calculator does it for you, ice included.")),
      Q(T("Il Pane di Matera IGP si fa con…", "Das Pane di Matera IGP wird gemacht mit…", "Pane di Matera IGP is made with…"),
        [T("Semola rimacinata di grano duro e lievito madre", "Doppelt gemahlenem Hartweizengrieß und Sauerteig", "Re-milled durum wheat semolina and sourdough"), T("Farina 00 e lievito di birra", "Mehl Type 00 und Hefe", "Type 00 flour and baker's yeast"), T("Farina di segale", "Roggenmehl", "Rye flour")], 0,
        T("Grano duro lucano, lievito madre e la forma alta a «cornetto»: il pane che si conserva per giorni.", "Lukanischer Hartweizen, Sauerteig und die hohe «Hörnchen»-Form: ein Brot, das tagelang hält.", "Lucanian durum wheat, sourdough and the tall «horn» shape: a bread that keeps for days.")),
      Q(T("La semola rimacinata, rispetto a una farina 0…", "Doppelt gemahlener Grieß, verglichen mit Weizenmehl Type 550…", "Re-milled semolina, compared with a regular white flour…"),
        [T("Di solito assorbe più acqua", "Nimmt meist mehr Wasser auf", "Usually absorbs more water"), T("Non assorbe acqua", "Nimmt kein Wasser auf", "Absorbs no water"), T("Assorbe la metà dell'acqua", "Nimmt halb so viel Wasser auf", "Absorbs half the water")], 0,
        T("Per questo i pani di grano duro lucani hanno idratazioni alte e mollica gialla e compatta.", "Darum haben lukanische Hartweizenbrote hohe Hydration und eine gelbe, dichte Krume.", "That's why Lucanian durum breads have high hydration and a yellow, close crumb.")),
      Q(T("Il riposo in frigo (4 °C) dell'impasto serve a…", "Die Teigruhe im Kühlschrank (4 °C) dient dazu…", "Resting dough in the fridge (4 °C) is for…"),
        [T("Rallentare il lievito, sviluppare aromi e gestire gli orari", "Die Hefe zu bremsen, Aromen zu entwickeln und Zeiten zu planen", "Slowing the yeast, building flavour and managing your schedule"), T("Uccidere il lievito", "Die Hefe abzutöten", "Killing the yeast"), T("Far cuocere l'impasto", "Den Teig zu garen", "Cooking the dough")], 0,
        T("Il freddo è lo strumento del fornaio organizzato: si impasta di giorno e si inforna quando serve.", "Kälte ist das Werkzeug des organisierten Bäckers: tagsüber kneten, backen wenn nötig.", "Cold is the organised baker's tool: mix by day, bake when you need it.")),
      Q(T("L'impasto è pronto da infornare (prova del dito) quando…", "Der Teig ist ofenbereit (Fingerprobe), wenn…", "The dough is ready to bake (poke test) when…"),
        [T("La fossetta risale piano e resta un segno leggero", "Die Delle langsam zurückkommt und eine leichte Spur bleibt", "The dent springs back slowly and leaves a slight mark"), T("La fossetta resta e l'impasto si affloscia", "Die Delle bleibt und der Teig fällt zusammen", "The dent stays and the dough collapses"), T("La fossetta salta subito fuori", "Die Delle sofort zurückspringt", "The dent springs right back")], 0,
        T("Risale subito = ancora giovane. Resta e cede = è andato troppo oltre.", "Springt sofort zurück = noch jung. Bleibt und fällt = übergegangen.", "Springs straight back = underproofed. Stays and sinks = overproofed.")),
    ],
  },
  {
    k: "maestro", n: 3, icon: "👑",
    t: T("Maestro", "Meister", "Master"),
    s: T("Ragionare in percentuali, grandi lievitati, costi e diagnosi.", "In Prozenten denken, große Hefeteige, Kosten und Diagnose.", "Thinking in percentages, enriched doughs, costs and diagnosis."),
    lezioni: [
      { r: "ricette-cat:panettoni", t: T("I panettoni di MikiLab", "Die MikiLab-Panettoni", "MikiLab's panettoni") },
      { r: "rinfresco", t: T("Il lievito madre pronto all'ora giusta", "Sauerteig zur richtigen Zeit bereit", "Sourdough ready at the right time") },
      { r: "laboratorio", t: T("Il laboratorio: produzione e programmazione", "Die Backstube: Produktion und Planung", "The bakery: production and planning") },
      { r: "officina:soccorso", t: T("Il pronto soccorso dell'impasto", "Erste Hilfe für den Teig", "Dough first aid") },
    ],
    esame: [
      Q(T("Nella «percentuale del fornaio» il 100% è…", "Bei den «Bäckerprozenten» sind 100 %…", "In «baker's percentage», 100% is…"),
        [T("Il peso totale della farina", "Das Gesamtgewicht des Mehls", "The total weight of flour"), T("Il peso totale dell'impasto", "Das Gesamtgewicht des Teigs", "The total dough weight"), T("Il peso dell'acqua", "Das Gewicht des Wassers", "The weight of water")], 0,
        T("Tutto si riferisce alla farina: così una ricetta si porta da 1 kg a 50 kg senza errori.", "Alles bezieht sich aufs Mehl: so skaliert man ein Rezept fehlerfrei von 1 kg auf 50 kg.", "Everything is relative to flour: that's how a recipe scales from 1 kg to 50 kg without errors.")),
      Q(T("Ricetta con il 2% di sale: per 2500 g di farina servono…", "Rezept mit 2 % Salz: für 2500 g Mehl braucht man…", "Recipe with 2% salt: for 2500 g of flour you need…"),
        [T("50 g di sale", "50 g Salz", "50 g of salt"), T("25 g di sale", "25 g Salz", "25 g of salt"), T("250 g di sale", "250 g Salz", "250 g of salt")], 0,
        T("2500 × 2 ÷ 100 = 50 g.", "2500 × 2 ÷ 100 = 50 g.", "2500 × 2 ÷ 100 = 50 g.")),
      Q(T("Vuoi il 30% di farina prefermentata in biga, su 1000 g di farina totale. Quanta farina nella biga?", "Du willst 30 % vorvergorenes Mehl in der Biga, bei 1000 g Gesamtmehl. Wie viel Mehl in der Biga?", "You want 30% pre-fermented flour in biga, out of 1000 g total flour. How much flour in the biga?"),
        [T("300 g, e nell'impasto finale se ne aggiungono 700 g", "300 g, im Hauptteig kommen 700 g dazu", "300 g, with 700 g added in the final dough"), T("1300 g", "1300 g", "1300 g"), T("30 g", "30 g", "30 g")], 0,
        T("La farina della biga fa parte della farina totale: 300 + 700 = 1000.", "Das Biga-Mehl gehört zum Gesamtmehl: 300 + 700 = 1000.", "The biga flour is part of the total: 300 + 700 = 1000.")),
      Q(T("Perché il panettone si appende a testa in giù appena sfornato?", "Warum hängt man Panettone direkt nach dem Backen kopfüber auf?", "Why is panettone hung upside down straight out of the oven?"),
        [T("Perché caldo è troppo morbido: burro e zuccheri lo farebbero afflosciare", "Weil er heiß zu weich ist: Butter und Zucker würden ihn zusammenfallen lassen", "Because hot it's too soft: butter and sugar would make it collapse"), T("Per farlo raffreddare più in fretta e basta", "Nur damit er schneller abkühlt", "Just so it cools faster"), T("È solo tradizione", "Nur Tradition", "It's only tradition")], 0,
        T("A testa in giù per circa 12 ore la struttura si fissa e la cupola resta alta.", "Kopfüber für etwa 12 Stunden festigt sich die Struktur und die Kuppel bleibt hoch.", "Upside down for about 12 hours the structure sets and the dome stays tall.")),
      Q(T("Il colore della crosta viene soprattutto da…", "Die Krustenfarbe kommt vor allem von…", "Crust colour comes mainly from…"),
        [T("La reazione di Maillard e la caramellizzazione, ad alta temperatura", "Maillard-Reaktion und Karamellisierung bei hoher Temperatur", "The Maillard reaction and caramelisation at high heat"), T("Il colore della farina", "Der Mehlfarbe", "The colour of the flour"), T("Il vapore", "Dem Dampf", "The steam")], 0,
        T("Zuccheri e proteine reagiscono in superficie: più zuccheri disponibili, crosta più scura.", "Zucker und Eiweiß reagieren an der Oberfläche: mehr verfügbarer Zucker, dunklere Kruste.", "Sugars and proteins react at the surface: more available sugar, darker crust.")),
      Q(T("Il pane a lievito madre viene troppo acido. La correzione più giusta è…", "Das Sauerteigbrot wird zu sauer. Die beste Korrektur ist…", "The sourdough bread is too sour. The best fix is…"),
        [T("Rinfreschi più ravvicinati e più caldi (26–28 °C), usando il lievito al picco", "Häufiger und wärmer auffrischen (26–28 °C), den Sauerteig auf dem Höhepunkt verwenden", "More frequent, warmer refreshes (26–28 °C), using the starter at its peak"), T("Più sale", "Mehr Salz", "More salt"), T("Cuocere più a lungo", "Länger backen", "Bake longer")], 0,
        T("Freddo e lievito vecchio spingono gli acidi acetici. Caldo e giovane = più lattico, più dolce.", "Kälte und alter Sauerteig fördern Essigsäure. Warm und jung = mehr Milchsäure, milder.", "Cold and an old starter push acetic acid. Warm and young = more lactic, milder.")),
      Q(T("Farina a 1,00 €/kg; per un pane usi 600 g di farina. Quanto costa la farina di quel pane?", "Mehl zu 1,00 €/kg; für ein Brot nimmst du 600 g Mehl. Was kostet das Mehl dieses Brotes?", "Flour at €1.00/kg; one loaf uses 600 g of flour. What does that loaf's flour cost?"),
        [T("0,60 €", "0,60 €", "€0.60"), T("6,00 €", "6,00 €", "€6.00"), T("0,06 €", "0,06 €", "€0.06")], 0,
        T("Prezzo al kg × kg usati: 1,00 × 0,6 = 0,60 €. Un maestro conosce il costo di ogni pezzo.", "Preis pro kg × verwendete kg: 1,00 × 0,6 = 0,60 €. Ein Meister kennt die Kosten jedes Stücks.", "Price per kg × kg used: 1.00 × 0.6 = €0.60. A master knows the cost of every piece.")),
      Q(T("In produzione, l'impasto esce dall'impastatrice a 30 °C invece di 25 °C. Cosa fai la volta dopo?", "In der Produktion kommt der Teig mit 30 °C statt 25 °C aus der Maschine. Was machst du beim nächsten Mal?", "In production the dough leaves the mixer at 30 °C instead of 25 °C. What do you do next time?"),
        [T("Abbasso la temperatura dell'acqua (anche con ghiaccio), secondo il calcolo", "Ich senke die Wassertemperatur (auch mit Eis) nach Berechnung", "Lower the water temperature (ice if needed), by calculation"), T("Aggiungo più lievito", "Mehr Hefe zugeben", "Add more yeast"), T("Impasto più a lungo", "Länger kneten", "Mix longer")], 0,
        T("La temperatura si governa con l'acqua. Più lievito o più impastamento la alzerebbero ancora.", "Die Temperatur steuert man übers Wasser. Mehr Hefe oder längeres Kneten würden sie weiter erhöhen.", "You control temperature with the water. More yeast or longer mixing would push it higher.")),
    ],
  },
];

export const SOGLIA = 7; // risposte giuste su 8 per l'attestato
const KEY = "mikilab_accademia";

export function leggiAccademia() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch { return {}; }
}
export function salvaEsito(k, punti) {
  try {
    const v = leggiAccademia();
    const prima = v[k] || {};
    const best = Math.max(Number(prima.best || 0), punti);
    v[k] = { best, passed: !!(prima.passed || punti >= SOGLIA), at: punti >= SOGLIA && !prima.passed ? new Date().toISOString().slice(0, 10) : (prima.at || null) };
    localStorage.setItem(KEY, JSON.stringify(v));
    return v;
  } catch { return leggiAccademia(); }
}
export function salvaNome(nome) {
  try { const v = leggiAccademia(); v._nome = String(nome || "").slice(0, 40); localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* */ }
}

// Mescola le risposte in modo stabile per domanda (la risposta giusta non è sempre la prima).
export function ordineRisposte(levelK, i, n) {
  let h = 2166136261; const s = `${levelK}:${i}:mikilab`;
  for (let j = 0; j < s.length; j += 1) { h ^= s.charCodeAt(j); h = Math.imul(h, 16777619) >>> 0; }
  const start = h % n; const verso = (h >>> 8) % 2 ? 1 : -1;
  return Array.from({ length: n }, (_, x) => (((start + verso * x) % n) + n) % n);
}
