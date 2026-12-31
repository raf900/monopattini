-- La classifica del gioco si vede anche senza iscriversi e senza aver corso.
-- Da eseguire una volta nel SQL Editor di Supabase. Cambia solo la lettura: gare, iscritti e punteggi restano come sono.
create or replace function public.gioco_classifica(p_codice uuid default null, p_mesi_fa int default 0)
returns json language sql stable security definer set search_path = public as $$
  with q as (select (date_trunc('month', now() at time zone 'Europe/Zurich') - make_interval(months => greatest(0, least(p_mesi_fa, 24))))::date as mese),
  c as (
    select c.giocatore, c.punti, c.mezzo, c.metri, c.secondi, c.arrivato, c.dettaglio, c.offline, c.finita,
      row_number() over (partition by c.giocatore order by c.punti desc, c.finita, c.id) as n
    from q, gioco_corse c join gioco_giocatori g on g.id = c.giocatore and not g.bloccato
    where c.punti > 0 and c.finita >= q.mese::timestamp at time zone 'Europe/Zurich'
      and c.finita < (q.mese + interval '1 month') at time zone 'Europe/Zurich'),
  p as (
    select giocatore, max(punti) as punti, count(*) as gare, row_number() over (order by max(punti) desc, min(finita) filter (where n = 1), giocatore)::int as posto
    from c group by giocatore),
  r as (
    select p.posto, coalesce(g.codice = p_codice, false) as io, json_build_object('posto', p.posto, 'nick', g.nickname, 'punti', p.punti, 'io', coalesce(g.codice = p_codice, false),
      'gare', p.gare, 'metri', b.metri, 'corse', (select json_agg(json_build_object('punti', c.punti, 'mezzo', c.mezzo, 'metri', c.metri,
        'secondi', c.secondi, 'arrivato', c.arrivato, 'offline', c.offline, 'dettaglio', c.dettaglio) order by c.n) from c where c.giocatore = p.giocatore and c.n <= 30)) as riga
    from p join gioco_giocatori g on g.id = p.giocatore join c b on b.giocatore = p.giocatore and b.n = 1
    where p.posto <= 100 or g.codice = p_codice)
  select json_build_object(
    'mese', (select to_char(mese, 'YYYY-MM') from q),
    'giocatori', (select count(*) from p),
    'primi', coalesce((select json_agg(riga order by posto) from r where posto <= 100), '[]'::json),
    'io', (select riga from r where io));
$$;
