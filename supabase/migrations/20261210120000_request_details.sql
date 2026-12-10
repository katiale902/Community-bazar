-- Fields the Post screen collects that the initial table did not have.
-- Assumes public.requests is still empty (the initial migration has not been used in production).
alter table public.requests
  add column location text not null check (char_length(btrim(location)) between 2 and 120),
  add column budget text check (budget is null or char_length(btrim(budget)) between 1 and 40),
  add column request_type text not null default 'paid' check (request_type in ('free','paid','recommendation'));

grant insert(location,budget,request_type), update(location,budget,request_type) on public.requests to authenticated;
