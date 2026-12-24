-- Classifica mensile del gioco Scooter climb racing (monopattini.ch/gioco).
-- Da eseguire una volta nel SQL Editor di Supabase. Si può rieseguire: non cancella i dati.
-- Il sito (chiave anon) può solo chiamare le funzioni gioco_*: nomi e telefoni non sono leggibili dall'esterno.
create table if not exists public.gioco_giocatori (
  id uuid primary key default gen_random_uuid(),
  codice uuid not null unique default gen_random_uuid(), -- segreto, resta nel browser del giocatore
  nickname text not null,
  nome text not null, -- facoltativo, vuoto se non c'è
  telefono text not null, -- facoltativo, solo per contattare chi vince
  bloccato boolean not null default false, -- true = fuori dalla classifica
  creato_il timestamptz not null default now()
);
create unique index if not exists gioco_nickname_unico on public.gioco_giocatori (lower(nickname));

create table if not exists public.gioco_corse (
  id uuid primary key default gen_random_uuid(),
  giocatore uuid not null references public.gioco_giocatori(id) on delete cascade,
  mezzo text not null default '',
  iniziata timestamptz not null default now(),
  finita timestamptz,
  punti integer not null default 0,
  metri integer not null default 0,
  secondi numeric not null default 0,
  arrivato boolean not null default false,
  dettaglio jsonb -- per ogni voce [valore, punti], vuoto nelle corse più vecchie
);
alter table public.gioco_corse add column if not exists dettaglio jsonb;
alter table public.gioco_corse add column if not exists offline boolean not null default false; -- fatta senza connessione: in classifica sì, per il premio no
create index if not exists gioco_corse_mese on public.gioco_corse (finita, giocatore);
create index if not exists gioco_corse_giocatore on public.gioco_corse (giocatore);

-- nessuna policy: le tabelle si vedono solo dal pannello di Supabase
alter table public.gioco_giocatori enable row level security;
alter table public.gioco_corse enable row level security;
revoke all on public.gioco_giocatori, public.gioco_corse from anon, authenticated;

-- Per il premio vale la corsa migliore del mese di ogni giocatore, tranne quelle offline. A parità di punti vince chi li ha fatti prima.
create or replace view public.gioco_punti_mese as
with m as (
  select distinct on (1, c.giocatore)
    date_trunc('month', c.finita at time zone 'Europe/Zurich')::date as mese, c.giocatore, c.punti, c.mezzo, c.secondi, c.arrivato, c.finita, c.id as corsa
  from public.gioco_corse c join public.gioco_giocatori g on g.id = c.giocatore and not g.bloccato
  where c.finita is not null and c.punti > 0 and not c.offline
  order by 1, c.giocatore, c.punti desc, c.finita
)
select m.mese, m.giocatore, m.punti, m.mezzo, m.secondi, m.arrivato, m.finita,
  row_number() over (partition by m.mese order by m.punti desc, m.finita, m.giocatore)::int as posto, m.corsa from m;

-- Per te: i primi di ogni mese con nome e telefono. Table Editor > gioco_vincitori
create or replace view public.gioco_vincitori as
select to_char(p.mese, 'YYYY-MM') as mese, p.posto, g.nickname, g.nome, g.telefono, p.punti, p.mezzo, p.secondi, p.arrivato, p.finita, g.id as giocatore
from public.gioco_punti_mese p join public.gioco_giocatori g on g.id = p.giocatore
where p.posto <= 10 order by p.mese desc, p.posto;
revoke all on public.gioco_punti_mese, public.gioco_vincitori from anon, authenticated;

