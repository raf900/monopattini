// Indirizzo e chiave pubblica di Supabase per il gioco, che è una pagina statica in public/gioco
export const GET = () => {
  const url = (import.meta.env.PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/+$/, '').replace(/\/(rest|storage)\/v1$/, '');
  const key = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '').trim();
  return new Response(`window.SITO=${JSON.stringify({ url, key })};`, { headers: { 'Content-Type': 'text/javascript' } });
};
