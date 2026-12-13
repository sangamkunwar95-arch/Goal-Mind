# GoalMind

A members-only football insights dashboard built with React, Vite and Supabase Auth.

## Important status
This is an initial frontend starter. The fixture and prediction content is **illustrative demo data**, not live fixtures or verified predictions. No football data provider, prediction model, database tables, saved-pick persistence or accuracy calculation has been connected yet.

## Run locally
1. Install Node.js (LTS).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and publishable/anon key.
5. Run `npm run dev`.

## Supabase
- Enable Google provider in Authentication → Sign In / Providers.
- Add your deployed site URL and local `http://localhost:5173` to Authentication → URL Configuration → Redirect URLs.
- Set the Vercel environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Never put a Supabase service-role key or Google OAuth client secret in frontend code or GitHub.

## Vercel
Import this repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`. Add the two VITE_ environment variables in Project Settings → Environment Variables, then redeploy.

## Before public launch
- Replace placeholder support email in `public/privacy.html` and `public/terms.html`.
- Review legal pages and complete Google OAuth consent screen requirements.
- Configure Supabase Row Level Security before storing member data.
- Connect a licensed/reliable football data provider and implement tested prediction and result-settlement logic.
- Do not advertise demo estimates as live or proven predictions.
