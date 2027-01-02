-- The printed card's extras: a small task for when a square is drawn, its proof, prizes for each line, and the Sunday draw.
alter table public.bingo_squares
  add column prompt text not null default '' check (length(prompt) <= 160),
  add column proof text not null default '' check (length(proof) <= 80),
  add column combo boolean not null default false;
grant update (prompt, proof) on public.bingo_squares to authenticated;

create table public.bingo_prizes (
  user_id uuid not null references auth.users (id) on delete cascade,
  line smallint not null check (line between 0 and 9), -- rows 0 to 4, then columns 5 to 9
  prize text not null check (length(prize) between 1 and 80),
  primary key (user_id, line)
);
alter table public.bingo_prizes enable row level security;
revoke all on public.bingo_prizes from public, anon, authenticated;
grant select on public.bingo_prizes to authenticated;
create policy "Members read their prizes" on public.bingo_prizes for select to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')));

-- One square a week. A draw can't be changed, or it wouldn't be a draw.
create table public.bingo_draws (
  user_id uuid not null default auth.uid(),
  week date not null check (extract(isodow from week) = 7),
  square smallint not null,
  primary key (user_id, week),
  foreign key (user_id, square) references public.bingo_squares (user_id, square) on delete cascade
);
create index bingo_draws_square on public.bingo_draws (user_id, square);
alter table public.bingo_draws enable row level security;
revoke all on public.bingo_draws from public, anon, authenticated;
grant select on public.bingo_draws to authenticated;
grant insert (week, square) on public.bingo_draws to authenticated;
create policy "Members read their draws" on public.bingo_draws for select to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('bingo')));
create policy "Members add their draws" on public.bingo_draws for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_member('bingo')));
