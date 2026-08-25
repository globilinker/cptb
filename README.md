<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# CPTB Burundi website

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/f0613c17-4709-4eff-93ec-b3fc34a8eb6c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and add the public Supabase project URL and publishable key.
3. In Supabase, run `supabase/migrations/202608250001_create_join_applications.sql` from the SQL editor.
4. Run the app:
   `npm run dev`

## Join applications

The public Join form inserts into `public.join_applications`. Row Level Security permits visitors to submit an application but does not permit them to read, edit, or delete application records. Review applications from the Supabase Table Editor until a dedicated staff dashboard is added.

Only use the browser-safe publishable key in `VITE_SUPABASE_PUBLISHABLE_KEY`. Never place a Supabase secret or service-role key in a Vite environment variable.

## Application email notifications

`supabase/functions/notify-join-application` receives authenticated database webhooks and sends a minimal notification through Resend. Configure `RESEND_API_KEY`, `JOIN_EMAIL_FROM`, `JOIN_EMAIL_TO`, and a long random `JOIN_WEBHOOK_SECRET` in Supabase Edge Function secrets. Configure the `join_applications` INSERT database webhook with the same secret in an `x-webhook-secret` header. Never store these values in the Vite environment.
