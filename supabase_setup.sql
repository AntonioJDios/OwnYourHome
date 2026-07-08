-- ============================================================
--  Configuración de Supabase para "Clasificación de los peques"
--  Ejecuta TODO este script en:  Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1) Tabla que guarda TODO el estado de la app en una sola fila (id = 1),
--    en una columna JSON. Es el equivalente a tu "JSON compartido".
create table if not exists public.estado (
  id         int primary key,
  data       jsonb not null default '{"children":[],"tasks":[],"entries":[]}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2) Creamos la fila inicial (si no existe).
insert into public.estado (id, data)
values (1, '{"children":[],"tasks":[],"entries":[]}'::jsonb)
on conflict (id) do nothing;

-- 3) Seguridad a nivel de fila (RLS).
alter table public.estado enable row level security;

-- 4) Políticas de acceso para la clave pública (anon).
--    Para una app familiar permitimos leer y escribir la fila.
--    (Cualquiera que tenga la URL + la clave anon podría leer/escribir;
--     es aceptable para uso familiar. Ver nota de seguridad en el README.)
drop policy if exists "familia_select" on public.estado;
drop policy if exists "familia_insert" on public.estado;
drop policy if exists "familia_update" on public.estado;

create policy "familia_select" on public.estado
  for select using (true);

create policy "familia_insert" on public.estado
  for insert with check (true);

create policy "familia_update" on public.estado
  for update using (true) with check (true);

-- 5) (Opcional) Habilitar "Realtime" para que los cambios se vean al
--    instante en todos los dispositivos. También puedes activarlo desde
--    Supabase → Database → Replication → supabase_realtime.
alter publication supabase_realtime add table public.estado;
