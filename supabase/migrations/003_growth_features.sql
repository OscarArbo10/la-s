-- Nuevas capacidades: variantes seleccionables, video corto y contador de consultas WhatsApp
alter table public.products
  add column if not exists options jsonb not null default '[]'::jsonb,
  add column if not exists video_url text,
  add column if not exists inquiry_count integer not null default 0;

-- RPC segura para incrementar contador de consultas desde la tienda pública
create or replace function public.increment_product_inquiry(p_product_id bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.products
  set inquiry_count = inquiry_count + 1
  where id = p_product_id
    and is_active = true;
end;
$$;

revoke all on function public.increment_product_inquiry(bigint) from public;
grant execute on function public.increment_product_inquiry(bigint) to anon, authenticated;

-- Opciones sugeridas iniciales para las pulseras activas
update public.products
set options = '[{"label":"Color de hilo","values":["Negro","Rojo"]}]'::jsonb
where sku in ('LS-PU-001', 'LS-PU-002', 'LS-PU-003')
  and jsonb_array_length(options) = 0;
