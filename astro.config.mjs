import { defineConfig } from 'astro/config';

// Tablet = visuale da telefono, anche in orizzontale (Rafael, 30.12.2026): ogni regola per schermi piccoli
// (max-width) vale anche sui dispositivi che si usano con il dito, e quelle solo pc (min-width) lì non valgono.
// Fatto qui una volta sola, così vale da sé anche per le regole aggiunte in futuro.
const tabletComeTelefono = {
  postcssPlugin: 'tablet-come-telefono',
  AtRuleExit: {
    media(rule) {
      if (rule.params.includes('pointer')) return;
      if (/^\(max-width: *(6|7|8|9|10)\d\d?px\)$/.test(rule.params)) rule.params += ', (pointer: coarse)';
      else if (/^\(min-width: *\d+px\)/.test(rule.params)) rule.params += ' and (pointer: fine)';
    },
  },
};

export default defineConfig({
  site: 'https://monopattini.ch',
  // CSS leggibile anche dai telefoni vecchi: senza, le regole per schermi piccoli diventano (width<=900px)
  // e iPhone prima di iOS 16.4 e Chrome prima del 104 mostrano la pagina da pc
  vite: { css: { postcss: { plugins: [tabletComeTelefono] } }, build: { cssTarget: ['safari14', 'chrome87', 'firefox78'] } },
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
