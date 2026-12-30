import { defineConfig } from 'astro/config';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Ricerca del menu (components/Cerca.astro): a ogni build legge le pagine finite e salva i testi, divisi per titolo,
// in /cerca-pagine.json. Un testo o una pagina nuova si trova da solo. Gli articoli hanno /cerca.json, qui non servono.
const NOMI = { '/': 'Home', '/riparazioni': 'Riparazioni', '/noleggia': 'Noleggio', '/shop': 'Shop', '/shop/ricambi': 'Ricambi', '/shop/mezzi': 'Mezzi', '/sicurezza': 'Sicurezza', '/chi-siamo': 'Chi siamo' };
const testo = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim();
const ricerca = {
  name: 'ricerca',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const voci = [{ p: 'Gioco', u: '/gioco', h: 'Gioco', t: 'Scooter Racing, gioca gratis con il monopattino, classifica e premio del mese.' }], visti = new Set();
      for (const { pathname } of pages) {
        const u = `/${pathname.replace(/\/$/, '')}`;
        if (/^\/(noleggia|shop)\/(?!ricambi$|mezzi$)|^\/(carrello|404)/.test(u)) continue;
        const html = await readFile(fileURLToPath(new URL(`${pathname ? `${u.slice(1)}/` : ''}index.html`, dir)), 'utf8').catch(() => '');
        const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
        if (!main) continue;
        // via il codice, i disegni e quello che non è testo della pagina (filtri e card dello Shop, modulo della newsletter)
        const pulito = main.replace(/<(script|style|template|svg|select|nav|aside|form)\b[\s\S]*?<\/\1>/g, ' ').replace(/<article class="card scooter[\s\S]*?<\/article>/g, ' ');
        const [primo, ...pezzi] = pulito.split(/(?=<h[123][\s>])/);
        const nome = NOMI[u] ?? testo(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? u);
        const descrizione = testo(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
        let slide = 0;
        for (const x of pezzi.length ? pezzi : [primo]) {
          const [, h = '', resto = x] = x.match(/^<h[123][^>]*>([\s\S]*?)<\/h[123]>([\s\S]*)$/) ?? [];
          const titolo = testo(h).replace(/^\d (?=\D)/, ''), t = testo(resto), chiave = `${titolo}|${t}`;
          if (visti.has(chiave) || /^Rimani aggiornato/.test(titolo)) continue;   // sezioni uguali su più pagine: una volta sola
          visti.add(chiave);
          if (/hero-title/.test(x.slice(0, 80))) slide++;   // slide della home: il link apre quella giusta (/?slide=2)
          if (x !== pezzi[0] && Object.values(NOMI).includes(titolo)) continue;   // riquadri che portano a un'altra pagina, già in elenco
          if (!t && x !== pezzi[0]) continue;
          // #:~:text= porta al titolo trovato e lo evidenzia (i browser che non lo conoscono aprono la pagina)
          voci.push({ p: nome, u: x === pezzi[0] || !titolo ? u : /hero-title/.test(x.slice(0, 80)) ? `/?slide=${slide}` : `${u}#:~:text=${encodeURIComponent(titolo).replace(/-/g, '%2D')}`, h: x === pezzi[0] ? nome : titolo, t: x === pezzi[0] ? `${descrizione} ${titolo} ${t}` : t });
        }
      }
      await writeFile(fileURLToPath(new URL('cerca-pagine.json', dir)), JSON.stringify(voci));
    },
  },
};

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
  integrations: [ricerca],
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
