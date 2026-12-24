-- Gioco: dettaglio dei punti in classifica. Da eseguire una volta nel SQL Editor di Supabase. Non cancella iscritti né corse.
begin;
alter table public.gioco_corse add column if not exists dettaglio jsonb;

create or replace view public.gioco_punti_mese as
with m as (
  select distinct on (1, c.giocatore)
    date_trunc('month', c.finita at time zone 'Europe/Zurich')::date as mese, c.giocatore, c.punti, c.mezzo, c.secondi, c.arrivato, c.finita, c.id as corsa
  from public.gioco_corse c join public.gioco_giocatori g on g.id = c.giocatore and not g.bloccato
  where c.finita is not null and c.punti > 0
  order by 1, c.giocatore, c.punti desc, c.finita
)
select m.mese, m.giocatore, m.punti, m.mezzo, m.secondi, m.arrivato, m.finita,
  row_number() over (partition by m.mese order by m.punti desc, m.finita, m.giocatore)::int as posto, m.corsa from m;

-- Dettaglio dei punti: tiene solo le voci conosciute con due numeri, e solo se la somma dà il totale. Altrimenti resta vuoto
create or replace function public.gioco_dettaglio(d jsonb, p_punti int)
returns jsonb language plpgsql immutable set search_path = public as $$
declare k text; r jsonb := '{}'; tot numeric := 0;
begin
  if d is null or jsonb_typeof(d) <> 'object' then return null; end if;
  foreach k in array array['tempo','salti','capriole','monete','soste','turbo','batteria','stato','arrivo','cadute'] loop
    if d->k is null then continue; end if;
    if jsonb_typeof(d->k) <> 'array' or jsonb_array_length(d->k) <> 2 then return null; end if;
    if jsonb_typeof(d->k->0) <> 'number' or jsonb_typeof(d->k->1) <> 'number' then return null; end if;
    if abs((d->k->>0)::numeric) > 100000 or abs((d->k->>1)::numeric) > 100000 then return null; end if;
    r := r || jsonb_build_object(k, d->k); tot := tot + (d->k->>1)::numeric;
  end loop;
  if greatest(0, tot) <> p_punti then return null; end if;
  return r;
end $$;
revoke all on function public.gioco_dettaglio(jsonb, int) from public, anon, authenticated;

-- Fine corsa: rifiuta punteggi impossibili
drop function if exists public.gioco_arriva(uuid, uuid, int, int, numeric, boolean);
create or replace function public.gioco_arriva(p_codice uuid, p_corsa uuid, p_punti int, p_metri int, p_secondi numeric, p_arrivato boolean, p_dettaglio jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
declare c gioco_corse; fine constant int := 1500; -- lunghezza della mappa di gara, uguale a fix nel gioco
begin
  select x.* into c from gioco_corse x join gioco_giocatori g on g.id = x.giocatore
    where x.id = p_corsa and g.codice = p_codice for update of x;
  if c.id is null then raise exception 'CORSA_NON_TROVATA'; end if;
  if c.finita is not null then return; end if; -- già registrata (secondo invio)
  if p_punti is null or p_metri is null or p_secondi is null or p_arrivato is null
    or p_punti < 0 or p_metri < 0 or p_metri > fine or p_secondi <= 0
    or (p_arrivato and p_metri < fine - 10)
    or p_metri / p_secondi > 45
    or extract(epoch from now() - c.iniziata) < p_secondi * 0.9 - 3
    or p_punti > 3500 + p_metri * 5
  then raise exception 'PUNTEGGIO_NON_VALIDO'; end if;
  update gioco_corse set finita = now(), punti = p_punti, metri = p_metri, secondi = p_secondi, arrivato = p_arrivato,
    dettaglio = gioco_dettaglio(p_dettaglio, p_punti) where id = c.id;
end $$;

-- Classifica: nickname, punti e dettaglio della corsa migliore, e solo per chi è iscritto e ha finito almeno una gara.
create or replace function public.gioco_classifica(p_codice uuid default null, p_mesi_fa int default 0)
returns json language sql stable security definer set search_path = public as $$
  with q as (select (date_trunc('month', now() at time zone 'Europe/Zurich') - make_interval(months => greatest(0, least(p_mesi_fa, 24))))::date as mese),
  p as (select x.*, c.metri, c.dettaglio, g.nickname, coalesce(g.codice = p_codice, false) as io from gioco_punti_mese x join q using (mese) join gioco_giocatori g on g.id = x.giocatore join gioco_corse c on c.id = x.corsa)
  select case when not exists (select 1 from gioco_corse c join gioco_giocatori g on g.id = c.giocatore where g.codice = p_codice and c.finita is not null)
  then json_build_object('bloccata', true, 'mese', (select to_char(mese, 'YYYY-MM') from q))
  else json_build_object(
    'mese', (select to_char(mese, 'YYYY-MM') from q),
    'giocatori', (select count(*) from p),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nick', nickname, 'punti', punti, 'io', io,
      'mezzo', mezzo, 'metri', metri, 'secondi', secondi, 'arrivato', arrivato, 'dettaglio', dettaglio) order by posto) from p where posto <= 20), '[]'::json),
    'io', (select json_build_object('posto', posto, 'nick', nickname, 'punti', punti,
      'mezzo', mezzo, 'metri', metri, 'secondi', secondi, 'arrivato', arrivato, 'dettaglio', dettaglio) from p where io)) end;
$$;

do $$ declare f text; begin
  foreach f in array array['gioco_iscrivi(text,text,text,uuid)', 'gioco_parti(uuid,text)', 'gioco_arriva(uuid,uuid,int,int,numeric,boolean,jsonb)', 'gioco_classifica(uuid,int)', 'gioco_cancella(uuid)'] loop
    execute 'revoke all on function public.' || f || ' from public';
    execute 'grant execute on function public.' || f || ' to anon, authenticated';
  end loop;
end $$;
notify pgrst, 'reload schema';
commit;
