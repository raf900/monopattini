// Contenuti della pagina Sicurezza.
// Fonti
//   Strade sicure, Canton Ticino (pagina monopattini elettrici + schede "Mobilità urbana" e
//   "Veicoli elettrici, caratteristiche tecniche e disposizioni d'uso", edizione 2021)
//   UPI/BFU, comunicato del 24.3.2026 (luci anche di giorno, 0,5 per mille, feriti e morti 2025)
//   USTRA/ASTRA (mezzi non omologati, zone pedonali)
//   Suva, "Guidare un monopattino elettrico, ma nel modo giusto" (30.9.2026): alcol sotto i 21, infortuni 2018/2024,
//   casco dimezza il rischio, cause delle cadute, requisiti all'acquisto, autonomia
// Nei testi visibili niente due punti (regola di Rafael).

export const fonti = [
  ['Strade sicure, Canton Ticino', 'https://www4.ti.ch/di/strade-sicure/mobilita-lenta/mobilita-ciclabile/meno-fatica-piu-attenzione/monopattini-elettrici'],
  ['Scheda Mobilità urbana (PDF)', 'https://www4.ti.ch/fileadmin/DI/STRADESICURE/documentazioneProgetti/dueRuote/Mobilita-urbana-def_tabella_pg1.pdf'],
  ['Scheda Veicoli elettrici (PDF)', 'https://www4.ti.ch/fileadmin/DI/STRADESICURE/documentazioneProgetti/dueRuote/veicoli_elettrici_caratteristiche_tecniche_e_disposizioni_d_uso.pdf'],
  ['Suva', 'https://www.suva.ch/it-ch/chi-siamo/articoli-e-media/articoli/guida-pratica-agli-scooter-elettrici'],
  ['UPI, Ufficio prevenzione infortuni', 'https://www.bfu.ch/it'],
  ['USTRA, Ufficio federale delle strade', 'https://www.astra.admin.ch/it/norme-per-i-veicoli-della-mobilita-lenta'],
];

// Le 4 regole da ricordare (in alto, disegnate come cartelli)
export const numeri = [
  { img: '/disegni/sicurezza/eta.webp', big: '14', small: 'anni', text: 'Prima dei 14 anni niente strada. Dai 14 ai 16 serve la licenza M.' },
  { img: '/disegni/sicurezza/velocita.webp', big: '20', small: 'km/h', text: 'Velocità massima del monopattino elettrico.' },
  { img: '/disegni/sicurezza/uno.webp', big: '1', small: 'persona', text: 'Il monopattino è per uno solo. Mai in due.' },
  { img: '/disegni/sicurezza/alcol.webp', big: '0,5', small: '‰', text: 'Limite di alcol dai 21 anni. Sotto i 21 anni zero alcol.' },
];

