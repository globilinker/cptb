# CPTB website

Official multilingual website for the Centre pour les Talents au Burundi. The site presents CPTB's programs, field stories, impact information and secure partnership proposal form.

## Local development

1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the browser-safe Supabase project URL and publishable key.
4. Run `npm run dev`.

## Verification

- `npm run lint` validates TypeScript.
- `npm run build` creates the production site in `dist/`.

## Partnership proposals

The public form inserts proposals into `public.join_applications`. Row Level Security permits anonymous inserts but prevents public reading, editing or deletion. Authorized staff review submissions through Supabase.

Only use the publishable Supabase key in `VITE_SUPABASE_PUBLISHABLE_KEY`. Never expose a secret or service-role key through a Vite variable.

## Deployment

Pushes to `main` are built and deployed to LWS over FTPS by `.github/workflows/deploy-lws.yml`. Deployment credentials and Supabase configuration are stored in GitHub Actions secrets. The Apache configuration in `public/.htaccess` supports client-side routes while preserving LWS system paths.
