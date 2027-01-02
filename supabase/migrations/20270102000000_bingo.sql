-- The goals bingo: one row per square. Squares are put in by hand, so the page may read and change them but not add or remove any.
create table public.bingo_squares (
  user_id uuid not null references auth.users (id) on delete cascade,
  square smallint not null check (square between 0 and 24),
  label text not null check (length(label) between 1 and 40),
  goal text not null default '' check (length(goal) <= 240),
  target integer not null default 1 check (target between 1 and 9999),
  unit text not null default '' check (length(unit) <= 40),
  count double precision not null default 0 check (count >= 0 and count <= target),
  done_on date,
  updated_at timestamptz not null default now(),
  primary key (user_id, square)
);
alter table public.bingo_squares enable row level security;
revoke all on public.bingo_squares from public, anon, authenticated;
grant select on public.bingo_squares to authenticated;
grant update (label, goal, target, unit, count, done_on, updated_at) on public.bingo_squares to authenticated;
create policy "Members read their squares" on public.bingo_squares for select to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')));
create policy "Members change their squares" on public.bingo_squares for update to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')))
  with check (user_id = (select auth.uid()) and (select private.is_member('bingo')));
