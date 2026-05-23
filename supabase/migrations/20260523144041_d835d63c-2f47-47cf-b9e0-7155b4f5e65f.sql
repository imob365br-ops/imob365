CREATE OR REPLACE FUNCTION public.public_solicitar_visita(_imovel_id uuid, _data_hora timestamp with time zone, _nome text, _email text, _telefone text, _mensagem text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _tenant uuid;
  _corretor uuid;
  _lead_id uuid;
  _visita_id uuid;
  _recentes int;
  _imovel RECORD;
  _endereco text;
  _data_fmt text;
  _html text;
BEGIN
  IF length(coalesce(_nome,'')) < 2 THEN RAISE EXCEPTION 'Nome obrigatório'; END IF;
  IF length(coalesce(_nome,'')) > 200 THEN RAISE EXCEPTION 'Nome muito longo'; END IF;
  IF coalesce(length(_email),0) > 255 OR coalesce(length(_telefone),0) > 40 OR coalesce(length(_mensagem),0) > 2000 THEN
    RAISE EXCEPTION 'Campos excedem limite';
  END IF;
  IF _data_hora < now() THEN RAISE EXCEPTION 'Data/hora inválida'; END IF;
  IF _data_hora > now() + interval '90 days' THEN RAISE EXCEPTION 'Data muito distante'; END IF;

  IF coalesce(_email,'') <> '' OR coalesce(_telefone,'') <> '' THEN
    SELECT count(*) INTO _recentes
    FROM public.visitas v
    WHERE v.created_at > now() - interval '24 hours'
      AND v.status IN ('agendada','confirmada')
      AND (
        (coalesce(_email,'') <> '' AND lower(v.visitante_email) = lower(_email))
        OR (coalesce(_telefone,'') <> '' AND regexp_replace(coalesce(v.visitante_telefone,''),'\D','','g') = regexp_replace(_telefone,'\D','','g'))
      );
    IF _recentes >= 3 THEN
      RAISE EXCEPTION 'Muitas solicitações recentes. Tente novamente em algumas horas.';
    END IF;
  END IF;

  SELECT * INTO _imovel FROM public.imoveis WHERE id = _imovel_id AND publicado = true AND status = 'ativo';
  IF NOT FOUND THEN RAISE EXCEPTION 'Imóvel não encontrado'; END IF;
  _tenant := _imovel.tenant_id;
  _corretor := _imovel.corretor_responsavel_id;
  IF _corretor IS NULL THEN _corretor := public.assign_lead_round_robin(_tenant); END IF;

  INSERT INTO public.leads(tenant_id, imovel_id, corretor_id, nome, email, telefone, mensagem, origem, status)
  VALUES (_tenant, _imovel_id, _corretor, _nome,
          nullif(_email,''), nullif(_telefone,''),
          coalesce(nullif(_mensagem,''), 'Solicitação de visita pelo site'),
          'site', 'novo')
  RETURNING id INTO _lead_id;

  INSERT INTO public.visitas(
    tenant_id, imovel_id, lead_id, corretor_id, data_hora, status,
    visitante_nome, visitante_email, visitante_telefone, observacoes
  ) VALUES (
    _tenant, _imovel_id, _lead_id, _corretor, _data_hora, 'agendada',
    _nome, nullif(_email,''), nullif(_telefone,''), nullif(_mensagem,'')
  ) RETURNING id INTO _visita_id;

  -- Lembrete imediato quando o cron 22-26h não vai pegar a tempo
  IF coalesce(_email,'') <> '' AND _data_hora < now() + interval '24 hours' THEN
    _endereco := concat_ws(', ',
      nullif(concat_ws(' ', _imovel.endereco_logradouro, _imovel.endereco_numero), ' '),
      _imovel.endereco_bairro,
      _imovel.endereco_cidade
    );
    _data_fmt := to_char(_data_hora AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI');
    _html := format(
      '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;color:#1a1a1a">' ||
      '<h2 style="margin:0 0 12px">Olá, %s!</h2>' ||
      '<p style="color:#555">Sua visita está confirmada para <strong>%s</strong>.</p>' ||
      '<div style="border:1px solid #e5e7eb;border-radius:8px;padding:16px;margin:12px 0">' ||
      '<p style="margin:0 0 6px"><strong>Imóvel:</strong> %s</p>' ||
      '<p style="margin:0"><strong>Endereço:</strong> %s</p>' ||
      '</div></div>',
      coalesce(_nome,'visitante'), _data_fmt, coalesce(_imovel.titulo,'imóvel'), _endereco
    );
    PERFORM public.enqueue_email('transactional_emails', jsonb_build_object(
      'to', _email,
      'subject', 'Lembrete: visita em ' || _data_fmt,
      'html', _html,
      'label', 'lembrete_visita',
      'sender_domain', 'notify.imob365.com.br',
      'from', 'imob365 <no-reply@notify.imob365.com.br>',
      'purpose', 'transactional',
      'message_id', gen_random_uuid()::text
    ));
    UPDATE public.visitas SET lembrete_enviado_at = now() WHERE id = _visita_id;
  END IF;

  RETURN _visita_id;
END;
$function$;