// Il tuo mezzo. Schede del Canton Ticino, una per mezzo.
// tone: ok (verde, non serve) · warn (arancio, consigliato) · must (rosso, obbligatorio)
export const mezzi = [
  {
    id: 'monopattino', label: 'Monopattino elettrico', cat: 'Ciclomotore leggero', speed: 20,
    voci: [
      { ico: 'age', k: 'Età', v: 'Dai 14 anni', n: 'Con licenza M o G fino ai 16' },
      { ico: 'helmet', k: 'Casco', v: 'Consigliato', n: 'Dimezza il rischio di ferite alla testa', tone: 'warn' },
      { ico: 'plate', k: 'Targa', v: 'Non serve', tone: 'ok' },
      { ico: 'one', k: 'Posti', v: '1', n: '2 solo se ha i pedali' },
      { ico: 'light', k: 'Luci', v: 'Sempre accese', n: 'Bianca davanti, rossa dietro, fisse', tone: 'must' },
      { ico: 'brake', k: 'Freni', v: '2', n: 'Uno per ruota' },
      { ico: 'bell', k: 'Campanello', v: 'Obbligatorio', tone: 'must' },
      { ico: 'power', k: 'Motore', v: 'Max 0,5 kW' },
    ],
  },
  {
    id: 'ebike', label: 'E-bike lenta', cat: 'Ciclomotore leggero', speed: 25,
    voci: [
      { ico: 'age', k: 'Età', v: 'Dai 14 anni', n: 'Con licenza M o G fino ai 16' },
      { ico: 'helmet', k: 'Casco', v: 'Consigliato', n: 'Dimezza il rischio di ferite alla testa', tone: 'warn' },
      { ico: 'plate', k: 'Targa', v: 'Non serve', tone: 'ok' },
      { ico: 'one', k: 'Posti', v: 'Max 2' },
      { ico: 'light', k: 'Luci', v: 'Sempre accese', n: 'Visibili a 100 m', tone: 'must' },
      { ico: 'brake', k: 'Freni', v: '2', n: 'Uno per ruota' },
      { ico: 'bell', k: 'Campanello', v: 'Obbligatorio', tone: 'must' },
      { ico: 'power', k: 'Motore', v: 'Max 0,5 kW' },
    ],
  },
  {
    id: 'ebikeVeloce', art: 'ebike', label: 'E-bike veloce', cat: 'Ciclomotore', speed: 45,
    voci: [
      { ico: 'age', k: 'Età', v: 'Dai 14 anni', n: 'Sempre con licenza M o G' },
      { ico: 'helmet', k: 'Casco', v: 'Obbligatorio', n: 'Da bici, norma EN 1078', tone: 'must' },
      { ico: 'plate', k: 'Targa', v: 'Obbligatoria', tone: 'must' },
      { ico: 'one', k: 'Posti', v: '1' },
      { ico: 'light', k: 'Luci', v: 'Sempre accese', n: 'Omologate, fisse', tone: 'must' },
      { ico: 'mirror', k: 'Specchietto', v: 'Obbligatorio', tone: 'must' },
      { ico: 'bell', k: 'Campanello', v: 'Obbligatorio', tone: 'must' },
      { ico: 'power', k: 'Motore', v: 'Max 1 kW' },
    ],
  },
  {
    id: 'scooter', label: 'Scooter elettrico', cat: 'Ciclomotore leggero', speed: 25,
    voci: [
      { ico: 'age', k: 'Età', v: 'Dai 14 anni', n: 'Con licenza M o G fino ai 16' },
      { ico: 'helmet', k: 'Casco', v: 'Consigliato', n: 'Dimezza il rischio di ferite alla testa', tone: 'warn' },
      { ico: 'plate', k: 'Targa', v: 'Non serve', tone: 'ok' },
      { ico: 'one', k: 'Posti', v: '1', n: '2 solo se ha i pedali' },
      { ico: 'light', k: 'Luci', v: 'Sempre accese', n: 'Bianca davanti, rossa dietro, fisse', tone: 'must' },
      { ico: 'brake', k: 'Freni', v: '2', n: 'Uno per ruota' },
      { ico: 'bell', k: 'Campanello', v: 'Obbligatorio', tone: 'must' },
      { ico: 'power', k: 'Motore', v: 'Max 0,5 kW' },
    ],
  },
  {
    id: 'hoverboard', label: 'Hoverboard e monoruota', privato: true,
    testo: 'Non sono omologati per la strada. Si possono usare solo su terreno privato, mai su strade, marciapiedi o piste ciclabili.',
  },
];

// Perché si cade (Suva)
export const cadute = [
  { ico: 'wheel', img: '/disegni/sicurezza/ruote.webp', k: 'Ruote piccole', v: 'Si incastrano in buche, binari e tombini.' },
  { ico: 'height', img: '/disegni/sicurezza/baricentro.webp', k: 'Baricentro alto', v: 'In piedi basta poco per perdere l’equilibrio.' },
  { ico: 'deck', img: '/disegni/sicurezza/pedana.webp', k: 'Pedana stretta', v: 'Meno stabilità, soprattutto in frenata.' },
  { ico: 'speed', img: '/disegni/sicurezza/reazione.webp', k: 'Velocità', v: 'Più vai veloce, meno tempo hai per reagire.' },
];

// Acquistare un monopattino, deve avere tutto questo per andare su strada (Suva, USTRA)
export const acquisto = [
  'Luci davanti e dietro',
  'Due freni indipendenti, uno ad attrito',
  'Campanello',
  'Motore solo elettrico, max 500 W',
  'Max 20 km/h',
];
// Autonomia indicativa per capacità della batteria (Suva). Quella reale di solito è un po' meno.
export const autonomia = [
  { wh: 'Meno di 200 Wh', km: '10–20 km', min: 10, max: 20 },
  { wh: '300–400 Wh', km: '20–40 km', min: 20, max: 40 },
  { wh: 'Modelli top', km: '30–60 km e oltre', min: 30, max: 60 },
];

// Dove puoi andare con il monopattino elettrico. sign = disegno in RoadSign.astro
export const cartelli = [
  { sign: 'ciclabile', name: 'Pista ciclabile', ok: true, why: 'Se c’è, devi usarla. È obbligatoria.' },
  { sign: 'divietoCiclomotori', name: 'Divieto per i ciclomotori', ok: true, why: 'Il monopattino elettrico è un ciclomotore leggero, qui può passare.' },
  { sign: 'divietoBici', name: 'Divieto per le biciclette', ok: false, why: 'Il monopattino elettrico segue le regole delle bici. Se le bici non passano, nemmeno tu.' },
  { sign: 'ciclopedonaleDiviso', name: 'Ciclabile e pedonale divisi', ok: true, why: 'Sì, ma solo nella parte con la bici.' },
  { sign: 'ciclopedonale', name: 'Ciclabile e pedonale insieme', ok: true, why: 'Sì, andando piano e lasciando spazio a chi cammina.' },
  { sign: 'pedonale', name: 'Percorso pedonale', ok: false, why: 'È solo per i pedoni. Scendi e spingi.' },
  { sign: 'pedonaleBici', name: 'Pedonale con bici permesse', ok: true, why: 'Il cartello sotto permette le bici, quindi anche il monopattino elettrico. Piano, i pedoni hanno la precedenza.' },
  { sign: 'zonaPedonale', name: 'Zona pedonale', ok: false, why: 'Vietato, a meno che un cartello sotto non permetta le bici.' },
];

