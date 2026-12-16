// Disegni dei mezzi per lo schema riparazioni, nello stile del monopattino (scooterArt.js).
// Coordinate già nello schema 640×520, davanti a sinistra. Ogni elemento:
//   { d, k }            forma piena, k = tono (t1 scuro … t6 chiaro, r = rosso, bg = colore di fondo)
//   { d, k, w }         linea (tratto) di spessore w
// floor = altezza dell'ombra a terra.

const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const line = (...pts) => 'M' + pts.map((p) => p.join(' ')).join(' L');

// ruota piena (scooter, moto): gomma scura, cerchio chiaro, mozzo
const ruota = (cx, cy, R) => [
  { d: circ(cx, cy, R), k: 't1' },
  { d: circ(cx, cy, R * 0.66), k: 't5' },
  { d: circ(cx, cy, R * 0.46), k: 't4' },
  { d: circ(cx, cy, R * 0.2), k: 't2' },
];
// ruota da bici: gomma sottile, cerchio, raggi, mozzo
const ruotaBici = (cx, cy, R) => [
  { d: circ(cx, cy, R), k: 't1' },
  { d: circ(cx, cy, R - 8), k: 't4' },
  { d: circ(cx, cy, R - 13), k: 'bg' },
  ...[0, 30, 60, 90, 120, 150].map((a) => {
    const c = Math.cos((a * Math.PI) / 180) * (R - 13), s = Math.sin((a * Math.PI) / 180) * (R - 13);
    return { d: line([cx - c, cy - s], [cx + c, cy + s]), k: 't5', w: 2 };
  }),
];

