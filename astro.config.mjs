import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://monopattini.ch',
  // CSS leggibile anche dai telefoni vecchi: senza, le regole per schermi piccoli diventano (width<=900px)
  // e iPhone prima di iOS 16.4 e Chrome prima del 104 mostrano la pagina da pc
  vite: { build: { cssTarget: ['safari14', 'chrome87', 'firefox78'] } },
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
