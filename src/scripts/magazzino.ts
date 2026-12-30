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
// Un percorso che inizia con / è un file di questo sito (public/), come la foto segnaposto degli articoli senza foto.
export const fotoUrl = (path: string) => path.startsWith('/') ? path : `${url}/storage/v1/object/public/shop/${path.split('/').map(encodeURIComponent).join('/')}`;

// Un articolo nuovo come variante delle pagine dello Shop.
// riga = colonne dell'elenco [nome, codice] (gomme: [misura, codice]); nome = nome completo per carrello e ordine
export type Nuovo = { slug: string; codice: string; cat: string; name: string; riga: string[]; nome: string; prezzo: number; pezzi: number | null; foto: string[] };
// Regola di Rafael: nel sito il nome è esattamente quello scritto nel gestionale, senza aggiungere, togliere o correggere niente
// (né marca, né L/T, né virgolette o decimali). Nel database le gomme si chiamano "Gomma 10x2.5 T": il gestionale nelle tabelle
// mostra solo "10x2.5 T", e così anche l'elenco dello Shop. nome = per carrello e ordine, le gomme anche con il codice.
const nellElenco = (nome: string, gomma: boolean) => (gomma ? nome.replace(/^gomm[ae]\s+/i, '') : nome);   // come tyreSize nel gestionale
export const nomeDi = (art: Articoli, slug: string) => {
  const titolo = art[slug]?.nome?.trim(), gomma = art[slug]?.cat === 'gomme' || slug.startsWith('gomma-');
  return titolo ? { elenco: nellElenco(titolo, gomma), titolo, nome: gomma && art[slug].codice ? `${titolo} ${art[slug].codice}` : titolo } : null;
};
export const nuovi = (art: Articoli, cat?: string): Nuovo[] => Object.entries(art)
  .filter(([slug, a]) => daMagazzino(slug) && a.visibile && a.prezzo != null && a.foto?.length && (!cat || a.cat === cat))
  .map(([slug, a]) => {
    const n = nomeDi(art, slug), nome = n?.titolo ?? '';
    return { slug, codice: a.codice ?? '', cat: a.cat ?? 'altri', name: nome, riga: [n?.elenco ?? '', a.codice || '—'], nome: n?.nome ?? '', prezzo: a.prezzo!, pezzi: a.pezzi, foto: a.foto!.map(fotoUrl) };
  });

// ---- Caratteristiche lette dal nome ----
// Filtri dello Shop e scheda dell'articolo si ricavano da quello che Rafael scrive nel gestionale, così un articolo nuovo
// (o una misura nuova) entra da solo nei filtri. Il nome mostrato non cambia mai.
//   gomme e camere: "10x2.5 T" = ruota 10, spessore 2.5, tassellata (L = liscia); 10" o 8 1/2 = solo la ruota;
//   "60/70-6.5" non dice la grandezza della ruota: nel filtro c'è la misura così com'è scritta
//   pastiglie: forma (rotonde, quadrate o le altre parole del nome) e materiale
export type Attributi = { misura?: string; spessore?: string; tipo?: string; pastiglie?: string; materiale?: string; valvola?: string };
const num = (t?: string) => (t ? String(Number(t.replace(',', '.'))) : undefined);
const MATERIALI: [RegExp, string][] = [[/semi/i, 'Semi-metallica'], [/resin/i, 'Resina'], [/ceramic/i, 'Ceramica'], [/sinteriz/i, 'Sinterizzata'], [/organic/i, 'Organica'], [/metall/i, 'Metallica']];
export const attributi = (nome: string, cat: string, superficie?: string | null): Attributi => {
  if (cat === 'gomme' || cat === 'camere') {
    const n = nome.replace(/(\d+)\s*1\/2/g, '$1.5').replace(/(\d+)\s*1\/4/g, '$1.25');
    const strana = n.match(/\d+\/\d+(?:\s*-\s*\d+(?:[.,]\d+)?)?/);
    const m = strana ? null : n.match(/(\d+(?:[.,]\d+)?)\s*["”]?\s*[x×]\s*(\d+(?:[.,]\d+)?)/i) ?? n.match(/(\d+(?:[.,]\d+)?)\s*["”]/) ?? n.match(/(?:^|\s)(\d{1,2}(?:[.,]\d+)?)(?=\s|$)/);
    const a: Attributi = { misura: strana ? strana[0].replace(/\s/g, '') : num(m?.[1]), spessore: num(m?.[2]) };
    if (cat === 'gomme') a.tipo = /\sT$|tassellat/i.test(n.trim()) ? 'Tassellata' : /\sL$|lisci/i.test(n.trim()) ? 'Liscia' : superficie || undefined;
    else {
      delete a.spessore;
      a.valvola = n.match(/\d+\s*°/)?.[0].replace(/\s/g, '') ?? (/dritt/i.test(n) ? 'Dritta' : undefined);
    }
    return a;
  }
  if (cat === 'freni') {
    const resto = nome.replace(/\b(pastigli[ae]|fren[oi]|per|in|a|di|da|disco|resin\w*|semi|metallic\w*|ceramic\w*|sinterizzat\w*|organic\w*|coppia)\b/gi, ' ').replace(/[-–,()]/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      pastiglie: /rotond/i.test(nome) ? 'Rotonde' : /quadrat/i.test(nome) ? 'Quadrate' : resto ? resto[0].toUpperCase() + resto.slice(1) : undefined,
      materiale: MATERIALI.find(([r]) => r.test(nome))?.[1],
    };
  }
  return {};
};
// Righe della tabella nella pagina dell'articolo
export const caratteristiche = (nome: string, cat: string, superficie?: string | null): [string, string][] => {
  const a = attributi(nome, cat, superficie), numero = a.misura && !isNaN(Number(a.misura));
  const righe: [string, string | undefined | false][] = cat === 'freni'
    ? [['Forma', a.pastiglie], ['Materiale', a.materiale], ['Freno', !/tamburo/i.test(nome) && 'A disco'], ['Pezzi', 'Coppia']]
    : [['Misura', !numero && a.misura], ['Ruota', numero && `${a.misura}"`], ['Larghezza', a.spessore && `${a.spessore}"`],
      ['Battistrada', a.tipo === 'Tassellata' ? 'Tassellato' : a.tipo === 'Liscia' && 'Liscio'], ['Valvola', a.valvola]];
  return righe.filter((r): r is [string, string] => !!r[1]);
};
