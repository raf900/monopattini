// Pezzi disponibili letti dal Magazzino del gestionale (rpc shop_stock, SQL 027 del gestionale), a ogni apertura della pagina.
// { slug: pezzi }; gli articoli che non ci sono (monopattini, ricambi non contati) restano come in site.js.
// Se il gestionale non risponde torna {} e valgono i numeri di site.js.
export type Pezzi = Record<string, number>;
const url = (import.meta.env.PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/+$/, '').replace(/\/(rest|storage)\/v1$/, '');
const key = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '').trim();

export const leggiPezzi = async (): Promise<Pezzi> => {
  if (!url) return {};
  try {
    const res = await fetch(`${url}/rest/v1/rpc/shop_stock`, {
      method: 'POST', body: '{}', signal: AbortSignal.timeout(6000),
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    });
    const v = res.ok ? await res.json() : null;
    return v && typeof v === 'object' ? v : {};
  } catch { return {}; }
};
