-- Tro tàn trả mạng — bảng đồng bộ trạng thái phòng
create table if not exists public.room_states (
  room_code text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.room_states enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.room_states to anon, authenticated;

-- MVP: dùng mã phòng để chia sẻ một phòng chơi. Trước khi mở rộng công khai,
-- thay policy này bằng policy dựa trên Supabase Auth và room_members.
drop policy if exists "room state demo access" on public.room_states;
create policy "room state demo access"
  on public.room_states for all
  to anon, authenticated
  using (true)
  with check (true);

-- Bật Postgres Changes cho Realtime, không lỗi nếu đã bật từ trước.
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'room_states'
  ) then
    alter publication supabase_realtime add table public.room_states;
  end if;
end $$;
