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
| `RESEND_API_KEY` | Resend integration in Vercel, or an API key from resend.com |
| `EMAIL_FROM` | Optional sender, default `Mindwile <noreply@mindwile.com>`; its domain must be verified in Resend |

## Local development

```bash
bun install
bun run dev
```

## Database schema

The schema is the SQL in `supabase/migrations/` followed by
`drizzle/migrations/` (in that order). New schema changes go in a new
migration file.

## Email and AI

- **Owner notifications** for the sample and GTM engineer forms are sent
  through Resend (`src/lib/email-templates/send-email.ts`). Without
  `RESEND_API_KEY` the submission is still saved; only the email is skipped.
- **Auth emails** (password reset, sign-up confirmation) are sent by Supabase.
  Point Supabase at Resend under Authentication → Emails → SMTP Settings.
- **"Translate to English"** in the post editor uses Claude through Vercel AI
  Gateway (`src/lib/translate.functions.ts`). On Vercel it needs no key; usage
  is billed to the Vercel team. Locally, set `AI_GATEWAY_API_KEY`.
