-- Leads table for Supabase (run in the SQL editor). The API writes with the service-role key,
-- so keep Row Level Security ON and add no public policies.
create table if not exists public.leads (
  id uuid primary key,
  received_at timestamptz not null default now(),
  form_type text not null,
  full_name text not null,
  mobile text not null,
  email text,
  location text,
  property_type text,
  budget text,
  land_area text,
  preferred_date text,
  preferred_time text,
  message text,
  source_page text not null,
  property_id text,
  property_title text,
  utm jsonb,
  consent boolean not null default true,
  status text not null default 'new'   -- new | contacted | visit-booked | closed
);
alter table public.leads enable row level security;
create index if not exists leads_received_idx on public.leads (received_at desc);