-- Iscrizione (p_codice vuoto) o modifica dei propri dati. Nome e telefono sono facoltativi
create or replace function public.gioco_iscrivi(p_nickname text, p_nome text, p_telefono text, p_codice uuid default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  n text := regexp_replace(trim(coalesce(p_nickname, '')), '\s+', ' ', 'g');
  r text := regexp_replace(trim(coalesce(p_nome, '')), '\s+', ' ', 'g');
  e text := regexp_replace(coalesce(p_telefono, ''), '[^0-9+]', '', 'g');
  k uuid;
begin
  if n !~ '^[[:alnum:]][[:alnum:] ._-]{1,15}$' then raise exception 'NICK_NON_VALIDO'; end if;
  if r <> '' and length(r) not between 3 and 80 then raise exception 'NOME_NON_VALIDO'; end if;
  e := regexp_replace(regexp_replace(e, '^00', '+'), '^0', '+41'); -- 079... diventa +4179...
  if e <> '' and e !~ '^\+?[0-9]{9,15}$' then raise exception 'TEL_NON_VALIDO'; end if;
  if p_codice is not null then
    update gioco_giocatori set nickname = n, nome = r, telefono = e where codice = p_codice returning codice into k;
    if k is null then raise exception 'NON_ISCRITTO'; end if;
    return k;
  end if;
  if (select count(*) from gioco_giocatori where creato_il > now() - interval '1 hour') >= 200 then raise exception 'TROPPE_RICHIESTE'; end if;
  insert into gioco_giocatori (nickname, nome, telefono) values (n, r, e) returning codice into k;
  return k;
exception when unique_violation then raise exception 'NICK_OCCUPATO';
end $$;

-- Inizio corsa: serve a controllare che la durata sia vera
create or replace function public.gioco_parti(p_codice uuid, p_mezzo text)
returns uuid language plpgsql security definer set search_path = public as $$
declare g uuid; k uuid;
begin
  select id into g from gioco_giocatori where codice = p_codice;
  if g is null then raise exception 'NON_ISCRITTO'; end if;
  delete from gioco_corse where giocatore = g and finita is null;
  insert into gioco_corse (giocatore, mezzo) values (g, left(coalesce(p_mezzo, ''), 12)) returning id into k;
  return k;
end $$;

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

-- La versione senza dettaglio non serve più
drop function if exists public.gioco_arriva(uuid, uuid, int, int, numeric, boolean);

-- Punteggi possibili: lunghezza della mappa (uguale a fix nel gioco), velocità, punti e tempo minimo per arrivare.
-- Il tempo migliore ottenuto nelle prove automatiche con tutti i potenziamenti è 67 secondi: sotto i 60 la gara è annullata
create or replace function public.gioco_valida(p_punti int, p_metri int, p_secondi numeric, p_arrivato boolean)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(p_punti >= 0 and p_metri between 0 and 1000 and p_secondi > 0
    and (not p_arrivato or p_metri >= 990 and p_secondi >= 60)
    and p_metri / p_secondi <= 45 and p_punti <= 3500 + p_metri * 5, false);
$$;
revoke all on function public.gioco_valida(int, int, numeric, boolean) from public, anon, authenticated;

-- Fine corsa: rifiuta punteggi impossibili
create or replace function public.gioco_arriva(p_codice uuid, p_corsa uuid, p_punti int, p_metri int, p_secondi numeric, p_arrivato boolean, p_dettaglio jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
declare c gioco_corse;
begin
  select x.* into c from gioco_corse x join gioco_giocatori g on g.id = x.giocatore
    where x.id = p_corsa and g.codice = p_codice for update of x;
  if c.id is null then raise exception 'CORSA_NON_TROVATA'; end if;
  if c.finita is not null then return; end if; -- già registrata (secondo invio)
  if not gioco_valida(p_punti, p_metri, p_secondi, p_arrivato) or extract(epoch from now() - c.iniziata) < p_secondi * 0.9 - 3
  then raise exception 'PUNTEGGIO_NON_VALIDO'; end if;
  update gioco_corse set finita = now(), punti = p_punti, metri = p_metri, secondi = p_secondi, arrivato = p_arrivato,
    dettaglio = gioco_dettaglio(p_dettaglio, p_punti) where id = c.id;
end $$;

-- Corsa fatta senza connessione e inviata dopo. La durata non si può controllare, quindi è segnata offline e non vale per il premio.
-- p_chiave è scelta dal gioco: se lo stesso invio arriva due volte, la corsa resta una. Conta nel mese in cui arriva
create or replace function public.gioco_offline(p_codice uuid, p_chiave uuid, p_mezzo text, p_punti int, p_metri int, p_secondi numeric, p_arrivato boolean, p_dettaglio jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
declare g uuid;
begin
  select id into g from gioco_giocatori where codice = p_codice for update;
  if g is null then raise exception 'NON_ISCRITTO'; end if;
  if p_chiave is null or not gioco_valida(p_punti, p_metri, p_secondi, p_arrivato) then raise exception 'PUNTEGGIO_NON_VALIDO'; end if;
  if (select count(*) from gioco_corse where giocatore = g and offline and finita > now() - interval '1 day') >= 100 then raise exception 'TROPPE_RICHIESTE'; end if;
  insert into gioco_corse (id, giocatore, mezzo, iniziata, finita, punti, metri, secondi, arrivato, dettaglio, offline)
  values (p_chiave, g, left(coalesce(p_mezzo, ''), 12), now(), now(), p_punti, p_metri, p_secondi, p_arrivato, gioco_dettaglio(p_dettaglio, p_punti), true)
  on conflict (id) do nothing;
end $$;

-- Classifica del mese: una riga per giocatore, in ordine di corsa migliore, con dentro le sue 30 corse migliori. I primi 100.
-- Solo per chi è iscritto e ha finito almeno una gara.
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
  select case when not exists (select 1 from gioco_corse c join gioco_giocatori g on g.id = c.giocatore where g.codice = p_codice and c.finita is not null)
  then json_build_object('bloccata', true, 'mese', (select to_char(mese, 'YYYY-MM') from q))
  else json_build_object(
    'mese', (select to_char(mese, 'YYYY-MM') from q),
    'giocatori', (select count(*) from p),
    'primi', coalesce((select json_agg(riga order by posto) from r where posto <= 100), '[]'::json),
    'io', (select riga from r where io)) end;
$$;

-- Il giocatore cancella tutti i suoi dati
create or replace function public.gioco_cancella(p_codice uuid)
returns void language sql security definer set search_path = public as $$
  delete from gioco_giocatori where codice = p_codice;
$$;

do $$ declare f text; begin
  foreach f in array array['gioco_iscrivi(text,text,text,uuid)', 'gioco_parti(uuid,text)', 'gioco_arriva(uuid,uuid,int,int,numeric,boolean,jsonb)', 'gioco_offline(uuid,uuid,text,int,int,numeric,boolean,jsonb)', 'gioco_classifica(uuid,int)', 'gioco_cancella(uuid)'] loop
    execute 'revoke all on function public.' || f || ' from public';
    execute 'grant execute on function public.' || f || ' to anon, authenticated';
  end loop;
end $$;
notify pgrst, 'reload schema';
