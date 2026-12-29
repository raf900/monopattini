// Pezzi e prezzi letti dal Magazzino del gestionale (rpc shop_articoli, SQL 027 del gestionale), a ogni apertura della pagina.
// { slug: { pezzi, prezzo } }, null = non contato / senza prezzo Shop: vale il numero di site.js.
// Gli articoli che non ci sono (monopattini) restano come in site.js; se il gestionale non risponde torna {}.
export type Articoli = Record<string, {
  pezzi: number | null; prezzo: number | null;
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
// riga = colonne dell'elenco [nome, caratteristica, larghezza]; nome = nome completo per carrello e ordine
export type Nuovo = { slug: string; cat: string; name: string; riga: string[]; nome: string; prezzo: number; pezzi: number | null; foto: string[] };
const maiuscola = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const riga = (cat: string, nome: string, specs: Record<string, string | null>): string[] => {
  if (cat === 'gomme') {   // con la misura compilata (es. 10x2.5) il nome è come quello delle altre gomme, con la marca
    const m = /^(\d+(?:\.\d+)?)["”″']*\s*[x×*]\s*(\d+(?:\.\d+)?)["”″']*\s*(.*)$/i.exec((specs.misura ?? '').replace(/,/g, '.').trim());
    const tipo = maiuscola((specs.superficie ?? '').trim());
    return m ? [`Gomma ${m[1]}"x${m[2]}${m[3] ? ` ${m[3]}` : ''}${specs.marca ? ` ${specs.marca}` : ''}`, tipo, `${m[2]}"`] : [nome, tipo, ''];
  }
  const v = cat === 'camere' ? /^(.+?),?\s+(valvola\s.+)$/i.exec(nome) : null;
  return v ? [v[1], maiuscola(v[2]), ''] : [nome, '', ''];
};
export const nuovi = (art: Articoli, cat?: string): Nuovo[] => Object.entries(art)
  .filter(([slug, a]) => daMagazzino(slug) && a.visibile && a.prezzo != null && a.foto?.length && (!cat || a.cat === cat))
  .map(([slug, a]) => {
    const nome = (a.nome ?? '').trim().replace(/(\d),(\d)/g, '$1.$2');   // nel sito i decimali hanno il punto
    const r = riga(a.cat ?? '', nome, a.specs ?? {});
    return { slug, cat: a.cat ?? 'altri', name: r[0], riga: r, nome: r[0] === nome ? nome : `${r[0]} ${r[1].toLowerCase()}`.trim(), prezzo: a.prezzo!, pezzi: a.pezzi, foto: a.foto!.map(fotoUrl) };
  });
