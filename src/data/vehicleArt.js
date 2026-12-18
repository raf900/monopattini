// Disegni dei mezzi (stile della pagina Chi siamo, generati con Figma AI nel file "Monopattini icone mezzi").
// Immagini in public/disegni/, scontornate su fondo trasparente, davanti a sinistra.
//   img   percorso dell'immagine
//   box   [x, y, larghezza, altezza] dell'immagine nello schema riparazioni 640×520 (ruote a terra a y ≈ 480)
//   halo  per ogni parte, l'ellisse [cx, cy, rx, ry] che si colora di blu quando il cliente tocca il suo numero
export const vehicleArt = {
  monopattino: { img: '/disegni/monopattino.webp', box: [40, 51, 560, 429],
    halo: { manubrio: [190, 85, 100, 45], centrale: [300, 345, 200, 55], anteriore: [105, 415, 72, 72], posteriore: [533, 415, 72, 72] } },
  scooter: { img: '/disegni/scooter.webp', box: [40, 78, 560, 402],
    halo: { manubrio: [230, 140, 70, 60], centrale: [330, 300, 230, 95], anteriore: [100, 405, 70, 70], posteriore: [510, 405, 72, 72] } },
  moto: { img: '/disegni/moto.webp', box: [40, 158, 560, 322],
    halo: { manubrio: [230, 180, 80, 45], centrale: [330, 275, 145, 70], anteriore: [125, 390, 95, 95], posteriore: [510, 390, 95, 95] } },
  ebike: { img: '/disegni/ebike.webp', box: [40, 80, 560, 400],
    halo: { manubrio: [200, 100, 55, 45], centrale: [300, 270, 150, 85], anteriore: [130, 385, 95, 95], posteriore: [500, 385, 95, 95] } },
  // hoverboard visto di fronte: "anteriore" = ruota sinistra, "posteriore" = ruota destra
  hoverboard: { img: '/disegni/hoverboard.webp', box: [40, 277, 560, 203],
    halo: { centrale: [320, 385, 205, 55], anteriore: [85, 380, 52, 102], posteriore: [555, 380, 52, 102] } },
  monoruota: { img: '/disegni/monoruota.webp', box: [172, 50, 296, 430],
    halo: { centrale: [320, 230, 135, 165], ruota: [320, 415, 150, 75] } },
  // "Altri": batteria con fulmine e chiave, solo per il pulsante (nessuno schema)
  altro: { img: '/disegni/altro.webp' },
};

// Dove puntano i numeri (coordinate dello schema 640×520). I numeri vanno dall'alto in basso
// (1 manubrio, 2 corpo centrale, 3 ruota davanti, 4 ruota dietro): punti ad altezze diverse, almeno 65 di distanza.
export const vehicleArtPoints = {
  monopattino: { manubrio: [190, 75], centrale: [180, 315], anteriore: [105, 390], posteriore: [533, 458] },
  scooter: { manubrio: [240, 155], centrale: [150, 270], anteriore: [100, 380], posteriore: [510, 450] },
  moto: { manubrio: [240, 170], centrale: [320, 270], anteriore: [125, 360], posteriore: [510, 430] },
  ebike: { manubrio: [200, 92], centrale: [300, 250], anteriore: [130, 360], posteriore: [500, 430] },
  hoverboard: { centrale: [320, 330], anteriore: [85, 400], posteriore: [555, 466] },
  monoruota: { centrale: [320, 210], ruota: [320, 450] },
};

export const vehicleArtCodeOrder = {
  scooter: ['manubrio', 'centrale', 'posteriore', 'anteriore'],
  moto: ['manubrio', 'centrale', 'posteriore', 'anteriore'],
  monopattino: ['manubrio', 'centrale', 'posteriore', 'anteriore'],
  ebike: ['manubrio', 'centrale', 'posteriore', 'anteriore'],
  hoverboard: ['centrale', 'anteriore', 'posteriore'],
  monoruota: ['centrale', 'ruota'],
};
