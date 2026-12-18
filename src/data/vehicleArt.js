// Disegni dei mezzi (stile della pagina Chi siamo, generati con Figma AI nel file "Monopattini icone mezzi").
// Immagini in public/disegni/, scontornate su fondo trasparente, davanti a sinistra.
//   img   percorso dell'immagine
//   box   [x, y, larghezza, altezza] dell'immagine nello schema riparazioni 640×520 (ruote a terra a y ≈ 480)
//   parti le parti del mezzo: per ognuna c'è public/disegni/parti/<mezzo>-<parte>.webp, la stessa immagine solo con
//         quella parte, colorata di blu; si mostra sopra il disegno quando il cliente tocca il suo numero
export const vehicleArt = {
  monopattino: { img: '/disegni/monopattino.webp', box: [40, 69, 560, 411],
    parti: ['manubrio', 'centrale', 'anteriore', 'posteriore'] },
  scooter: { img: '/disegni/scooter.webp', box: [40, 78, 560, 402],
    parti: ['manubrio', 'centrale', 'anteriore', 'posteriore'] },
  moto: { img: '/disegni/moto.webp', box: [40, 158, 560, 322],
    parti: ['manubrio', 'centrale', 'anteriore', 'posteriore'] },
  ebike: { img: '/disegni/ebike.webp', box: [40, 80, 560, 400],
    parti: ['manubrio', 'centrale', 'anteriore', 'posteriore'] },
  // hoverboard visto di fronte: "anteriore" = ruota sinistra, "posteriore" = ruota destra
  hoverboard: { img: '/disegni/hoverboard.webp', box: [40, 277, 560, 203],
    parti: ['centrale', 'anteriore', 'posteriore'] },
  monoruota: { img: '/disegni/monoruota.webp', box: [172, 50, 296, 430],
    parti: ['centrale', 'ruota'] },
  // "Altri": batteria con fulmine e chiave, solo per il pulsante (nessuno schema)
  altro: { img: '/disegni/altro.webp' },
};

// Dove puntano i numeri (coordinate dello schema 640×520). I numeri vanno dall'alto in basso
// (1 manubrio, 2 corpo centrale, 3 ruota davanti, 4 ruota dietro): punti ad altezze diverse, almeno 65 di distanza.
export const vehicleArtPoints = {
  monopattino: { manubrio: [175, 88], centrale: [175, 320], anteriore: [100, 390], posteriore: [540, 458] },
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
