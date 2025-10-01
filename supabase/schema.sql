create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  wallet text unique,
  email text unique,
  username text unique,
  tier text default 'FREE',
  created_at timestamp default now()
);
create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text not null,
  category text not null,
  brand text,
  model text,
  year int,
  current_value numeric,
  initial_value numeric,
  currency text default 'EUR',
  rarity text,
  condition int,
  description text,
  images jsonb default '[]'::jsonb,
  ml_forecast jsonb,
  created_at timestamp default now()
);
