# Blog detail page alignment audit

## Problem

Horizontal alignment drifts between sections on `/blogs/[slug]` pages: the
template title and breadcrumbs sat flush against the shell edge while body text
was centered in a narrower column, and shared bands (Quick Summary, Key
Takeaways, Pros/Cons, Rating Breakdown, CTA blocks) added their own
`px-4`/`max-w-* mx-auto` insets, so every left edge stepped by a different
amount as you scrolled.

## Method

`scripts/audit-blog-alignment.js` fetches every blog slug from the running app
(default `http://localhost:3000`, override with `BASE_URL`), parses the HTML,
and computes desktop geometry (viewport ≥ 1216 px, where the `max-w-6xl`
shell resolves to a 1088 px content box). It compares the left edge of every
candidate region against the body text column and reports:

- regions whose content does not start at the reference edge
- FAQ / CTA blocks that start outside the body column
- the template title header and breadcrumbs vs. the body text edge
- tables without an `overflow-x-auto` ancestor
- `<main>` nested inside the template `<article>` (invalid HTML)

```bash
node scripts/audit-blog-alignment.js     # exit code 1 when any flag remains
```

## Alignment contract

1. **One column per page.** Breadcrumbs, the `<h1>` header and the body text
   share a single left edge. The template derives it from
   `blog.columnClass || 'max-w-3xl mx-auto px-5'`; pages whose body uses a
   wider column export a matching `columnClass` (mirroring the body wrapper
   classes, including `md:px-0`, so the edges match at every breakpoint).
2. **Text bands align by content edge.** Plain sections without a background
   must start their text exactly where the body text starts — their own
   horizontal padding counts as a step.
3. **Cards align by box edge.** Elements with a background or border are
   visual containers; their interior padding is design, so the audit compares
   the box edge instead of the text inside.
4. **Symmetric blocks are exempt.** `text-center`, `justify-center` and
   `mx-auto` blocks are centered by construction and read as intentional.
5. **Cascade.** Deeper elements are measured against their padded parent's
   content edge, so card interiors do not inherit a false step.
6. **Tables** must sit inside an `overflow-x-auto` wrapper; **`<main>`** must
   not appear inside the article element.

## Fixes applied

| Area | Change |
| --- | --- |
| `app/blogs/[slug]/page.js` | breadcrumbs + header use the per-page `columnClass` |
| `components/QuickSummary.js` | dropped `px-4` and the inner `max-w-5xl mx-auto` |
| `components/KeyTakeaways.js` | dropped `px-4` and the inner `max-w-4xl mx-auto` |
| `components/Proscons.js` | dropped `px-4` and the inner `max-w-5xl mx-auto` |
| `components/RatingBreakdown.js` | dropped `px-4` and the inner `max-w-4xl mx-auto` |
| 33 content files | export `columnClass` matching their body wrapper (4xl/5xl/6xl/`md:px-0` variants, plus `max-w-none` for the full-width page) |
| 47 content files | content-root `<main>` → `<div>` (nested `<main>` is invalid inside `<article>`) |
| `bluehost-hosting-review.js`, `fastcomet-review.js` | hero/cover wrappers re-capped to the page's `max-w-5xl px-5 md:px-0` column |
| `hosting-com-review.js` | author band + sticky nav wrappers mirror the body's `md:px-0` padding |

## Results

- Baseline (before fixes): the template title and breadcrumbs sat flush with
  the shell edge — 160–180 px left of the body text on every page — shared
  bands (Quick Summary, Key Takeaways, Pros/Cons, Rating Breakdown) added
  their own `px-4` / `max-w-* mx-auto` insets (~100 inset flags), and 47
  content files nested `<main>` inside the article element.
- First re-run after the template + shared-component fixes: **6 aligned,
  27 flagged, 15 fetch errors** — one URL was stuck in an infinite redirect
  loop (see below); the rest were dev-server compile stalls.
- Final run: **48/48 pages aligned, 0 flags, 0 errors** (exit 0). Title,
  breadcrumbs, FAQ, CTA and shared bands share one left edge per page, all
  tables are wrapped, and no page nests `<main>`.

The audit also surfaced an unrelated production bug: `next.config.mjs`
redirected the legacy uppercase JetHost slug to its lowercase canonical, but
Next matches redirect sources case-insensitively, so the canonical URL
self-redirected on an infinite `308` loop — the article was unreachable.
The rule now lives in `middleware.js` behind an exact, case-sensitive path
match (verified: canonical `200`, legacy spelling a single `301`).

Re-run the script after any layout change to the blog template or shared blog
components; it exits non-zero when an alignment regression appears.
