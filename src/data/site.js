import { vehicleArtPoints } from './vehicleArt.js';
// Dati dell'attività — TODO: sostituire i valori segnaposto con quelli reali.
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const chf = (n) => (n == null ? 'Prezzo su richiesta' : `CHF ${n % 1 ? n.toFixed(2) : `${n.toLocaleString('de-CH')}.–`}`);

// Shop chiuso per manutenzione: true = /shop mostra l'avviso e le altre pagine dello Shop (liste, prodotti, carrello)
// rimandano lì (301 = subito, senza attesa; il sito è statico, il browser non lo memorizza). Riaperto il 22.12.2026.
// Per chiuderlo solo sul sito vero e provarlo ancora nelle anteprime di Vercel: process.env.VERCEL_ENV !== 'preview'
export const shopChiuso = false;

export const site = {
  name: 'Monopattini.ch',
  tagline: 'Riparazione e vendita di mezzi elettrici in Ticino',
  slogan: 'Se va a batteria, lo sistemiamo.',
  phone: '+41 79 453 05 76',
  whatsapp: '41794530576', // numero dell'azienda senza "+" e spazi, per il link wa.me
  area: 'Lugano e dintorni',
  // Dove siamo: Via dei Ronchi 20, 6900 Lugano (coordinate da swisstopo)
  address: 'Via dei Ronchi 20, 6900 Lugano',
  geo: { lat: 46.015755, lon: 8.953686 },
  mapsUrl: 'https://maps.app.goo.gl/QpJhAV21RHuVgm3X7',
  email: 'info@monopattini.ch', // TODO: verificare che la casella esista
  instagram: 'monopattini.ch',
  waUsername: 'monopattini.ch', // username WhatsApp (il link apre la chat con il numero sopra)
  youtube: 'monopattinich', // canale youtube.com/@monopattinich
  hours: [
    ['Lun – Dom', '09:00 – 19:00'],
  ],
  // Descrizione breve (meta description di default e dati strutturati)
  description: 'Riparazioni di monopattini, scooter, moto, e-bike e altri mezzi elettrici in Ticino. Prezzo chiaro prima di iniziare, costi contenuti, nessun sovrapprezzo.',
  // Chi siamo: testo di Rafael (16.12.2026), usato nei dati strutturati (Layout) e come base per la pagina /chi-siamo
  // Foto della pagina /chi-siamo (file in public/chi-siamo/). null = riquadro segnaposto.
  chiSiamoFoto: {
    noi: '/chi-siamo/noi-due.jpg', // foto grande in alto, noi due
    garage: ['/chi-siamo/garage.jpg', '/chi-siamo/al-lavoro.jpg'],  // accanto alla storia, il garage e noi al lavoro
  },
  chiSiamo: [
    'Siamo due giovani adulti con un diploma in elettronica e tanta esperienza pratica, circuiti, batterie e motori sono il nostro pane quotidiano.',
    "Monopattini.ch è un'attività nuova e lo diciamo con piacere. Non abbiamo ancora un negozio fisico e per il momento facciamo le riparazioni dal nostro garage. Per i nostri clienti significa costi contenuti, nessun sovrapprezzo e tutta la voglia di lavorare bene.",
    'Facciamo qualsiasi riparazione su monopattini, scooter, moto, e-bike e altri mezzi elettrici. Ti spieghiamo cosa non va in parole semplici, ti diciamo il prezzo prima di iniziare e se troviamo un modo per farti risparmiare, te lo diciamo.',
  ],
};

