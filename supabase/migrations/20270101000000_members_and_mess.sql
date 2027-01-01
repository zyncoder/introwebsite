-- One project for every personal app. Signing in proves who someone is; private.members says which apps they may open.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table private.members (
  app text not null,
  email text not null check (email = lower(email)),
  primary key (app, email)
);
alter table private.members enable row level security;
revoke all on private.members from public, anon, authenticated;

-- Reads the address from the account itself, and only once it has been confirmed
create function private.is_member(wanted text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u
    join private.members m on m.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null and m.app = wanted
  );
$$;
revoke all on function private.is_member(text) from public, anon;
grant execute on function private.is_member(text) to authenticated;

-- The Mess: the week's plan, and the source it is worked out from
create table public.mess_plan (
  id text primary key,
  data jsonb not null,
  source text not null,
  updated_at timestamptz not null default now()
);
alter table public.mess_plan enable row level security;
revoke all on public.mess_plan from public, anon, authenticated;
grant select on public.mess_plan to authenticated;
create policy "Members read the plan" on public.mess_plan for select to authenticated
  using ((select private.is_member('mess')));

-- What is ticked, one row per list, so phone and laptop agree
create table public.mess_ticks (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  list text not null check (length(list) <= 40),
  value jsonb not null check (pg_column_size(value) < 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, list)
);
alter table public.mess_ticks enable row level security;
revoke all on public.mess_ticks from public, anon, authenticated;
grant select, insert, update on public.mess_ticks to authenticated;
create policy "Members read their ticks" on public.mess_ticks for select to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('mess')));
create policy "Members add their ticks" on public.mess_ticks for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_member('mess')));
create policy "Members change their ticks" on public.mess_ticks for update to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member('mess')))
  with check (user_id = (select auth.uid()) and (select private.is_member('mess')));
