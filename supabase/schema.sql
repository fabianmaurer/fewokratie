create table if not exists public.fewo_ballots (
  poll_id text not null,
  voter text not null check (voter in ('Lea', 'Lorena', 'Tobias', 'Michelle', 'Fabian')),
  option_ids text[] not null,
  primary key (poll_id, voter)
);

alter table public.fewo_ballots enable row level security;

revoke all on public.fewo_ballots from public, anon, authenticated;
grant select, insert, update on public.fewo_ballots to anon;

drop policy if exists "Read ballots" on public.fewo_ballots;
create policy "Read ballots" on public.fewo_ballots for select to anon
  using (true);

drop policy if exists "Create ballots" on public.fewo_ballots;
create policy "Create ballots" on public.fewo_ballots for insert to anon
  with check (true);

drop policy if exists "Replace ballots" on public.fewo_ballots;
create policy "Replace ballots" on public.fewo_ballots for update to anon
  using (true) with check (true);
