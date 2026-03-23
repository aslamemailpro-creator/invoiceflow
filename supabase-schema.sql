-- Run this in your Supabase SQL editor to set up the database

-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  is_pro boolean default false,
  stripe_customer_id text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Profiles policies
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Invoices table
create table public.invoices (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  invoice_number text not null,
  date date not null,
  due_date date not null,
  from_name text not null default '',
  from_email text not null default '',
  from_address text not null default '',
  to_name text not null default '',
  to_email text not null default '',
  to_address text not null default '',
  items jsonb not null default '[]',
  notes text default '',
  tax_rate numeric default 0,
  currency text default '$',
  status text default 'draft' check (status in ('draft', 'sent', 'paid')),
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.invoices enable row level security;

-- Invoice policies (users can only access their own invoices)
create policy "Users can read own invoices"
  on public.invoices for select
  using (auth.uid() = user_id);

create policy "Users can create own invoices"
  on public.invoices for insert
  with check (auth.uid() = user_id);

create policy "Users can update own invoices"
  on public.invoices for update
  using (auth.uid() = user_id);

create policy "Users can delete own invoices"
  on public.invoices for delete
  using (auth.uid() = user_id);
