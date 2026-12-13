# mindwile-site

The Mindwile website (mindwile.com), moved off Lovable. TanStack Start + Vite,
hosted on Vercel, data in Supabase.

## Stack

- **Hosting:** Vercel project `mindwile-site`. `vercel.json` installs with bun
  and builds with the Vercel Nitro preset.
- **Database, auth and storage:** Supabase project `zfmzzfvryotqzaguyife`
  (eu-north-1), connected to Vercel through the Supabase integration.
- **Static images:** `public/__l5e/assets-v1/` holds the files that the
  `src/assets/*.asset.json` manifests point to (on Lovable they came from
  Lovable's asset CDN).

## Environment variables

Set in Vercel. For local work, copy `.env.example` to `.env`.

| Variable | Where it comes from |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase integration (automatic) |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` | Set by hand; read at build time |
| `LOVABLE_API_KEY` | Not available outside Lovable; see below |

## Local development

```bash
bun install
bun run dev
```

## Database schema

The schema is the SQL in `supabase/migrations/` followed by
`drizzle/migrations/` (in that order). New schema changes go in a new
migration file.

## Still tied to Lovable

These features call Lovable services and do nothing without `LOVABLE_API_KEY`:

- Owner notification emails for the sample and GTM engineer forms
  (`src/lib/email-templates/send-email.ts`). Submissions are still saved.
- "Translate to English" in the post editor (`src/lib/translate.functions.ts`).
- `src/routes/lovable/email/*` (Lovable's auth email hook; Supabase sends its
  own auth emails now).
