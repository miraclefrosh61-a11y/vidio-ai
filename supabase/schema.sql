create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.video_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Untitled video',
  prompt text not null default '',
  status text not null default 'draft' check (status in ('draft', 'queued', 'generating', 'ready', 'failed')),
  style text not null default 'Cinematic',
  duration integer not null default 10 check (duration between 1 and 120),
  aspect_ratio text not null default '16:9' check (aspect_ratio in ('16:9', '9:16', '1:1')),
  thumbnail_url text,
  video_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists video_projects_user_created_idx on public.video_projects (user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.video_projects enable row level security;

create policy "Users can read their own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "Users can insert their own profile" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "Users can update their own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Users can read their own video projects" on public.video_projects
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own video projects" on public.video_projects
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own video projects" on public.video_projects
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own video projects" on public.video_projects
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Optional profile row creation for newly registered users.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
