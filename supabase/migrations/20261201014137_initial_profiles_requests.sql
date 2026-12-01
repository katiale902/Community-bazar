create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check (char_length(btrim(display_name)) between 2 and 80),
 created_at timestamptz not null default now()
);
create table public.requests (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 title text not null check (char_length(btrim(title)) between 3 and 100),
 description text not null check (char_length(btrim(description)) between 10 and 2000),
 category text not null check (char_length(btrim(category)) between 1 and 80),
 status text not null default 'open' check (status in ('open','closed')),
 created_at timestamptz not null default now()
);
create index requests_author_idx on public.requests(author_id);
create index requests_feed_idx on public.requests(status,created_at desc);
alter table public.profiles enable row level security;
alter table public.requests enable row level security;
revoke all on public.profiles,public.requests from public,anon,authenticated;
grant select on public.profiles,public.requests to authenticated;
grant insert(id,display_name),update(display_name) on public.profiles to authenticated;
grant insert(author_id,title,description,category),update(title,description,category,status),delete on public.requests to authenticated;
create policy profiles_read on public.profiles for select to authenticated using ((select auth.uid()) is not null and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy profiles_insert on public.profiles for insert to authenticated with check (id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy profiles_update on public.profiles for update to authenticated using (id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)) with check (id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy requests_read on public.requests for select to authenticated using ((select auth.uid()) is not null and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false) and (status='open' or author_id=(select auth.uid())));
create policy requests_insert on public.requests for insert to authenticated with check (author_id=(select auth.uid()) and status='open' and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy requests_update on public.requests for update to authenticated using (author_id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)) with check (author_id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy requests_delete on public.requests for delete to authenticated using (author_id=(select auth.uid()) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
