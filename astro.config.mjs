import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://monopattini.ch',
  // vecchi indirizzi: Usato → Compra → Shop (17.12.2026: i monopattini in vendita sono nello Shop, /noleggia è il Noleggio)
  redirects: {
    '/usato': '/shop/mezzi',
    '/usato/[slug]': '/shop/[slug]',
    '/compra': '/shop/mezzi',
    '/compra/[slug]': '/shop/[slug]',
    // 22.12.2026: la gomma 9"x2.5 è in realtà 9"x2.125
    '/shop/gomma-9x2-5': '/shop/gomma-9x2-125',
    // pagina Vendi tolta: chi ha il vecchio link arriva in home
    '/vendi': '/',
  },
});
