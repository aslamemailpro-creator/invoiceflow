-- Run this in Supabase SQL Editor to add email leads table
-- (Run AFTER the initial supabase-schema.sql)

create table if not exists public.email_leads (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  source text default 'try-page',
  created_at timestamp with time zone default now()
);

alter table public.email_leads enable row level security;

-- Allow inserts from anon (public API)
create policy "Anyone can insert email leads"
  on public.email_leads for insert
  with check (true);