// Monopattini usati — aggiungere, modificare o rimuovere voci qui.
// Tutti sono in vendita nello Shop (categoria Monopattini, pagina /shop/<slug>);
// quelli elencati in noleggio.monopattini sono anche a noleggio (/noleggia/<slug>).
//   inEvidenza  true = compare in home (sezione "Disponibili ora")
//   nascosto    true = non compare sul sito (né nelle liste né con una pagina propria)
//   famiglia    stessa struttura/telaio: in "Altri monopattini" si vedono solo quelli della stessa famiglia
//   photos      file in src/assets/ — il primo è la foto principale
//   status      'disponibile' (verde), 'arrivo' (arancione), 'noleggio' (viola, in noleggio = non disponibile), 'esaurito' (rosso)
//   seriale     numero di serie (compare sulla scheda di noleggio) — TODO: numeri reali
//   year        anno di uscita del modello; year, km e condition sono facoltativi
//   price       prezzo di vendita in CHF; null = "Prezzo su richiesta"
//   diagnosi    dati letti dal monopattino (chip, data di produzione, batteria, cicli, tempi) — campi facoltativi
//   ricambi     ricambi sostituiti o migliorati: ['Nome', prezzo] (prezzo facoltativo)
//   punteggio   valutazione da 1 a 10: { totale, batteria, freni, gomme, estetica, elettronica }
//   motore      'anteriore' | 'posteriore' (ruota con il motore); sospensioni 0/1/2; frecce true/false — filtri in Shop › Mezzi
//   velocita    velocità legale su strada (20 km/h in Svizzera); velocitaMax tra parentesi "strade private"
//   photoCredit autore e licenza della foto, se presa da internet
//   video       facoltativo: link YouTube oppure file in public/video/ (es. '/video/pro2.mp4')
//   specs       scheda tecnica [etichetta, valore] — dati del produttore, TODO: verificare
//   description, work (revisione effettuata), included — TODO: testi segnaposto
const allScooters = [
  {
    slug: 'xiaomi-essential', codice: 'S000001', nascosto: true, famiglia: 'xiaomi-classic', model: 'Xiaomi Mi Essential', photos: ['xiaomi-essential-1.webp', 'xiaomi-essential-2.webp', 'xiaomi-essential-3.webp', 'xiaomi-essential-4.webp', 'xiaomi-essential-5.webp'], status: 'disponibile',
    year: 2022, km: 70, price: 140, condition: 'Come nuovo',
    motore: 'anteriore', sospensioni: 0, frecce: false, // filtri dello Shop
    velocita: 20, velocitaMax: '40 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { chip: 'GD32E', dataBatteria: '01.11.2022', saluteBatteria: 98, cicliInteri: 8, cicliParziali: 14, tempoAcceso: '12 h 4 min', tempoGuida: '6 h 10 min' },
    specs: [
      ['Motore', '250 W'],
      ['Batteria', '36 V – 5100 mAh'],
      ['Autonomia dichiarata', '20 km'],
      ['Pneumatici', '8,5" con camera d’aria'],
      ['Freni', 'Disco posteriore + E-ABS anteriore'],
      ['Peso', '12 kg'],
      ['Carico massimo', '100 kg'],
      ['Dimensioni (aperto)', '108 × 43 × 114 cm'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
  {
    slug: 'xiaomi-1s', codice: 'S000002', famiglia: 'xiaomi-classic', model: 'Xiaomi Mi 1S', photos: ['xiaomi-1s-1.webp', 'xiaomi-1s-2.webp', 'xiaomi-1s-3.png', 'xiaomi-1s-4.png', 'xiaomi-1s-5.png', 'xiaomi-1s-6.png', 'xiaomi-1s-7.webp'], status: 'disponibile',
    year: 2020, km: 881, price: 120, condition: 'Molto buono',
    motore: 'anteriore', sospensioni: 0, frecce: false, // filtri dello Shop
    velocita: 20, velocitaMax: '45 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { chip: 'STM32F', dataBatteria: '01.04.2020', saluteBatteria: 98, cicliInteri: 50, cicliParziali: 155, tempoAcceso: '5 g 19 h 38 min', tempoGuida: '2 g 7 h 51 min' },
    specs: [
      ['Motore', '250 W'],
      ['Batteria', '36 V – 7800 mAh'],
      ['Autonomia dichiarata', '30 km'],
      ['Pneumatici', '8,5" con camera d’aria'],
      ['Freni', 'Disco posteriore + E-ABS anteriore'],
      ['Peso', '12,5 kg'],
      ['Carico massimo', '100 kg'],
      ['Dimensioni (aperto)', '108 × 43 × 114 cm'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
  {
    slug: 'xiaomi-pro', codice: 'S000003', nascosto: true, famiglia: 'xiaomi-classic', model: 'Xiaomi Mi Pro', photos: ['xiaomi-pro-1.png', 'xiaomi-pro-2.png', 'xiaomi-pro-3.png', 'xiaomi-pro-4.png', 'xiaomi-pro-5.png', 'xiaomi-pro-6.png'], status: 'disponibile',
    year: 2019, km: 1115, price: 150, condition: 'Molto buono',
    motore: 'anteriore', sospensioni: 0, frecce: false, // filtri dello Shop
    velocita: 20, velocitaMax: '45 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { chip: 'STM32F', dataBatteria: '30.05.2019', saluteBatteria: 98, cicliInteri: 55, cicliParziali: 148, tempoAcceso: '23 g 12 h 8 min', tempoGuida: '6 g 20 h 19 min' },
    specs: [
      ['Motore', '300 W'],
      ['Batteria', '36 V – 12800 mAh'],
      ['Autonomia dichiarata', '45 km'],
      ['Pneumatici', '8,5" con camera d’aria'],
      ['Freni', 'Disco posteriore + E-ABS anteriore'],
      ['Peso', '14,2 kg'],
      ['Carico massimo', '100 kg'],
      ['Dimensioni (aperto)', '113 × 43 × 118 cm'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
  {
    slug: 'xiaomi-pro-2', codice: 'S000004', famiglia: 'xiaomi-classic', model: 'Xiaomi Mi Pro 2', photos: ['xiaomi-pro-1.png', 'xiaomi-pro-2.png', 'xiaomi-pro-3.png', 'xiaomi-pro-4.png', 'xiaomi-pro-5.png', 'xiaomi-pro-6.png'], status: 'disponibile',
    year: 2021, km: 900, price: 160, condition: 'Molto buono',
    motore: 'anteriore', sospensioni: 0, frecce: false, // filtri dello Shop
    velocita: 20, velocitaMax: '45 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { chip: 'STM32F', dataBatteria: '04.10.2021', saluteBatteria: 98, cicliInteri: 92, cicliParziali: 252, tempoAcceso: '23 g 12 h 7 min', tempoGuida: '7 g 17 h 1 min' },
    specs: [
      ['Motore', '300 W (picco 600 W)'],
      ['Batteria', '36 V – 12400 mAh'],
      ['Autonomia dichiarata', '45 km'],
      ['Pneumatici', '8,5" con camera d’aria'],
      ['Freni', 'Disco posteriore + E-ABS anteriore'],
      ['Peso', '14,2 kg'],
      ['Carico massimo', '100 kg'],
      ['Dimensioni (aperto)', '113 × 43 × 118 cm'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
  {
    slug: 'xiaomi-4-pro', codice: 'S000005', inEvidenza: true, famiglia: 'xiaomi-10', model: 'Xiaomi Mi 4 Pro (2nd Gen)', photos: ['xiaomi-4-pro-1.png', 'xiaomi-4-pro-2.png', 'xiaomi-4-pro-3.png', 'xiaomi-4-pro-4.png', 'xiaomi-4-pro-5.png', 'xiaomi-4-pro-6.png', 'xiaomi-4-pro-7.png', 'xiaomi-4-pro-8.webp'], status: 'disponibile',
    year: 2025, km: 1500, price: 240, condition: 'Molto buono',
    motore: 'posteriore', sospensioni: 0, frecce: true, // filtri dello Shop
    velocita: 20, velocitaMax: '30 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { dataProduzione: '04.04.2025', dataBatteria: '02.01.2024', saluteBatteria: 98, cicliInteri: 51, tempoUtilizzo: '562 giorni' },
    specs: [
      ['Motore', '400 W (picco 1000 W)'],
      ['Batteria', '48 V – 10200 mAh'],
      ['Autonomia dichiarata', '60 km'],
      ['Pneumatici', '10" tubeless'],
      ['Freni', 'Tamburo + E-ABS'],
      ['Peso', '19 kg'],
      ['Carico massimo', '120 kg'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
  {
    slug: 'xiaomi-5', codice: 'S000006', inEvidenza: true, famiglia: 'xiaomi-10', model: 'Xiaomi Mi 5', photos: ['xiaomi-5-1.png', 'xiaomi-5-2.png', 'xiaomi-5-3.png', 'xiaomi-5-4.png', 'xiaomi-5-5.png', 'xiaomi-5-6.png'], status: 'disponibile',
    year: 2025, km: 2100, price: 300, condition: 'Come nuovo',
    motore: 'posteriore', sospensioni: 1, frecce: true, // filtri dello Shop
    velocita: 20, velocitaMax: '30 km/h', // 20 km/h = limite legale su strada; velocitaMax su strade private
    diagnosi: { dataProduzione: '11.07.2025', dataBatteria: '26.02.2025', saluteBatteria: 98, cicliInteri: 55, tempoUtilizzo: '463 giorni' },
    specs: [
      ['Motore', '350 W (picco 700 W)'],
      ['Batteria', '48 V – 10200 mAh'],
      ['Autonomia dichiarata', '60 km'],
      ['Pneumatici', '10" tubeless'],
      ['Freni', 'Tamburo + E-ABS'],
      ['Sospensioni', 'Anteriore'],
      ['Peso', '20,1 kg'],
      ['Carico massimo', '120 kg'],
      ['Dimensioni (aperto)', '114 × 57 × 128 cm'],
    ],
    // TODO: ricambi montati ['Nome', prezzo] e punteggio { totale, batteria, freni, gomme, estetica, elettronica }
    ricambi: [],
    punteggio: null,
    work: ['Controllo e regolazione freni', 'Controllo pneumatici', 'Serraggio di tutte le viti', 'Prova su strada'],
    included: ['Caricatore', '6 mesi di garanzia'],
    video: '',
  },
];

export const scooters = allScooters.filter((s) => !s.nascosto);

// "20 km/h (45 km/h strade private)"
export const speedLabel = (sc) => `${sc.velocita} km/h` + (sc.velocitaMax ? ` (${sc.velocitaMax} strade private)` : '');
export const statusLabel = { disponibile: 'Disponibile', arrivo: 'In arrivo', noleggio: 'In noleggio', esaurito: 'Non disponibile' };

// Noleggio: solo i monopattini in noleggio.monopattini (slug).
// Le pagine del noleggio non mostrano il prezzo di vendita né rimandano allo Shop.
//   corto  prezzo al giorno, fino a maxGiorni     lungo  prezzo al giorno per scaglioni [da giorni, CHF]
//   caparra  tassa di noleggio, CHF pagati subito con TWINT per riservare: restano a noi, non si scalano; il resto si paga alla consegna
export const noleggio = {
  attivo: true, // false = noleggio nascosto dal sito (menu, home, pagina Noleggio)
  monopattini: ['xiaomi-4-pro', 'xiaomi-5'],
  corto: { prezzo: 5, maxGiorni: 7 },
  lungo: { minGiorni: 8, scaglioni: [[8, 2], [14, 1.5], [61, 1]] },
  caparra: 10,
};
export const rentScooters = scooters.filter((s) => noleggio.monopattini.includes(s.slug));

// Come funziona l'acquisto (home)
export const steps = [
  { title: 'Scegli', text: 'Guarda i monopattini disponibili, confrontali e scegli quello giusto.' },
  { title: 'Scrivici', text: 'Chiedi info su WhatsApp: ti rispondiamo e fissiamo un appuntamento.' },
  { title: 'Provalo', text: 'Vieni a vederlo e a provarlo prima di decidere.' },
  { title: 'Parti', text: 'Lo ritiri e parti, con 6 mesi di garanzia.' },
];

// Monopattini di privati su tutti.ch (con il permesso dei venditori): solo card, il click apre l'annuncio su tutti.ch.
//   id     numero dell'annuncio (fine del link)   img   foto principale su tutti.ch (vuota = icona)
//   model  modello, se noto                       price CHF   loc località
//   year (anno di produzione), autonomia (km), velocita (massima, km/h), ruote (pollici): per i filtri,
//   presi dal nostro monopattino dello stesso modello ('Pro / Pro 2' = Pro, Pro 3 = Pro 2); vuoti = sconosciuti (es. Ninebot)
const tuttiBase = 'https://www.tutti.ch/it/vi/ticino/sport-e-outdoor/';
const tuttiImg = (n) => (n ? `https://c.tutti.ch/big/${n}.jpg` : '');
export const tuttiAds = [
  { id: '80568247', path: 'altri-sport/xiaomi-mi-electric-scooter-1s-ottime-condizioni', model: 'Xiaomi 1S', price: 200, loc: 'Piazzogna', year: 2020, autonomia: 30, velocita: 45, ruote: 8.5, img: tuttiImg('') },
  { id: '79677168', path: 'altri-sport/e-scooter-xiaomi-mi-essential', model: 'Xiaomi Essential', price: 150, loc: 'Mendrisio', km: 300, year: 2022, autonomia: 20, velocita: 40, ruote: 8.5, img: tuttiImg('6861996932') },
  { id: '83405614', path: 'altri-sport/2-xiaomi-scooter-mi-electric-mit-ersatzreifen-oder-einzeln', model: 'Xiaomi Essential x2', price: 300, loc: 'Minusio', year: 2022, autonomia: 20, velocita: 40, ruote: 8.5, img: tuttiImg('8878547539') },
  { id: '74857691', path: 'biciclette/e-scooter-xiaomi-monopattino-elettrico', model: 'Xiaomi Pro 2 CH', price: 220, loc: 'Vezio', year: 2021, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('7409825740') },
  { id: '82557252', path: 'altri-sport/monopattino-elettrico', model: 'Ninebot', price: 180, loc: 'Agno', img: tuttiImg('7249865252') },
  { id: '80161902', path: 'biciclette/xiaomi-pro-3', model: 'Xiaomi Pro 3', price: 300, loc: 'Besazio', year: 2021, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('3797972774') },
  { id: '82784502', path: 'altri-sport/-ottime-condizioni-usato-pochissimo', model: 'Xiaomi Pro / Pro 2', price: 190, loc: 'Lugano', year: 2019, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('6512685602') },
  { id: '82828618', path: 'altri-sport/monopattino', model: 'Xiaomi Pro / Pro 2', price: 150, loc: 'Someo', year: 2019, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('3221736365') },
  { id: '82102252', path: 'altri-sport/monopattino-elettrico', model: 'Xiaomi Pro 2', price: 350, loc: 'Pregassona', year: 2021, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('6514041617') },
  { id: '83275789', path: 'altri-sport/monopattino-elettrico', model: 'Ninebot', price: 100, loc: 'Tegna', img: tuttiImg('4174039858') },
  { id: '83311606', path: 'altri-sport/vendo-monopattino-elettrico-xiaomi', model: 'Xiaomi 4 Pro', price: 250, loc: 'Cugnasco', year: 2025, autonomia: 60, velocita: 30, ruote: 10, img: tuttiImg('5734912140') },
  { id: '83388875', path: 'altri-sport/monopattino-elettrico', model: 'Xiaomi 4 Pro', price: 150, loc: 'Lugano', year: 2025, autonomia: 60, velocita: 30, ruote: 10, img: tuttiImg('1613057560') },
  { id: '82049247', path: 'altri-sport/monopattino', model: 'Xiaomi Pro / Pro 2', price: 200, loc: 'Riva San Vitale', year: 2019, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('6517374216') },
  { id: '83617573', path: 'altri-sport/monopattino-elettrico', model: 'Xiaomi Pro 2 CH', price: 150, loc: 'Chiasso', year: 2021, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('1962220755') },
  { id: '83018665', path: 'biciclette/vendo-usato-pochissimo-monopattino-elettrico', model: 'Xiaomi Pro / Pro 2', price: 180, loc: 'Lugano', year: 2019, autonomia: 45, velocita: 45, ruote: 8.5, img: tuttiImg('6070075758') },
  { id: '83150699', path: 'altri-sport/monopattino-elettrico', model: 'Xiaomi 4 Pro', price: 170, loc: 'Lugano', year: 2025, autonomia: 60, velocita: 30, ruote: 10, img: tuttiImg('9679261797') },
].map((a) => ({ ...a, url: `${tuttiBase}${a.path}/${a.id}` }));

// Riparazioni: mezzi che ripariamo (icona = tratti SVG 24×24) e problemi più comuni per ognuno.
// Il visitatore sceglie il mezzo e i problemi, poi manda la richiesta di preventivo su WhatsApp.
// nascosto: per ora non si vede nella pagina (resta nell'elenco perché il numero nel codice riparazione R<n> è la posizione qui)
export const repairVehicles = [
  { id: 'monopattino', label: 'Monopattino', nome: 'un monopattino elettrico', tuo: 'il tuo monopattino',
    icon: '<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 18h9M6 15.6 9 4M6.5 4h5"/>' },
  { id: 'scooter', label: 'Scooter', nome: 'uno scooter elettrico', tuo: 'il tuo scooter',
    icon: '<circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M8 17.5h7.5l2-6H21M15 6h3l-.5 5.5M3 13.5h7l1.5 4"/>' },
  { id: 'moto', label: 'Moto', nome: 'una moto elettrica', tuo: 'la tua moto',
    icon: '<circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M5 16 9 9h5l3 3h2M14 9l-2 7H8M16 6h2.5"/><path d="m11 5-1.5 2.5h2L10 10"/>' },
  { id: 'hoverboard', label: 'Hoverboard', nome: 'un hoverboard', tuo: 'il tuo hoverboard', nascosto: true,
    icon: '<rect x="2" y="9" width="20" height="6" rx="3"/><circle cx="4.5" cy="17" r="2"/><circle cx="19.5" cy="17" r="2"/><path d="M9 12h6"/>' },
  { id: 'monoruota', label: 'Monoruota', nome: 'una monoruota', tuo: 'la tua monoruota', nascosto: true,
    icon: '<circle cx="12" cy="14" r="7"/><circle cx="12" cy="14" r="2"/><path d="M8 6.5 9.5 3h5L16 6.5"/>' },
  { id: 'ebike', label: 'E-bike', nome: 'una e-bike', tuo: 'la tua e-bike',
    icon: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6l3.5 7.5M9 9l3 7.5h1M8 6h3"/><path d="m16 3-1.5 2.5h2L15 8"/>' },
  { id: 'altro', label: 'Altri', nome: 'un mezzo elettrico', tuo: 'il tuo mezzo',
    icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>' },
];

// Schema delle riparazioni: le parti del mezzo, numerate sull'icona del mezzo scelto.
// L'ordine qui sotto dà la numerazione; ogni mezzo usa solo le parti che ha (vedi repairPoints).
export const repairZones = [
  { id: 'manubrio', title: 'Manubrio', text: 'Comandi, freni, display e luci.',
    parts: ['Leve dei freni', 'Acceleratore', 'Display', 'Luci e frecce', 'Manopole', 'Cablaggi'] },
  { id: 'anteriore', title: 'Ruota anteriore', text: 'Gomma, freno e, se c’è, il motore davanti.',
    parts: ['Gomma e camera d’aria', 'Forature', 'Freno (disco o tamburo)', 'Motore anteriore', 'Sospensione', 'Cuscinetti', 'Parafango'] },
  { id: 'ruota', title: 'Ruota', text: 'Gomma e motore nella ruota.',
    parts: ['Gomma e camera d’aria', 'Forature', 'Motore', 'Cuscinetti', 'Parafango'] },
  { id: 'centrale', title: 'Corpo centrale', text: 'Batteria, elettronica e telaio.',
    parts: ['Batteria', 'Centralina / controller', 'Caricatore e porta di ricarica', 'Telaio e chiusura', 'Pedana o sella', 'Cablaggi interni'] },
  { id: 'posteriore', title: 'Ruota posteriore', text: 'Gomma, freno e motore dietro.',
    parts: ['Gomma e camera d’aria', 'Forature', 'Freno (disco o tamburo)', 'Motore posteriore', 'Sospensione', 'Luce posteriore', 'Parafango'] },
];
// Per ogni mezzo: le sue parti e dove punta il numero sull'icona (coordinate 0–24 dell'icona),
// e da che parte è il davanti ('sx' o 'dx'): manubrio e ruota davanti su quel lato, corpo e ruota dietro sull'altro.
// zone (facoltativo): titolo, testo o elenco di una parte solo per quel mezzo.
export const repairPoints = {
  // monopattino, scooter, moto, hoverboard, monoruota, e-bike: disegni (scooterArt.js, vehicleArt.js), punti in coordinate dello schema 640×520
  monopattino: { fronte: 'sx', punti: vehicleArtPoints.monopattino },
  scooter: { fronte: 'sx', punti: vehicleArtPoints.scooter },
  moto: { fronte: 'sx', punti: vehicleArtPoints.moto },
  // hoverboard: niente freni né sospensioni; le due ruote sono a sinistra e a destra (zone: testi propri al posto di quelli comuni)
  hoverboard: { fronte: 'sx', punti: vehicleArtPoints.hoverboard,
    zone: {
      anteriore: { title: 'Ruota sinistra', text: 'Gomma e motore nella ruota.', parts: ['Gomma', 'Forature', 'Motore nella ruota', 'Cuscinetti', 'Parafango'] },
      posteriore: { title: 'Ruota destra', text: 'Gomma e motore nella ruota.', parts: ['Gomma', 'Forature', 'Motore nella ruota', 'Cuscinetti', 'Parafango'] },
    } },
  monoruota: { fronte: 'sx', punti: vehicleArtPoints.monoruota },
  ebike: { fronte: 'sx', punti: vehicleArtPoints.ebike },
  altro: { fronte: 'sx', punti: {} },   // nessuno schema: il cliente descrive il mezzo e il problema
};

// Come funziona una riparazione (pagina Riparazioni)
export const repairSteps = [
  { title: 'Contattaci', text: 'Scegli il mezzo e il problema e scrivici su WhatsApp.' },
  { title: 'Diagnosi', text: 'Controlliamo il mezzo e ti diamo un preventivo chiaro.' },
  { title: 'Riparazione', text: 'Ripariamo con ricambi di qualità, solo dopo il tuo ok.' },
  { title: 'Ritiro', text: 'Ti avvisiamo appena è pronto, testato e sicuro.' },
];

// Shop: ricambi per monopattini — aggiungere, modificare o rimuovere voci qui.
//   slug     identificativo unico (minuscole e trattini)
//   codice   codice articolo unico, una lettera e 6 cifre, non si riusa. Quelli dei ricambi li dà il Magazzino (SQL 038 del gestionale).
//            Gomme e camere d'aria (es. G852001) non lo hanno qui, perché dipende dalla misura scritta nel Magazzino.
//            Solo qui: monopattini S000001… (uno nuovo prende il numero dopo l'ultimo) e buoni B + importo + 01 (CHF 25 = B002501, 00 = importo libero)
//   cat      categoria (una di shopCats)
//   misura   grandezza ruota in pollici (per il filtro "Misura"); null se non c'entra
//   specs    righe mostrate sulla card: [etichetta, valore]
//   price    prezzo in CHF; null = "Prezzo su richiesta"
//   stock    pezzi in magazzino. Pezzi e prezzi veri li dà il Magazzino del gestionale (scripts/magazzino.ts, collegati con
//            parts.site_slug = slug); questi valgono solo se il gestionale non risponde
//   status   'disponibile' | 'arrivo' | 'esaurito' (come per i monopattini)
//   img      foto facoltativa, in public/shop/ (es. '/shop/gomma-10x3.jpg'); senza foto c'è il disegno
//   foto     facoltativo: più foto dello stesso ricambio, es. ['/shop/a.jpg', '/shop/b.jpg'] (la prima è quella principale)
//   gruppo   facoltativo: slug di un prodotto di shopGruppi. Nello Shop si vede una sola card per gruppo,
//            nella sua pagina /shop/<gruppo> il cliente sceglie l'opzione. Senza gruppo = prodotto a sé.
//   attr     facoltativo: valori per i filtri dello Shop › Ricambi { spessore, tipo, pastiglie }
//   opz      le opzioni di questa variante, es. { Ruota: '10"', Valvola: '45°' } (una fila di scelte per chiave)
// I monopattini (scooters, sopra) sono la prima categoria dello Shop: 'monopattini'.
export const shopCats = [
  ['monopattini', 'Monopattini'],
  ['gomme', 'Gomme'],
  ['camere', "Camere d'aria"],
  ['freni', 'Pastiglie freni'],
  ['manopole', 'Manopole'],
  ['buoni', 'Buoni regalo'],
];
// Shop: consegne tra cui il cliente sceglie, la prima è già selezionata. prezzo in CHF, una volta per ordine (0 = gratis)
// buoni: tempi e prezzi diversi se nell'ordine ci sono soltanto buoni regalo
// mezzi: tempi e prezzi diversi se nell'ordine c'è un monopattino, per ogni monopattino (i ricambi nello stesso ordine viaggiano insieme)
export const spedizioni = [
  { id: 'ritiro', nome: 'Ritiro a mano', breve: 'Ritiro a mano', tempi: 'Da noi a Lugano', prezzo: 0 },
  { id: 'normale', nome: 'Spedizione normale', breve: 'Normale', tempi: '5 giorni', prezzo: 9.9, mezzi: { prezzo: 49.9 }, buoni: { tempi: '2 giorni', prezzo: 1 } },
  { id: 'express', nome: 'Spedizione express', breve: 'Express', tempi: '24 ore', prezzo: 19.9, mezzi: { tempi: '48 ore', prezzo: 99.9 }, buoni: { prezzo: 9.9 } },
];
// tipo: 'buoni' o 'mezzi', senza tipo i valori dei ricambi
export const spedizionePer = (s, tipo) => ({ ...s, ...s[tipo] });
export const spedizionePrezzo = (s) => (s.prezzo === 0 ? 'Gratis' : `CHF ${s.prezzo.toFixed(2)}`);
// Prodotti con più varianti (gomme, camere d'aria, pastiglie): una card nello Shop, opzioni nella pagina
//   riga: nella pagina le varianti sono un elenco cliccabile, qui le colonne prima del prezzo, [nome, caratteristica]. Senza riga ci sono i pulsanti delle opzioni.
//   L'ultima voce di riga è sempre il codice articolo, uno per modello. Poi la pagina aggiunge i pezzi disponibili (non per i buoni) e il prezzo (Rafael).
//   colonne: titoli sopra l'elenco. titolo: facoltativo, nome grande della variante (senza = prima colonna)
//   nota: facoltativa, una riga sotto l'elenco
// Nome completo per carrello, ordini e messaggi: "Gomma 8.5"x2 tassellata G852001" (nella pagina il codice sta sotto il titolo)
const conTipo = (p) => (['Liscia', 'Tassellata'].includes(p.attr?.tipo) ? `${p.name} ${p.attr.tipo.toLowerCase()}` : p.name);
export const nomeCompleto = (p) => (p.cat === 'gomme' && p.codice ? `${conTipo(p)} ${p.codice}` : conTipo(p));
export const shopGruppi = [
  { slug: 'gomma', cat: 'gomme', name: 'Gomme', colonne: ['Misura', 'Codice', 'Disponibili', 'Prezzo'], titolo: (v) => conTipo(v),
    // al posto della marca c'è il codice articolo (Rafael), la marca si vede solo nel gestionale
    // la misura è quella scritta nel Magazzino (scripts/magazzino.ts), questa vale solo se il gestionale non risponde
    riga: (v) => [v.opz.Misura, v.codice ?? '—'] },
  { slug: 'camera-d-aria', cat: 'camere', name: "Camere d'aria", colonne: ['Misura', 'Valvola', 'Codice', 'Disponibili', 'Prezzo'], titolo: (v) => `Camera d'aria ${v.opz.Ruota}`, riga: (v) => [v.opz.Ruota, v.opz.Valvola, v.codice ?? '—'] },
  { slug: 'pastiglie-freno', cat: 'freni', name: 'Pastiglie freno', forma: 'quadrate', colonne: ['Forma', 'Materiale', 'Codice', 'Disponibili', 'Prezzo'], titolo: (v) => `Pastiglie ${v.opz.Forma.toLowerCase()}`, riga: (v) => [v.opz.Forma, v.opz.Materiale, v.codice], nota: 'Per freno a disco, il prezzo è per la coppia.' },
  { slug: 'manopole', cat: 'manopole', name: 'Manopole', colonne: ['Modello', 'Pezzi', 'Codice', 'Disponibili', 'Prezzo'], riga: (v) => [v.name, 'Coppia', v.codice] },   // elenco nascosto finché il modello è uno solo
  { slug: 'buono-regalo', cat: 'buoni', name: 'Buoni regalo', colonne: ['Importo', 'Dettagli', 'Codice', 'Prezzo'], titolo: (v) => v.name, riga: (v) => [v.libero ? 'Altro' : v.opz.Importo, v.libero ? `Da CHF ${v.libero.min} a ${v.libero.max}` : 'Vale per tutto', v.codice], nota: 'Per riparazioni, noleggio e Shop.' },
];
// Gli articoli nuovi NON si scrivono qui: si aggiungono nel Magazzino del gestionale accendendo "Nello Shop" (scripts/magazzino.ts).
// Compaiono da soli nella pagina della loro categoria, o in /shop/ricambio?modello=<slug> se non ne hanno una.
export const shop = [
  { slug: 'gomma-10x3', foto: ['/shop/gomma-10x3-1.webp', '/shop/gomma-10x3-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '10"x3' }, attr: { spessore: '3', tipo: 'Tassellata' }, name: 'Gomma 10"x3', misura: 10, stock: 10, specs: [['Misura', '10"x3'], ['Battistrada', 'Tassellato'], ['Disponibili', '10']], price: 20, status: 'disponibile' },
  { slug: 'gomma-10x2-5-tassellata', foto: ['/shop/gomma-10x2-5-tassellata-1.webp', '/shop/gomma-10x2-5-tassellata-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '10"x2.5' }, attr: { spessore: '2.5', tipo: 'Tassellata' }, name: 'Gomma 10"x2.5', misura: 10, stock: 5, specs: [['Misura', '10"x2.5'], ['Battistrada', 'Tassellato'], ['Disponibili', '5']], price: 20, status: 'disponibile' },
  { slug: 'gomma-10x2-5', foto: ['/shop/gomma-10x2-5-1.webp', '/shop/gomma-10x2-5-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '10"x2.5' }, attr: { spessore: '2.5', tipo: 'Liscia' }, name: 'Gomma 10"x2.5', misura: 10, stock: 5, specs: [['Misura', '10"x2.5'], ['Battistrada', 'Liscio'], ['Disponibili', '5']], price: 20, status: 'disponibile' },
  { slug: 'gomma-10x2-125-soflow', foto: ['/shop/gomma-10x2-125-soflow-1.webp', '/shop/gomma-10x2-125-soflow-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '10"x2.5' }, attr: { spessore: '2.5', tipo: 'SoFlow' }, name: 'Gomma 10"x2.5', misura: 10, stock: 1, specs: [['Misura', '10"x2.5'], ['Disponibili', '1']], price: 20, status: 'disponibile' },   // misura 10"x2.5 (Rafael), lo slug resta quello collegato al Magazzino
  { slug: 'gomma-10x2-125', foto: ['/shop/gomma-10x2-125-1.webp', '/shop/gomma-10x2-125-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '10"x2.125' }, attr: { spessore: '2.125', tipo: 'Liscia' }, name: 'Gomma 10"x2.125', misura: 10, stock: 5, specs: [['Misura', '10"x2.125'], ['Battistrada', 'Liscio'], ['Disponibili', '5']], price: 20, status: 'disponibile' },
  { slug: 'gomma-9x2-125', foto: ['/shop/gomma-9x2-125-1.webp', '/shop/gomma-9x2-125-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '9"x2.125' }, attr: { spessore: '2.125', tipo: 'Liscia' }, name: 'Gomma 9"x2.125', misura: 9, stock: 4, specs: [['Misura', '9"x2.125'], ['Battistrada', 'Liscio'], ['Disponibili', '4']], price: 17, status: 'disponibile' },
  { slug: 'gomma-8-5x2-tassellata', foto: ['/shop/gomma-8-5x2-tassellata-1.webp', '/shop/gomma-8-5x2-tassellata-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '8.5"x2' }, attr: { spessore: '2', tipo: 'Tassellata' }, name: 'Gomma 8.5"x2', misura: 8.5, stock: 4, specs: [['Misura', '8.5"x2'], ['Battistrada', 'Tassellato'], ['Disponibili', '4']], price: 15, status: 'disponibile' },
  { slug: 'gomma-8-5x2-liscia', foto: ['/shop/gomma-8-5x2-liscia-1.webp', '/shop/gomma-8-5x2-liscia-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '8.5"x2' }, attr: { spessore: '2', tipo: 'Liscia' }, name: 'Gomma 8.5"x2', misura: 8.5, stock: 4, specs: [['Misura', '8.5"x2'], ['Battistrada', 'Liscio'], ['Disponibili', '4']], price: 15, status: 'disponibile' },
  { slug: 'gomma-8-5x2-xiaomi', foto: ['/shop/gomma-8-5x2-xiaomi-1.webp', '/shop/gomma-8-5x2-xiaomi-2.webp'], cat: 'gomme', gruppo: 'gomma', opz: { Misura: '8.5"x2' }, attr: { spessore: '2', tipo: 'Xiaomi' }, name: 'Gomma 8.5"x2', misura: 8.5, stock: 2, specs: [['Misura', '8.5"x2'], ['Disponibili', '2']], price: 15, status: 'disponibile' },
  { slug: 'camera-10-45', cat: 'camere', gruppo: 'camera-d-aria', opz: { Ruota: '10"', Valvola: '45°' }, name: 'Camera d\'aria 10" valvola 45°', misura: 10, stock: 18, specs: [['Ruota', '10"'], ['Valvola', '45°'], ['Disponibili', '18']], price: 7, status: 'disponibile' },
  { slug: 'camera-10-dritta', cat: 'camere', gruppo: 'camera-d-aria', opz: { Ruota: '10"', Valvola: 'Dritta' }, name: 'Camera d\'aria 10" valvola dritta', misura: 10, stock: 5, specs: [['Ruota', '10"'], ['Valvola', 'Dritta'], ['Disponibili', '5']], price: 7, status: 'disponibile' },
  { slug: 'camera-8-5-45', cat: 'camere', gruppo: 'camera-d-aria', opz: { Ruota: '8.5"', Valvola: '45°' }, name: 'Camera d\'aria 8.5" valvola 45°', misura: 8.5, stock: 1, specs: [['Ruota', '8.5"'], ['Valvola', '45°'], ['Disponibili', '1']], price: 7, status: 'disponibile' },
  { slug: 'camera-8-5-dritta', cat: 'camere', gruppo: 'camera-d-aria', opz: { Ruota: '8.5"', Valvola: 'Dritta' }, name: 'Camera d\'aria 8.5" valvola dritta', misura: 8.5, stock: 14, specs: [['Ruota', '8.5"'], ['Valvola', 'Dritta'], ['Disponibili', '14']], price: 7, status: 'disponibile' },
  { slug: 'pastiglie-quadrate', codice: 'P000001', foto: ['/shop/pastiglie-quadrate-1.webp'], cat: 'freni', gruppo: 'pastiglie-freno', opz: { Forma: 'Quadrate', Materiale: 'Resina' }, attr: { pastiglie: 'Quadrate' }, forma: 'quadrate', name: 'Pastiglie freno quadrate in resina', misura: null, stock: 20, specs: [['Forma', 'Quadrate'], ['Materiale', 'Resina'], ['Freno', 'A disco'], ['Pezzi', 'Coppia'], ['Disponibili', '20']], price: 7, status: 'disponibile' },
  { slug: 'pastiglie-quadrate-semi-metalliche', codice: 'P000002', foto: ['/shop/pastiglie-quadrate-semi-metalliche-1.webp'], cat: 'freni', gruppo: 'pastiglie-freno', opz: { Forma: 'Quadrate', Materiale: 'Semi-metallica' }, attr: { pastiglie: 'Quadrate' }, forma: 'quadrate', name: 'Pastiglie freno quadrate semi-metalliche', misura: null, specs: [['Forma', 'Quadrate'], ['Materiale', 'Semi-metallica'], ['Freno', 'A disco'], ['Pezzi', 'Coppia']], price: 7, status: 'disponibile' },
  { slug: 'pastiglie-rotonde', codice: 'P000003', foto: ['/shop/pastiglie-rotonde-1.webp'], cat: 'freni', gruppo: 'pastiglie-freno', opz: { Forma: 'Rotonde', Materiale: 'Resina' }, attr: { pastiglie: 'Rotonde' }, forma: 'rotonde', name: 'Pastiglie freno rotonde in resina', misura: null, stock: 20, specs: [['Forma', 'Rotonde'], ['Materiale', 'Resina'], ['Freno', 'A disco'], ['Pezzi', 'Coppia'], ['Disponibili', '20']], price: 7, status: 'disponibile' },
  { slug: 'pastiglie-rotonde-semi-metalliche', codice: 'P000004', foto: ['/shop/pastiglie-rotonde-semi-metalliche-1.webp'], cat: 'freni', gruppo: 'pastiglie-freno', opz: { Forma: 'Rotonde', Materiale: 'Semi-metallica' }, attr: { pastiglie: 'Rotonde' }, forma: 'rotonde', name: 'Pastiglie freno rotonde semi-metalliche', misura: null, specs: [['Forma', 'Rotonde'], ['Materiale', 'Semi-metallica'], ['Freno', 'A disco'], ['Pezzi', 'Coppia']], price: 7, status: 'disponibile' },
  { slug: 'manopole', codice: 'M000001', cat: 'manopole', gruppo: 'manopole', name: 'Manopole', misura: null, specs: [['Per', 'Manubrio'], ['Pezzi', 'Coppia']], price: 12, status: 'disponibile' },
  // Buoni regalo: non sono ricambi, in /shop hanno il loro riquadro. Senza stock = sempre disponibili, non stanno nel Magazzino
  // immagini dei buoni fatte dal buono regalo da stampare (nastro e fiocco blu), 1640x1000; se cambia il buono vanno rifatte, con disegni/buoni.webp
  { slug: 'buono-25', codice: 'B002501', foto: ['/shop/buono-25-1.webp'], cat: 'buoni', gruppo: 'buono-regalo', opz: { Importo: 'CHF 25' }, name: 'Buono CHF 25', misura: null, specs: [], price: 25, status: 'disponibile' },
  { slug: 'buono-50', codice: 'B005001', foto: ['/shop/buono-50-1.webp'], cat: 'buoni', gruppo: 'buono-regalo', opz: { Importo: 'CHF 50' }, name: 'Buono CHF 50', misura: null, specs: [], price: 50, status: 'disponibile' },
  { slug: 'buono-100', codice: 'B010001', foto: ['/shop/buono-100-1.webp'], cat: 'buoni', gruppo: 'buono-regalo', opz: { Importo: 'CHF 100' }, name: 'Buono CHF 100', misura: null, specs: [], price: 100, status: 'disponibile' },
  { slug: 'buono-200', codice: 'B020001', foto: ['/shop/buono-200-1.webp'], cat: 'buoni', gruppo: 'buono-regalo', opz: { Importo: 'CHF 200' }, name: 'Buono CHF 200', misura: null, specs: [], price: 200, status: 'disponibile' },
  // importo scelto dal cliente, in franchi interi: nel carrello diventa buono-<importo> (es. buono-75), vedi buonoLibero in scripts/carrello.ts
  { slug: 'buono-altro', codice: 'B000001', foto: ['/shop/buono-altro-1.webp'], cat: 'buoni', gruppo: 'buono-regalo', opz: { Importo: 'Altro importo' }, name: 'Altro importo', misura: null, specs: [], price: null, libero: { min: 5, max: 1000 }, status: 'disponibile' },
];

// I ricambi, senza i buoni regalo (categorie di /shop/ricambi)
export const shopRicambi = () => shopProdotti().filter((p) => p.cat !== 'buoni');
// Prodotti come si vedono nello Shop: un gruppo = una card (prezzo più basso, tutte le misure, disponibile se
// almeno una variante lo è), i ricambi senza gruppo restano come sono.
export const shopProdotti = () => {
  const fatti = new Set();
  return shop.flatMap((p) => {
    if (!p.gruppo) return [p];
    if (fatti.has(p.gruppo)) return [];
    fatti.add(p.gruppo);
    const g = shopGruppi.find((x) => x.slug === p.gruppo);
    const varianti = shop.filter((v) => v.gruppo === p.gruppo);
    const prezzi = varianti.map((v) => v.price).filter((v) => v != null);
    const disp = varianti.filter((v) => v.status === 'disponibile');
    return [{
      ...g, varianti,
      price: prezzi.length ? Math.min(...prezzi) : null,
      prezzoDa: new Set(prezzi).size > 1,
      misure: [...new Set(varianti.map((v) => v.misura).filter(Boolean))],
      misura: null,   // le misure del gruppo sono in `misure` (filtro); il disegno della card è a grandezza normale
      status: disp.length ? 'disponibile' : varianti[0].status,
      stock: varianti.reduce((n, v) => n + (v.stock ?? 0), 0),
      // filtri: il gruppo ha tutti i valori delle sue varianti (es. spessore ['3', '2.5', '2'])
      attr: Object.fromEntries([...new Set(varianti.flatMap((v) => Object.keys(v.attr ?? {})))]
        .map((k) => [k, [...new Set(varianti.map((v) => v.attr?.[k]).filter((x) => x != null))]])),
    }];
  });
};
