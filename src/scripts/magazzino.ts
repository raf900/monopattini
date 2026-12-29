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
// riga = colonne dell'elenco [nome, caratteristica] (gomme: [misura, marca]); tipo = liscia/tassellata; nome = nome completo per carrello e ordine
export type Nuovo = { slug: string; cat: string; name: string; riga: string[]; tipo: string; nome: string; prezzo: number; pezzi: number | null; foto: string[] };
const maiuscola = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const riga = (cat: string, nome: string, specs: Record<string, string | null>) => {
  if (cat === 'gomme') {   // il nome nel Magazzino è la misura, es. "Gomma 10x2.5" (con o senza virgolette, marca o tipo)
    const marca = (specs.marca ?? '').trim();
    let m = nome.replace(/^gomm[ae]\s+/i, '').replace(/(\d)\s*["”″']*\s*[x×*]\s*(\d+(?:\.\d+)?)["”″']*/i, '$1"x$2');
    const tipo = ((specs.superficie ?? '').trim() || /\b(liscia|tassellata)\b/i.exec(m)?.[1] || '').toLowerCase();
    for (const t of [marca, tipo]) if (t) m = m.replace(new RegExp(`\\s+${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`, 'i'), '');
    return { riga: [m, marca || '—'], tipo, nome: ['Gomma', m, marca, tipo].filter(Boolean).join(' ') };
  }
  const v = cat === 'camere' ? /^(.+?),?\s+(valvola\s.+)$/i.exec(nome) : null;
  return { riga: v ? [v[1], maiuscola(v[2])] : [nome, ''], tipo: '', nome };
};
export const nuovi = (art: Articoli, cat?: string): Nuovo[] => Object.entries(art)
  .filter(([slug, a]) => daMagazzino(slug) && a.visibile && a.prezzo != null && a.foto?.length && (!cat || a.cat === cat))
  .map(([slug, a]) => {
    const nome = (a.nome ?? '').trim().replace(/(\d),(\d)/g, '$1.$2');   // nel sito i decimali hanno il punto
    const r = riga(a.cat ?? '', nome, a.specs ?? {});
    return { slug, cat: a.cat ?? 'altri', name: a.cat === 'gomme' ? r.nome : r.riga[0], ...r, prezzo: a.prezzo!, pezzi: a.pezzi, foto: a.foto!.map(fotoUrl) };
  });
