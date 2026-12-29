// Pezzi e prezzi letti dal Magazzino del gestionale (rpc shop_articoli, SQL 027 del gestionale), a ogni apertura della pagina.
// { slug: { pezzi, prezzo } }, null = non contato / senza prezzo Shop: vale il numero di site.js.
// Gli articoli che non ci sono (monopattini) restano come in site.js; se il gestionale non risponde torna {}.
export type Articoli = Record<string, {
  pezzi: number | null; prezzo: number | null;
  codice?: string;   // SQL 038
  visibile?: boolean; nome?: string; cat?: string; foto?: string[]; specs?: Record<string, string | null>;   // SQL 036
}>;
const url = (import.meta.env.PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/+$/, '').replace(/\/(rest|storage)\/v1$/, '');
const key = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '').trim();

export const leggiArticoli = async (): Promise<Articoli> => {
  if (!url) return {};
  try {
    const res = await fetch(`${url}/rest/v1/rpc/shop_articoli`, {
      method: 'POST', body: '{}', signal: AbortSignal.timeout(6000),
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    });
    const v = res.ok ? await res.json() : null;
    return v && typeof v === 'object' ? v : {};
  } catch { return {}; }
};

// stesso formato di chf() in site.js
export const chf = (n: number) => `CHF ${n % 1 ? n.toFixed(2) : `${n.toLocaleString('de-CH')}.–`}`;

// ---- Articoli aggiunti dal Magazzino (interruttore "Nello Shop", SQL 036 del gestionale) ----
// Non sono in site.js: hanno slug "m<id>-<nome>" e arrivano già pronti da shop_articoli (accesi, con prezzo e foto).
// Quelli di site.js spenti nel Magazzino hanno visibile = false.
export const daMagazzino = (slug: string) => /^m\d+-/.test(slug);
export const spento = (art: Articoli, slug: string) => art[slug]?.visibile === false;
export const fotoUrl = (path: string) => `${url}/storage/v1/object/public/shop/${path.split('/').map(encodeURIComponent).join('/')}`;

// Un articolo nuovo come variante delle pagine dello Shop.
// riga = colonne dell'elenco [nome, caratteristica, codice] (gomme: [misura, L o T, codice]); nome = nome completo per carrello e ordine
export type Nuovo = { slug: string; codice: string; cat: string; name: string; riga: string[]; nome: string; prezzo: number; pezzi: number | null; foto: string[] };
const maiuscola = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const punti = (nome?: string) => (nome ?? '').trim().replace(/(\d),(\d)/g, '$1.$2');   // nel sito i decimali hanno il punto
// Gomme: il nome scritto nel Magazzino è la misura, es. "Gomma 10x2.5". Il tipo (L liscia, T tassellata) ha la sua colonna.
// La marca non si vede nel sito (Rafael): si toglie dal nome e al suo posto c'è il codice articolo.
// Una T o L scritta ancora nel nome va nella colonna. titolo = nome grande della pagina, nome = con il codice, per carrello e ordine.
const gomma = (nome: string, marca: string, superficie = '', codice = '') => {
  let m = nome.replace(/^gomm[ae]\s+/i, '').replace(/(\d)\s*["”″']*\s*[x×*]\s*(\d+(?:\.\d+)?)["”″']*/i, '$1"x$2');
  if (marca) m = m.replace(new RegExp(`\\s+${marca.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`, 'i'), '');
  const finale = /\s+([TL])$/i.exec(m)?.[1].toUpperCase();
  if (finale) m = m.replace(/\s+[TL]$/i, '');
  const tipo = /^l/i.test(superficie) ? 'L' : /^t/i.test(superficie) ? 'T' : finale ?? '';
  return { riga: [m, tipo || '—', codice || '—'], titolo: ['Gomma', m, tipo].filter(Boolean).join(' '), nome: ['Gomma', m, tipo, codice].filter(Boolean).join(' ') };
};
// Una gomma di site.js con la misura e il codice di adesso nel Magazzino; se lì manca la marca, quella da togliere dal nome è nello slug.
export const gommaDi = (art: Articoli, slug: string) => {
  const nome = punti(art[slug]?.nome);
  return nome ? gomma(nome, art[slug].specs?.marca?.trim() || (/-(soflow|xiaomi)$/.exec(slug)?.[1] ?? ''), art[slug].specs?.superficie?.trim(), art[slug].codice) : null;
};
const riga = (cat: string, nome: string, specs: Record<string, string | null>, codice: string) => {
  if (cat === 'gomme') return gomma(nome, (specs.marca ?? '').trim(), (specs.superficie ?? '').trim(), codice);
  const cod = codice || '—';
  if (cat === 'camere') {
    const v = /^(.+?),?\s+(valvola\s.+)$/i.exec(nome);
    const misura = (v ? v[1] : nome).replace(/^camer[ae]\s+d.\s*aria\s+/i, '').replace(/^\d+(\.\d+)?$/, '$&"');
    return { riga: [misura, v ? maiuscola(v[2].replace(/^valvola\s+/i, '')) : '', cod], titolo: v ? v[1] : nome, nome };
  }
  return { riga: [cat === 'freni' ? maiuscola(nome.replace(/^pastiglie\s+(freno\s+)?/i, '')) : nome, '', cod], titolo: nome, nome };
};
export const nuovi = (art: Articoli, cat?: string): Nuovo[] => Object.entries(art)
  .filter(([slug, a]) => daMagazzino(slug) && a.visibile && a.prezzo != null && a.foto?.length && (!cat || a.cat === cat))
  .map(([slug, a]) => {
    const nome = punti(a.nome);
    const r = riga(a.cat ?? '', nome, a.specs ?? {}, a.codice ?? '');
    return { slug, codice: a.codice ?? '', cat: a.cat ?? 'altri', name: r.titolo, riga: r.riga, nome: r.nome, prezzo: a.prezzo!, pezzi: a.pezzi, foto: a.foto!.map(fotoUrl) };
  });
