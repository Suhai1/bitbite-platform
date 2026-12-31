-- Run once in the Supabase SQL editor. Stores numbers from people who ticked the box on bitbite.co.za.
create table public.leads (
  id bigint generated always as identity primary key,
  phone text not null check (phone ~ '^[1-9][0-9]{9,14}$'),
  consent text not null check (char_length(consent) between 20 and 300),  -- the exact words they agreed to
  created_at timestamptz not null default now()                          -- when they agreed
);
alter table public.leads enable row level security;
-- The website can add a number but can never read, change or delete one.
revoke all on public.leads from anon, authenticated;
grant insert (phone, consent) on public.leads to anon;
create policy "website can add a lead" on public.leads for insert to anon with check (true);

-- Lets the daily check-in (.github/workflows/keep-database-awake.yml) ask the database for the time.
create function public.ping() returns timestamptz language sql stable set search_path = '' as 'select now()';
revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
