import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://monopattini.ch',
  // vecchi indirizzi: Usato → Compra → Shop (17.12.2026: i monopattini in vendita sono nello Shop, /noleggia è il Noleggio)
  redirects: {
    '/usato': '/shop#monopattini',
    '/usato/[slug]': '/shop/[slug]',
    '/compra': '/shop#monopattini',
    '/compra/[slug]': '/shop/[slug]',
    // pagina Vendi tolta: chi ha il vecchio link arriva in home
    '/vendi': '/',
  },
});
