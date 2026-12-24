-- Gioco: classifica con una riga per giocatore e dentro le sue corse del mese.
-- Da eseguire una volta nel SQL Editor di Supabase. Prende il posto di gioco_tutte_le_corse.sql. Non cancella iscritti né corse.
-- Classifica del mese: una riga per giocatore, in ordine di corsa migliore, con dentro le sue 30 corse migliori. I primi 100.
-- Solo per chi è iscritto e ha finito almeno una gara.
create or replace function public.gioco_classifica(p_codice uuid default null, p_mesi_fa int default 0)
returns json language sql stable security definer set search_path = public as $$
  with q as (select (date_trunc('month', now() at time zone 'Europe/Zurich') - make_interval(months => greatest(0, least(p_mesi_fa, 24))))::date as mese),
  c as (
    select c.giocatore, c.punti, c.mezzo, c.metri, c.secondi, c.arrivato, c.dettaglio, c.finita,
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
        'secondi', c.secondi, 'arrivato', c.arrivato, 'dettaglio', c.dettaglio) order by c.n) from c where c.giocatore = p.giocatore and c.n <= 30)) as riga
    from p join gioco_giocatori g on g.id = p.giocatore join c b on b.giocatore = p.giocatore and b.n = 1
    where p.posto <= 100 or g.codice = p_codice)
  select case when not exists (select 1 from gioco_corse c join gioco_giocatori g on g.id = c.giocatore where g.codice = p_codice and c.finita is not null)
  then json_build_object('bloccata', true, 'mese', (select to_char(mese, 'YYYY-MM') from q))
  else json_build_object(
    'mese', (select to_char(mese, 'YYYY-MM') from q),
    'giocatori', (select count(*) from p),
    'primi', coalesce((select json_agg(riga order by posto) from r where posto <= 100), '[]'::json),
    'io', (select riga from r where io)) end;
$$;

notify pgrst, 'reload schema';
