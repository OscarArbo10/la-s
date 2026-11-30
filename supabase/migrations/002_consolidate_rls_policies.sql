-- Consolidate duplicate permissive SELECT policies for authenticated role
drop policy if exists "Public read active categories" on public.categories;
drop policy if exists "Admin read all categories" on public.categories;

create policy "Public read active categories"
  on public.categories for select
  to anon
  using (is_active = true);

create policy "Authenticated read categories"
  on public.categories for select
  to authenticated
  using (
    is_active = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Public read active products" on public.products;
drop policy if exists "Admin read all products" on public.products;

create policy "Public read active products"
  on public.products for select
  to anon
  using (is_active = true);

create policy "Authenticated read products"
  on public.products for select
  to authenticated
  using (
    is_active = true
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
