-- Fields the Post screen collects that the initial table did not have.
-- Assumes public.requests is still empty (the initial migration has not been used in production).
--
-- Every text column is limited by its stored length and must not start or end with whitespace.
-- Checking only the trimmed length would let a direct API call store huge whitespace-padded
-- values that every feed reader then downloads.

alter table public.requests
  add column location text not null
    constraint requests_location_check
    check (location = btrim(location, E' \t\r\n') and char_length(location) between 2 and 120),
  add column budget text
    constraint requests_budget_check
    check (budget is null or (budget = btrim(budget, E' \t\r\n') and char_length(budget) between 1 and 40)),
  add column request_type text not null default 'paid'
    constraint requests_request_type_check
    check (request_type in ('free','paid','recommendation'));

-- Close the same gap on the columns from the initial migration.
alter table public.requests
  add constraint requests_title_stored_check
    check (title = btrim(title, E' \t\r\n') and char_length(title) between 3 and 100),
  add constraint requests_description_stored_check
    check (description = btrim(description, E' \t\r\n') and char_length(description) between 10 and 2000),
  add constraint requests_category_stored_check
    check (category = btrim(category, E' \t\r\n') and char_length(category) between 1 and 80);

alter table public.profiles
  add constraint profiles_display_name_stored_check
    check (display_name = btrim(display_name, E' \t\r\n') and char_length(display_name) between 2 and 80);

grant insert(location,budget,request_type), update(location,budget,request_type) on public.requests to authenticated;
