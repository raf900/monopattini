// Articoli per la ricerca del menu (components/Cerca.astro): ricambi, buoni, monopattini in vendita e a noleggio.
// Nomi, prezzi e articoli nuovi dei ricambi li aggiorna poi il Magazzino, letto dal browser.
import { shop, scooters, rentScooters, noleggio, shopChiuso, nomeCompleto } from '../data/site.js';
import { photo } from '../data/photos.js';
import { getImage } from 'astro:assets';

const disegno = { camere: 'camere', manopole: 'manopole', gomme: 'gomme', freni: 'quadrate' };
const mini = async (f) => (f ? (await getImage({ src: f, width: 120 })).src : '/disegni/monopattino.webp');
const minGiorno = Math.min(noleggio.corto.prezzo, ...noleggio.lungo.scaglioni.map(([, p]) => p));

export async function GET() {
  const articoli = shopChiuso ? [] : [
    ...shop.map((p) => ({ s: p.slug, u: `/shop/${p.slug}`, n: nomeCompleto(p), cat: p.cat, p: p.price, cod: p.codice, img: p.foto?.[0] ?? `/disegni/${disegno[p.cat]}.webp`, no: p.status !== 'disponibile' })),
    ...await Promise.all(scooters.map(async (s) => ({ s: s.slug, u: `/shop/${s.slug}`, n: s.model, cat: 'monopattini', p: s.price, cod: s.codice, img: await mini(photo(s.photos?.[0])), no: s.status !== 'disponibile' }))),
  ];
  if (noleggio.attivo) articoli.push(...await Promise.all(rentScooters.map(async (s) => ({ s: `noleggio-${s.slug}`, u: `/noleggia/${s.slug}`, n: s.model, cat: 'noleggio', da: minGiorno, img: await mini(photo(s.photos?.[0])) }))));
  return new Response(JSON.stringify(articoli), { headers: { 'Content-Type': 'application/json' } });
}
