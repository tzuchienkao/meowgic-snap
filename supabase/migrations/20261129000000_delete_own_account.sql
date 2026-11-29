-- 刪除帳號（設定頁）: a signed-in member deletes their own auth user. See docs/database.md §5.
-- security definer: runs as the function owner (postgres), who may delete from auth.users; the
-- browser only has the anon key, so this is the one way in, and it only ever touches the caller
-- (auth.uid()). Signed out, auth.uid() is null and nothing is deleted.
-- Deleting the auth user also removes their sessions / identities (Supabase) and, through
-- records.user_id ... on delete cascade, all of their 兌換紀錄.

create or replace function public.delete_own_account()
returns void
language sql
volatile
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

-- Only signed-in members can call it
revoke execute on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
