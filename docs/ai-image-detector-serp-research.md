# AI Image Detector — SERP Research & Build Brief

Date: 15 December 2026
Method: live SERP inspection (DuckDuckGo HTML endpoint, fetched with browser headers —
the bundled search integration and all major engine UIs were blocked/CAPTCHA'd this session).
Competitor pages fetched directly for on-page teardown. API verified against
docs.walterwrites.ai.

## 1. Keyword cluster

| Query | Intent | Funnel |
| --- | --- | --- |
| `ai image detector` | Head term — tool | TOFU/mid |
| `ai image detector free` | Tool + price qualifier | mid |
| `check if image is ai generated` | Tool (question form) | mid |
| `is this image ai generated` | Tool (question form) | mid |
| `ai generated image checker` | Synonym of head | mid |
| `free ai image detector no signup` | Long-tail converter | BOFU |
| `ai detector for images free online` | Long-tail | mid |
| `how to tell if image is ai generated` | Informational guide | TOFU |
| `ai image detector api` | Developer/API (out of scope for v1) | B2B |

**Primary keyword for the new URL:** `AI image detector`
**Secondary:** `free AI image detector`, `AI generated image checker`,
`check if image is AI generated`, `is this image AI generated`,
`AI image detector no signup`.

No PeoNode URL currently owns any of these (blog library has zero AI-detection
content — confirmed gap). Nearest neighbour `/free-tools/image-compressor`
(“image compressor”) has no intent overlap.

## 2. Live SERP (top 10, DuckDuckGo, 15 Dec 2026)

### `ai image detector`
1. zerogpt.com/ai-image-detector — “AI Image Detector - Detect AI Generated Images”
2. deepai.org/ai-image-detector — “AI Image Detector | Detect AI-Generated Images for Free”
3. isgen.ai/ai-image-detector
4. reversely.ai/ai-image-detector
5. imagedetector.com
6. openai.com/research/verify/ (C2PA/SynthID provenance checker)
7. undetectable.ai/ai-image-detector
8. truthscan.com/ai-image-detector
9. sightengine.com/detect-ai-generated-images
10. wasitai.com

### `check if image is ai generated` / `is this image ai generated`
1. isitai.com/ai-image-detector (wins both question-form queries)
2. zerogpt.com, 3. isgen.ai, 4. openai.com/research/verify, 5. phrasly.ai,
6. deepai.org, 7. undetectable.ai, 8. deepsight.so, 9. reversely.ai,
10. aiphotocheck.com

### `ai image detector free`
1. deepai.org, 2. isgen.ai, 3. zerogpt, 4. free.ai/detector, 5. scanly.co,
6. aiimagedetection.app, 7. imagedetector.com, 8. isthisai.com,
9. imgdetector.ai, 10. quillbot.com/ai-image-detector

### `free ai image detector no signup` (BOFU gap)
1. free.ai/detector (“Honest about accuracy: a heuristic, not proof”),
2. aiimagedetection.app (“No sign-up”), 3. imageid.store, 4. imgtagger.com
(“No sign-up, no limits”), 5. forgespy.com, 6. lynote.ai, 7. deepfakedetectionapi.ai,
8. thinkgpt.net, 9. deepfakedetector.ai (“Free · No signup · 10 checks a day”),
10. phrasly.ai

### `ai detector for images free online`
1. deepai.org, 2. free.ai, 3. isgen.ai, 4. scanly.co, 5. ai-analyzer.ai
(3 free checks), 6. zerogpt, 7. lynote.ai, 8. bitmind.ai, 9. scanly.co/tools,
10. aiimagedetection.app

### `how to tell if image is ai generated` (informational — future blog)
Editorial dominance: microsoft.com, howtogeek.com, zdnet.com, makeuseof.com,
scientificamerican.com, malwarebytes.com, debunk.org. Tool pages (isitai,
phrasly) also rank. **No free-tool brand owns this SERP** → companion blog
opportunity later (cluster G).

### `ai image detector api`
aiimagedetectorapi.com, gowinston.ai, deepai.org, apidog listicle, undetectable.ai,
truthscan, sightengine docs — B2B intent, separate future play.

## 3. Competitor on-page teardown

### zerogpt.com/ai-image-detector (head-term #1)
- Title: “AI Image Detector - Detect AI Generated Images” (no brand suffix games)
- H1: “AI Image Detector”; deep H2/H3 ladder: use-case grid (8× H3), how-to
  (3 steps), generator coverage, audience (6× H3), FAQ (7 questions).
- Schema: Organization, ImageObject, WebSite — **no FAQPage** (gap we exploit).
- Positioning: B2B/fraud-flavoured (“Protect your organization from AI fraud”).

### isitai.com/ai-image-detector (question-form #1)
- Title: “AI Image Detector & Checker: Is a Photo AI-Generated?”
- Meta description leads with “No signup.” and “20+ models”.
- Schema: BreadcrumbList, SoftwareApplication, Offer, **FAQPage, HowTo**.
- H2 ladder: Try it now → independent testing → 20+ generators → detailed
  analysis → API & extension → how it works → why it matters → who uses it →
  FAQ → CTA. Honest-limitation section (“Can AI image detectors be fooled?”).

### deepai.org/ai-image-detector (consistent top-3)
- Title: “AI Image Detector | Detect AI-Generated Images for Free” — “Free” in title.
- Upload-first hero, right-click browser extension upsell, API upsell.
- 10-question FAQ, **no JSON-LD at all** (gap).
- Audience/use-case H3 grid mirrors zerogpt.

### Common winning pattern
1. Tool above the fold (drag & drop), no signup wall.
2. H1 = exact head term; title contains “AI Image Detector” + “Free”.
3. Verdict + confidence score + (often) per-model/heatmap detail.
4. 3-step how-to, use-case grid, audience grid, 6–10 FAQ.
5. Supported-formats and privacy statements.
6. FAQPage/HowTo schema only sometimes — isitai does it, zerogpt/deepai don’t.

### Shared weakness we can beat
- Overclaiming accuracy (“95%+”, “98.9%”, “enterprise-grade”) with no methodology.
- Daily-check limits on most free tiers (10/day, 3 free checks) — ours has none.
- Thin honesty: only free.ai and deepfakedetector.ai explain that detection is
  probabilistic. We make “what this result does and does not prove” a section.

## 4. Build spec (what we ship)

**Route:** `/free-tools/ai-image-detector` (page.jsx server component +
`components/DetectorTool.jsx` client island for the API call; layout.js metadata).

**API:** `POST /api/ai-image-detector` → proxies to
`https://developer-portal.walterwrites.ai/api/image-detector/predict/`
(`X-API-Key` from `WALTER_IMAGE_API_KEY` env, never client-side). Multipart
`file`, max 10 MB, formats JPEG/PNG/WebP/GIF/BMP/TIFF. Response:
`{ prediction: real|fake|inpainting, confidence, probabilities{real,fake,inpainting} }`.
Per-IP throttle aligned to the Walter trial plan (5 req/min → 429 with friendly copy).

**Page sections (all matching JSON-LD):**
hero + detector → what the verdicts mean (real / AI-generated / partially edited)
→ how to check an image (3 steps) + manual signs checklist → what people use it
for → supported formats & limits → honest limitations → FAQ (7 Q, FAQPage) →
related tools (image-compressor, privacy-audit) → CTA.

**Title:** `Free AI Image Detector — Check If a Photo Is AI-Generated | PeoNode`
**H1:** `AI image detector`

**SEO integration:**
- `lib/seo/keyword-map.js` — new cluster **G (AI Content Detection)**, pillar =
  `/free-tools/ai-image-detector`; entry owns `AI image detector` head.
- `lib/resource-map.js` — DEFAULT_ANCHORS.G.
- `components/RelatedResources.js` — TOOL_META + PILLAR_TEXT.G.
- `app/sitemap.js` toolRoutes entry (priority 0.9).
- `app/free-tools/page.jsx` cardsData card.
- `components/home/Resources.jsx` tools list (homepage internal link).
- JSON-LD: SoftwareApplication + BreadcrumbList + FAQPage (visible-text parity).

**Guardrails:** no accuracy percentages we cannot substantiate; no “100%” claims;
detection framed as statistical estimate; internal links only to real routes;
brand palette only; env key never committed (`.env.local`, gitignored).
