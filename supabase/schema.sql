-- ==================== PROFILES TABLE ====================
-- Create a table for user profiles with complete fields
create table if not exists public.profiles (
  -- Primary identification
  id uuid references auth.users on delete cascade not null primary key,
  email text not null, -- Now required
  
  -- User information
  full_name text,
  phone text,
  
  -- Subscription & Payment
  subscription_tier text not null default 'free' check (subscription_tier in ('free', 'pending_verification', 'pro')),
  razorpay_payment_id text,
  razorpay_order_id text, -- Track orders too
  payment_verified_at timestamp with time zone,
  payment_amount_inr integer, -- Amount in paise (₹999 = 99900)
  
  -- Timestamps
  last_sign_in_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==================== INDEXES FOR PERFORMANCE ====================
create index if not exists idx_profiles_email on public.profiles(email);
create index if not exists idx_profiles_subscription_tier on public.profiles(subscription_tier);
create index if not exists idx_profiles_payment_id on public.profiles(razorpay_payment_id);

-- ==================== ROW LEVEL SECURITY (RLS) ====================
alter table public.profiles enable row level security;

-- DROP existing policies if they exist
drop policy if exists "Public profiles are viewable by everyone." on profiles;
drop policy if exists "Users can insert their own profile." on profiles;
drop policy if exists "Users can update own profile." on profiles;

-- Policy: Users can view their own profile
create policy "Users can view own profile"
  on profiles for select
  using ( auth.uid() = id );

-- Policy: Admins can view all profiles (email-based, configure via environment)
-- Note: For better security, create an 'admin_users' table instead
create policy "Admins can view all profiles"
  on profiles for select
  using ( 
    email in (
      -- Add admin emails here or use environment variable
      'akg4272@gmail.com' -- Replace with your admin email
    )
  );

-- Policy: Users can insert their own profile (during signup)
create policy "Users can insert own profile"
  on profiles for insert
  with check ( auth.uid() = id );

-- Policy: Users can update their own profile
create policy "Users can update own profile"
  on profiles for update
  using ( auth.uid() = id )
  with check ( auth.uid() = id );

-- Policy: Admins can update any profile (for Pro upgrades)
create policy "Admins can update any profile"
  on profiles for update
  using (
    auth.uid() in (
      select id from profiles where email in ('akg4272@gmail.com')
    )
  );

-- ==================== AUTO-UPDATE TIMESTAMP ====================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_updated_at
  before update on public.profiles
  for each row
  execute function handle_updated_at();

-- ==================== AUTO-CREATE PROFILE ON SIGNUP ====================
-- This trigger automatically creates a profile entry when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, last_sign_in_at)
  values (new.id, new.email, new.last_sign_in_at)
  on conflict (id) do update
    set last_sign_in_at = excluded.last_sign_in_at;
  return new;
end;
$$;

-- Drop old trigger if exists and create new one
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row 
  execute function public.handle_new_user();