export const vehicleArt = {
  scooter: {
    floor: 476,
    paths: [
      ...ruota(172, 418, 50),
      ...ruota(470, 418, 50),
      // forcella
      { d: line([172, 418], [236, 222]), k: 't2', w: 14 },
      // parafango anteriore
      { d: 'M112 420Q116 352 172 348Q226 348 234 400L216 404Q208 370 172 368Q136 370 132 420Z', k: 't4' },
      // scocca posteriore (copre la ruota dietro)
      { d: 'M300 404L318 340Q334 296 398 290L500 290Q560 296 562 352Q560 404 512 406Q506 360 470 358Q432 360 424 404Z', k: 't4' },
      { d: 'M330 330Q346 306 398 302L490 302Q536 306 544 332Z', k: 't5' },
      // pedana
      { d: 'M214 392L312 392Q322 392 322 402L322 410Q322 418 312 418L214 418Z', k: 't3' },
      // scudo gambe
      { d: 'M206 410L226 236Q230 212 254 210L280 210L268 410Z', k: 't4' },
      { d: 'M232 400L246 246Q248 232 262 232L268 232L256 400Z', k: 't5' },
      // sella
      { d: 'M332 292Q336 262 372 260L486 260Q512 262 512 286L512 294L332 294Z', k: 't1' },
      // manubrio, faro, luce dietro
      { d: line([220, 196], [292, 190]), k: 't1', w: 10 },
      { d: 'M212 216Q214 190 250 186L282 186Q300 190 298 212L296 222L214 224Z', k: 't4' },
      { d: circ(214, 208, 13), k: 't6' },
      { d: 'M548 322L566 318L568 340L552 342Z', k: 'r' },
    ],
  },
  moto: {
    floor: 484,
    paths: [
      ...ruota(162, 410, 66),
      ...ruota(484, 410, 66),
      // forcellone
      { d: line([330, 368], [484, 410]), k: 't2', w: 18 },
      // forcella
      { d: line([162, 410], [222, 214]), k: 't3', w: 16 },
      // parafango anteriore
      { d: 'M96 404Q100 328 162 322Q214 322 228 368L210 374Q196 344 162 344Q120 346 116 404Z', k: 't4' },
      // telaio e batteria
      { d: 'M226 238L312 222Q372 214 394 250L430 262L408 336L318 370L264 336Z', k: 't4' },
      { d: 'M276 268L376 256Q392 256 392 272L384 318Q382 332 368 334L290 346Q276 346 276 332Z', k: 't2' },
      { d: 'M290 280L370 270L366 300L290 310Z', k: 't3' },
      // motore
      { d: 'M298 342L374 330Q392 330 392 348L392 372Q392 388 374 388L314 392Q298 392 298 376Z', k: 't3' },
      { d: circ(346, 362, 14), k: 't5' },
      // sella e coda
      { d: 'M372 246Q380 230 412 232L520 248Q542 254 538 270L400 268Z', k: 't1' },
      { d: 'M420 266L540 268L560 292L432 302Z', k: 't4' },
      { d: 'M546 276L566 278L570 294L552 294Z', k: 'r' },
      // cupolino, faro, manubrio
      { d: 'M214 270L196 226Q200 200 230 196L252 206L240 262Z', k: 't4' },
      { d: 'M196 228Q204 214 220 218L218 246Q204 246 196 238Z', k: 't6' },
      { d: line([228, 206], [242, 184]), k: 't2', w: 10 },
      { d: line([214, 190], [270, 180]), k: 't1', w: 10 },
    ],
  },
  ebike: {
    floor: 482,
    paths: [
      ...ruotaBici(166, 392, 84),
      ...ruotaBici(474, 392, 84),
      // motore nel mozzo dietro, mozzo davanti
      { d: circ(474, 392, 24), k: 't3' },
      { d: circ(474, 392, 10), k: 't2' },
      { d: circ(166, 392, 9), k: 't2' },
      // telaio
      { d: line([474, 392], [334, 396]), k: 't4', w: 10 },
      { d: line([474, 392], [398, 242]), k: 't4', w: 10 },
      { d: line([334, 396], [398, 242]), k: 't4', w: 13 },
      { d: line([232, 240], [398, 248]), k: 't4', w: 13 },
      { d: line([238, 256], [334, 396]), k: 't4', w: 16 },
      // batteria sul tubo obliquo
      { d: line([254, 286], [318, 378]), k: 't2', w: 26 },
      { d: line([262, 300], [308, 366]), k: 't3', w: 8 },
      // forcella e sterzo
      { d: line([166, 392], [234, 236]), k: 't3', w: 11 },
      { d: line([234, 236], [226, 192]), k: 't1', w: 10 },
      { d: line([200, 188], [250, 182]), k: 't1', w: 9 },
      // pedivella e corona
      { d: circ(334, 396, 24), k: 't3' },
      { d: line([334, 396], [352, 432]), k: 't1', w: 8 },
      { d: 'M340 430L368 430L368 440L340 440Z', k: 't1' },
      // sella, faro, luce dietro
      { d: line([398, 242], [404, 210]), k: 't1', w: 9 },
      { d: 'M378 206Q380 194 402 194L432 196Q440 200 436 208L384 212Z', k: 't1' },
      { d: circ(230, 254, 8), k: 't6' },
      { d: 'M412 268L426 266L428 278L414 280Z', k: 'r' },
    ],
  },
  hoverboard: {
    floor: 462,
    paths: [
      // ruote (viste di fronte)
      { d: 'M88 316Q88 300 104 300L148 300Q164 300 164 316L164 438Q164 454 148 454L104 454Q88 454 88 438Z', k: 't1' },
      { d: 'M476 316Q476 300 492 300L536 300Q552 300 552 316L552 438Q552 454 536 454L492 454Q476 454 476 438Z', k: 't1' },
      { d: 'M108 330L144 330L144 424L108 424Z', k: 't2' },
      { d: 'M496 330L532 330L532 424L496 424Z', k: 't2' },
      // parafanghi
      { d: 'M76 344Q78 282 126 280Q176 282 178 344L162 344Q160 298 126 298Q94 298 92 344Z', k: 't4' },
      { d: 'M462 344Q464 282 514 280Q562 282 564 344L548 344Q546 298 514 298Q480 298 478 344Z', k: 't4' },
      // corpo
      { d: 'M170 336Q170 318 192 316L448 316Q470 318 470 336L470 384Q470 404 448 404L192 404Q170 404 170 384Z', k: 't4' },
      { d: 'M306 316L334 316L334 404L306 404Z', k: 't3' },
      // pedane
      { d: 'M190 306Q190 296 202 296L286 296Q296 296 296 306L296 314L190 314Z', k: 't1' },
      { d: 'M344 306Q344 296 356 296L440 296Q450 296 450 306L450 314L344 314Z', k: 't1' },
      // luci
      { d: 'M196 376L284 376L284 386L196 386Z', k: 't6' },
      { d: 'M356 376L444 376L444 386L356 386Z', k: 't6' },
      { d: circ(320, 358, 7), k: 'r' },
    ],
  },
  monoruota: {
    floor: 462,
    paths: [
      { d: circ(320, 330, 124), k: 't1' },
      { d: circ(320, 330, 100), k: 't4' },
      // guscio
      { d: 'M244 268Q244 196 320 192Q396 196 396 268L396 404Q396 430 370 430L270 430Q244 430 244 404Z', k: 't4' },
      { d: 'M262 274Q264 214 320 212Q376 214 378 274L378 300L262 300Z', k: 't5' },
      { d: 'M262 360L378 360L378 372L262 372Z', k: 't6' },
      // maniglia
      { d: 'M290 196L290 172Q290 160 302 160L338 160Q350 160 350 172L350 196L336 196L336 176L304 176L304 196Z', k: 't2' },
      // pedale e luce
      { d: 'M206 410L262 410Q268 410 268 416L268 422L206 422Q200 422 200 416Q200 410 206 410Z', k: 't2' },
      { d: circ(320, 236, 10), k: 'r' },
    ],
  },
};

// Dove puntano i numeri (coordinate dello schema), e da che parte è il davanti.
export const vehicleArtPoints = {
  scooter: { manubrio: [254, 192], anteriore: [172, 418], centrale: [420, 334], posteriore: [470, 418] },
  moto: { manubrio: [240, 186], anteriore: [162, 410], centrale: [334, 300], posteriore: [484, 410] },
  ebike: { manubrio: [224, 186], anteriore: [166, 392], centrale: [286, 332], posteriore: [474, 392] },
  hoverboard: { anteriore: [126, 412], centrale: [320, 350], posteriore: [514, 412] },
  monoruota: { ruota: [320, 448], centrale: [320, 280] },
};
