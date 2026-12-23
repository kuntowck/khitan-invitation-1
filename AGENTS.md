<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->


# Project: khitan-invitation-1

A single-page khitan wedding invitation. Next.js App Router, exported as a fully static site. Deployed at {{URL_DEPLOY}}.

## Stack

- Next.js 16.5.3 (Turbopack), React 19.3.1, TypeScript (strict)
- Tailwind CSS v4 (config lives in CSS via `@theme` in `app/globals.css`; there is no `tailwind.config`)
- `motion` {{VERSI_MOTION}} for animation (import from `motion/react`)
- Fonts through `next/font/google` ({{DAFTAR_FONT}})
- pnpm {{VERSI_PNPM}}, ESLint 9 flat config

## Commands

```bash
pnpm install     # install dependencies
pnpm dev         # dev server on http://localhost:3000
pnpm build       # static export into out/ (also type-checks)
pnpm lint        # eslint
```

`pnpm start` is not used: the site is a static export, so serve `out/` with any static server if a local production check is needed.

There is no test suite. Verify a change with `pnpm lint` and `pnpm build`.

## Folder structure

{{Sesuaikan dengan struktur nyata. Kerangka bawaan:}}

```
app/
  layout.tsx        fonts, metadata (Open Graph / Twitter), viewport
  page.tsx          renders the invitation
  globals.css       Tailwind import and @theme tokens (fonts, colors, type scale)
  icon.png          favicon
components/
  {{Invitation.tsx   section order}}
  {{*Page.tsx        one file per section}}
lib/
  {{invitation.ts    ALL content: names, dates, venue, copy, photo paths, accounts, RSVP}}
public/
  assets/           decorative art{{ per section}}, audio
  images/           photos
{{references/        design reference files}}
docs/               project documentation
```

## Rules

### Content
- All copy and photo paths come from `{{lib/invitation.ts}}`. Change text, dates and paths there, not inside components.
- Image filenames referenced from that file must stay stable. When replacing a photo, overwrite the file under the same name.
- {{Aturan khusus bentuk data, mis. struktur field per section.}}

### Static export
- `next.config.ts` sets `output: "export"`, `images.unoptimized: true`, `trailingSlash: true`. There is no server at request time.
- Do not add API routes, server actions, middleware, or anything that needs a runtime server. Per-guest data is read client-side (`?to=guest-name`) and RSVP is posted from the browser to {{ENDPOINT_RSVP, mis. Google Apps Script}}.
- Next's image optimizer never runs. Every image must already be sized and compressed (WebP) before it goes into `public/`. Target widths up to about 1200 px, and keep files small.

### Social share metadata
- Open Graph and Twitter tags are set in `app/layout.tsx`. `metadataBase` is built from `NEXT_PUBLIC_SITE_URL` (fallback `{{URL_DEPLOY}}`) so image paths become absolute. Keep `metadataBase`, since social crawlers ignore relative image URLs.
- The share image is `{{/images/PATH_GAMBAR_SHARE.webp}}`.

### Image conversion
- Do not add `sharp` as a permanent dependency. If a conversion is needed, run `pnpm add -D sharp`, convert, then `pnpm remove sharp`. Call `.rotate()` to apply EXIF orientation.
- `sips -s format webp` fails on macOS ("Can't write format"). Use sharp as above, or `cwebp` if installed (`brew install webp`).

### Layout and styling
- {{Kalau memakai artboard: "Sections are laid out on a W × H artboard. Write layer boxes in artboard units and let the helper convert them, so a section scales identically on every screen." Kalau tidak, ganti dengan aturan layout project ini.}}
- Use the type scale and colors from `@theme` in `globals.css`. Do not hardcode font sizes or families in components.
- Keep `transform` free for animation: place layers with `left/top/width`.

### Animation
- Drive animation from scroll progress (`useTransform` from `motion/react`) so it reverses when the guest scrolls back up. Do not add timer-based entrance animations.
- Respect reduced motion (`useReducedMotion`) when adding new motion.
- Call hooks unconditionally and in a fixed order. When a variant is chosen conditionally, build all variants first and pick one at the end.

### Code
- Follow the existing style: TypeScript strict, `@/` import alias, `"use client"` only where a component needs it.
- Keep changes scoped. No unrequested refactors or new dependencies.
- Before finishing a change, run `pnpm lint` and `pnpm build`.

## Known issues

{{Daftar masalah yang sudah diketahui, atau hapus bagian ini.}}