// Situazioni di tutti i giorni: una cosa da fare e una da evitare
// video: vuoto finché non c'è; poi link YouTube o nome di un file in /public/video/
export const situations = [
  { title: 'Strisce pedonali', do: 'Scendi e attraversa a piedi spingendo il monopattino.', dont: 'Passare in sella pensando di avere la precedenza.', video: '' },
  { title: 'Incroci', do: 'Guarda negli occhi chi guida. Se non ti ha visto, fermati.', dont: 'Infilarti all’ultimo tra le auto ferme.', video: '' },
  { title: 'Rotonde', do: 'Stai al centro della corsia, così nessuno ti sorpassa dentro.', dont: 'Restare attaccato al bordo, dove le auto ti stringono.', video: '' },
  { title: 'Pioggia e buio', do: 'Frena prima e piano, sul bagnato serve più spazio per fermarsi.', dont: 'Frenare di colpo in curva o sulle strisce bianche bagnate.', video: '' },
  { title: 'Telefono e cuffie', do: 'Imposta il navigatore prima di partire, due mani sul manubrio.', dont: 'Scrivere o guardare il telefono mentre guidi.', video: '' },
  { title: 'Parcheggio', do: 'Rastrelliere o posteggi per bici, dritto sul cavalletto.', dont: 'Lasciarlo in mezzo al marciapiede o davanti a porte e rampe.', video: '' },
];

// Controllo prima di partire (si spunta toccando)
export const checks = [
  { ico: 'brake', k: 'Freni', v: 'Tira le leve, deve fermarsi deciso.' },
  { ico: 'tyre', k: 'Gomme', v: 'Gonfie e senza tagli.' },
  { ico: 'light', k: 'Luci', v: 'Davanti e dietro funzionano.' },
  { ico: 'steer', k: 'Sterzo', v: 'Nessun gioco nel piantone.' },
  { ico: 'battery', k: 'Batteria', v: 'Carica per tutto il giro.' },
];

// Per i genitori
export const parents = [
  'Sotto i 14 anni il monopattino elettrico non va su strada, nemmeno per un giro.',
  'Dai 14 ai 16 anni serve la licenza M. Fatela insieme, è un buon momento per ripassare le regole.',
  'Controllate che non sia stato sbloccato per andare più veloce. Nel dubbio portatelo da noi.',
];

// Quiz, answer = indice della risposta giusta
export const quiz = [
  { q: 'Da che età si può guidare un monopattino elettrico su strada?', options: ['12 anni', '14 anni', '18 anni'], answer: 1, why: 'Dai 14 anni, con la licenza M fino ai 16.' },
  { q: 'C’è il cartello blu con la bici. Dove vai?', options: ['Sulla strada, è più veloce', 'Sulla pista ciclabile', 'Dove voglio'], answer: 1, why: 'La pista ciclabile è obbligatoria per il monopattino elettrico.' },
  { q: 'Le luci si accendono…', options: ['Solo di notte', 'Sempre, anche di giorno', 'Solo se piove'], answer: 1, why: 'L’obbligo di luci vale anche di giorno.' },
  { q: 'Arrivi alle strisce pedonali. Cosa fai?', options: ['Passo veloce', 'Scendo e attraverso a piedi', 'Suono e passo'], answer: 1, why: 'Sulle strisce la precedenza è dei pedoni. Scendi e attraversa a piedi.' },
  { q: 'Hai un hoverboard. Dove lo puoi usare?', options: ['Sul marciapiede', 'Sulla pista ciclabile', 'Solo su terreno privato'], answer: 2, why: 'Hoverboard e monoruota non sono omologati per la strada.' },
  { q: 'Hai 18 anni. Quanto puoi bere prima di guidare?', options: ['Una birra', 'Fino allo 0,5 per mille', 'Niente'], answer: 2, why: 'Sotto i 21 anni vale la tolleranza zero.' },
  { q: 'Puoi portare un amico sul monopattino?', options: ['Sì, se è leggero', 'Solo per pochi metri', 'No, mai'], answer: 2, why: 'Il monopattino elettrico è per una sola persona.' },
];
