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
// riga = colonne dell'elenco [nome, caratteristica, codice] (gomme: [misura, codice]); nome = nome completo per carrello e ordine
export type Nuovo = { slug: string; codice: string; cat: string; name: string; riga: string[]; nome: string; prezzo: number; pezzi: number | null; foto: string[] };
// Regola di Rafael: nel sito il nome è esattamente quello scritto nel gestionale, senza aggiungere, togliere o correggere niente
// (né marca, né L/T, né virgolette o decimali). Nel database le gomme si chiamano "Gomma 10x2.5 T": il gestionale nelle tabelle
// mostra solo "10x2.5 T", e così anche l'elenco dello Shop. nome = per carrello e ordine, le gomme anche con il codice.
const misuraGomma = (nome: string) => nome.replace(/^gomm[ae]\s+/i, '');   // come tyreSize nel gestionale
export const nomeDi = (art: Articoli, slug: string) => {
  const titolo = art[slug]?.nome?.trim(), gomma = art[slug]?.cat === 'gomme' || slug.startsWith('gomma-');
  return titolo ? { misura: misuraGomma(titolo), titolo, nome: gomma && art[slug].codice ? `${titolo} ${art[slug].codice}` : titolo } : null;
};
// colonne dell'elenco: camere d'aria divise in misura e valvola, le altre categorie il nome intero
const riga = (cat: string, nome: string, codice: string) => {
  const cod = codice || '—';
  if (cat === 'gomme') return [misuraGomma(nome), cod];
  const v = cat === 'camere' ? /^(.+?),?\s+valvola\s(.+)$/i.exec(nome) : null;
  if (cat === 'camere') return [(v ? v[1] : nome).replace(/^camer[ae]\s+d.\s*aria\s+/i, ''), v ? v[2] : '', cod];
  return [cat === 'freni' ? nome.replace(/^pastiglie\s+(freno\s+)?/i, '') : nome, '', cod];
};
export const nuovi = (art: Articoli, cat?: string): Nuovo[] => Object.entries(art)
  .filter(([slug, a]) => daMagazzino(slug) && a.visibile && a.prezzo != null && a.foto?.length && (!cat || a.cat === cat))
  .map(([slug, a]) => {
    const n = nomeDi(art, slug), nome = n?.titolo ?? '';
    return { slug, codice: a.codice ?? '', cat: a.cat ?? 'altri', name: nome, riga: riga(a.cat ?? '', nome, a.codice ?? ''), nome: n?.nome ?? '', prezzo: a.prezzo!, pezzi: a.pezzi, foto: a.foto!.map(fotoUrl) };
  });
