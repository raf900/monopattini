-- 015: iscrizioni alla newsletter dalla homepage del sito.
-- Il sito (chiave anon) può solo chiamare iscrizione_newsletter: la tabella non è leggibile dall'esterno.
create table if not exists public.newsletter (
  id bigint generated always as identity primary key,
  email text not null unique,
  creato_il timestamptz not null default now()
);
alter table public.newsletter enable row level security;

-- lo staff collegato al gestionale può vedere e cancellare le iscrizioni
drop policy if exists newsletter_staff on public.newsletter;
create policy newsletter_staff on public.newsletter for all to authenticated using (true) with check (true);

create or replace function public.iscrizione_newsletter(p_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare e text := lower(trim(p_email));
begin
  if e is null or length(e) > 254 or e !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' then
    raise exception 'email non valida';
  end if;
  insert into public.newsletter (email) values (e) on conflict (email) do nothing;
end;
$$;

revoke all on function public.iscrizione_newsletter(text) from public;
grant execute on function public.iscrizione_newsletter(text) to anon, authenticated;
