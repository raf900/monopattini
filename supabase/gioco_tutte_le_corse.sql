-- Gioco: in classifica compaiono tutte le corse del mese, non solo la migliore di ogni giocatore.
-- Da eseguire una volta nel SQL Editor di Supabase, dopo gioco_dettaglio.sql. Non cancella iscritti né corse.
-- Classifica: tutte le corse del mese, le prime 100, con nickname, punti e dettaglio. Solo per chi è iscritto e ha finito almeno una gara.
create or replace function public.gioco_classifica(p_codice uuid default null, p_mesi_fa int default 0)
returns json language sql stable security definer set search_path = public as $$
  with q as (select (date_trunc('month', now() at time zone 'Europe/Zurich') - make_interval(months => greatest(0, least(p_mesi_fa, 24))))::date as mese),
  p as (
    select c.punti, c.mezzo, c.metri, c.secondi, c.arrivato, c.dettaglio, g.nickname, coalesce(g.codice = p_codice, false) as io,
      row_number() over (order by c.punti desc, c.finita, c.id)::int as posto
    from q, gioco_corse c join gioco_giocatori g on g.id = c.giocatore and not g.bloccato
    where c.punti > 0 and c.finita >= q.mese::timestamp at time zone 'Europe/Zurich'
      and c.finita < (q.mese + interval '1 month') at time zone 'Europe/Zurich')
  select case when not exists (select 1 from gioco_corse c join gioco_giocatori g on g.id = c.giocatore where g.codice = p_codice and c.finita is not null)
  then json_build_object('bloccata', true, 'mese', (select to_char(mese, 'YYYY-MM') from q))
  else json_build_object(
    'mese', (select to_char(mese, 'YYYY-MM') from q),
    'giocatori', (select count(*) from p),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nick', nickname, 'punti', punti, 'io', io,
      'mezzo', mezzo, 'metri', metri, 'secondi', secondi, 'arrivato', arrivato, 'dettaglio', dettaglio) order by posto) from p where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', posto, 'nick', nickname, 'punti', punti,
      'mezzo', mezzo, 'metri', metri, 'secondi', secondi, 'arrivato', arrivato, 'dettaglio', dettaglio) from p where io order by posto limit 1)) end;
$$;
notify pgrst, 'reload schema';
