# API routes — disabled for the static Cloudflare Pages build

These two Next.js API routes were moved out of `app/api/` because a static
export (`output: "export"`) has no server to run them on. Their code is
kept intact here so it can be restored or re-hosted later (e.g. as separate
Cloudflare Workers, or by keeping the site on a server-based host).

## What they did

- **`analyze-conversion-site/`** — `POST /api/analyze-conversion-site`.
  Fetched a URL the visitor typed in and returned basic technical signals
  (HTTPS, title, meta description, viewport, form field count, tracking /
  contact / testimonial / FAQ signals). Used by the interactive checker on
  `/tools/website-conversion-score-checker`. That page still works as a
  manual self-assessment checklist; only the "Analyze" auto-fill button is
  disabled.
- **`generate-llms-txt/`** — `POST /api/generate-llms-txt`. Crawled a
  visitor's site (homepage + up to 20 internal pages, ~10–30 s) and
  generated an `llms.txt` file. Used by the generator form on
  `/tools/llms-txt-generator`. That page still works as an informational
  guide; only the "Generate llms.txt" button is disabled.

## To restore

Move the folder(s) back to `app/api/<name>/route.ts`, remove
`output: "export"` from `next.config.ts`, and deploy to a host that runs
a Next.js server (Vercel, or Cloudflare Workers via the OpenNext adapter —
note the built Worker was 10.08 MiB gzip, over the 3 MiB free limit).
