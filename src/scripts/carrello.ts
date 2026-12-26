// Carrello dello Shop: salvato nel browser (localStorage), nessun account.
// Ogni riga: { slug, qty }. Prezzi e nomi si leggono sempre dai dati del sito, mai dal browser.
export type Riga = { slug: string; qty: number };
const KEY = 'carrello';

export const leggi = (): Riga[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((r) => r && typeof r.slug === 'string' && r.qty > 0) : [];
  } catch { return []; }
};

const salva = (righe: Riga[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(righe)); } catch {}
  document.dispatchEvent(new CustomEvent('carrello', { detail: righe }));
};

// Buono con l'importo scelto dal cliente: la riga è buono-<importo> e il prezzo si ricava da lì.
// null se non è un importo intero tra min e max (`libero` del buono in site.js)
export const buonoLibero = (slug: string, { min, max }: { min: number; max: number }) => {
  const n = Number(/^buono-([1-9]\d*)$/.exec(slug)?.[1]);
  return n >= min && n <= max ? { name: `Buono CHF ${n}`, price: n, max: 99, mezzo: false, buono: true } : null;
};

// max = pezzi disponibili: non si può mettere nel carrello più di quanti ne abbiamo
export const aggiungi = (slug: string, qty = 1, max = 99) => {
  const righe = leggi();
  const r = righe.find((x) => x.slug === slug);
  if (r) r.qty = Math.min(max, r.qty + qty);
  else righe.push({ slug, qty: Math.min(max, qty) });
  salva(righe);
};

export const imposta = (slug: string, qty: number) => {
  salva(leggi().map((r) => (r.slug === slug ? { ...r, qty } : r)).filter((r) => r.qty > 0));
};

export const svuota = () => salva([]);

export const pezzi = () => leggi().reduce((n, r) => n + r.qty, 0);

// Spedizione scelta nella pagina del prodotto o nel carrello (id di `spedizioni` in site.js, o 'ritiro')
const KEY_SPED = 'spedizione';
export const spedizioneScelta = (): string => { try { return localStorage.getItem(KEY_SPED) || ''; } catch { return ''; } };
export const scegliSpedizione = (id: string) => { try { localStorage.setItem(KEY_SPED, id); } catch {} };
