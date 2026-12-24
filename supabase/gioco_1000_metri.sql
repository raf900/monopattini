-- La mappa di gara passa da 1500 a 1000 metri: arrivo e limite dei punti controllati sulla nuova lunghezza
create or replace function public.gioco_arriva(p_codice uuid, p_corsa uuid, p_punti int, p_metri int, p_secondi numeric, p_arrivato boolean, p_dettaglio jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
declare c gioco_corse; fine constant int := 1000; -- lunghezza della mappa di gara, uguale a fix nel gioco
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

-- L'app deve vedere subito la funzione aggiornata
notify pgrst, 'reload schema';
