-- Gioco: nome e telefono facoltativi. Da eseguire una volta nel SQL Editor di Supabase. Non cancella iscritti né corse.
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
