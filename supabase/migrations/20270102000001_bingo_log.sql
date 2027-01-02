-- What was done towards each square, and when. A square's count is the sum of its entries.
create table public.bingo_log (
  id uuid primary key,
  user_id uuid not null default auth.uid(),
  square smallint not null,
  day date not null check (day between '2026-01-01' and '2028-12-31'),
  amount double precision not null default 1 check (amount > 0 and amount <= 9999),
  note text not null default '' check (length(note) <= 200),
  created_at timestamptz not null default now(),
  foreign key (user_id, square) references public.bingo_squares (user_id, square) on delete cascade
);
create index bingo_log_square on public.bingo_log (user_id, square);
alter table public.bingo_log enable row level security;
revoke all on public.bingo_log from public, anon, authenticated;
grant select, delete on public.bingo_log to authenticated;
grant insert (id, square, day, amount, note) on public.bingo_log to authenticated;
create policy "Members read their entries" on public.bingo_log for select to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')));
create policy "Members add their entries" on public.bingo_log for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_member('bingo')));
create policy "Members remove their entries" on public.bingo_log for delete to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')));
