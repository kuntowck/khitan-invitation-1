# Memoirefy — Walimatul Khitan Labib Musthafa Kamil

Single-page digital invitation. Next.js App Router, Tailwind CSS v4, static export (`out/`).

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3000   (try /?to=Nama%20Tamu)
pnpm lint
pnpm typecheck
pnpm build      # static export into out/
```

## Content

All event content lives in `lib/invitation.ts`. Photos go in `public/images/` (WebP, ≤ 1200 px wide);
then set the path in the config. An empty path renders a placeholder.

Owner still needs to supply:

- [ ] Family cover photo (`media.cover`)
- [ ] Labib portrait (`media.portrait`)
- [ ] Gallery photos (`media.gallery[].src`, files in `public/images/gallery/`)
- [ ] Ambient audio (optional, `media.audio`)
- [ ] Verified Google Maps pin (`venue.mapsUrl`; currently a search for the address)
- [ ] Share image for Open Graph (not set)
- [ ] Final deployed Apps Script URL and site URL (below)

## RSVP and wishes (Google Sheets)

> Deviation from the spec: the spec suggests `POST /api/submissions` as a proxy. The project uses
> `output: "export"` (no server), so Route Handlers cannot run. The browser posts directly to the
> Apps Script Web App with a `text/plain` body (no CORS preflight) and reads the JSON reply; success
> is shown only when the reply is `{"success": true}`. The Apps Script URL is therefore public.
> Input is validated with Zod on the client and again in the script, and the form has a honeypot.

1. Create a spreadsheet with tabs `RSVP` (A: Timestamp, B: Name, C: Attendance) and `Wishes`
   (A: Timestamp, B: Name, C: Wishes, D: Approved). Select D2:D1000 → Insert → Checkbox.
2. Extensions → Apps Script. Paste `apps-script/Code.gs`.
3. Deploy → New deployment → Web app. Execute as: **Me**. Access: **Anyone**. Copy the `/exec` URL.
4. Set `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` (`.env.local` locally, Project Settings → Environment
   Variables on Vercel) and redeploy. It is inlined at build time.
5. Test against the deployed script from the production URL, since CORS and redirects behave
   differently from local. Re-deploy a new version of the script after each code change.

New wishes are saved with **Approved = TRUE** and show up in the "Ucapan & Doa" list right away.
To hide an inappropriate wish, set its **Approved** cell (column D) to `FALSE` (or untick the
checkbox). `doGet` returns only rows with Approved = TRUE (name, wishes, time; newest 50) and is
cached for 60 s, so hiding a row can take up to a minute to take effect. RSVP data is never readable.
After changing `Code.gs`, deploy a **new version** (Manage deployments → Edit → New version).

Without the variable, forms report an error rather than a fake success.

## Deploy (Vercel)

Import the repo, framework preset Next.js, set `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` and
`NEXT_PUBLIC_SITE_URL`, deploy. Personalise links with `/?to=Nama%20Tamu`.
