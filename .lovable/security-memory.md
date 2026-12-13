# Security Memory

## App
Swedish content site (mindwile) with a public news section and an admin area for managing posts. Backend is Lovable Cloud (Supabase). Auth via email/password; roles stored in `public.user_roles` with `app_role` enum. Admin gate uses `public.has_role(uuid, app_role)`.

## Must never happen
- Anyone but an admin writing to `public.posts`.
- Roles being stored on `profiles`/`users` or being editable by end users (privilege escalation).
- Service role key reaching the client bundle.

## Scanner guidance
- `public.has_role(uuid, app_role)` is intentionally `SECURITY DEFINER` and callable by `authenticated`. It is the standard non-recursive pattern used inside RLS policies (e.g. on `public.posts`) and only returns a boolean about the caller's own roles. Do not flag `authenticated` EXECUTE on this function. `anon` EXECUTE has been revoked.
