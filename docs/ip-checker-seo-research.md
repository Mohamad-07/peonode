# IP Checker — SERP & Keyword Research (15 Dec 2026)

Research artifact for the `/free-tools/ipchecker` optimization. Keyword data supplied by the
owner from Semrush; SERP positions pulled live during this session.

## 1. Keyword input (Semrush extract)

### Set 1 — self-lookup / informational

| Keyword | Intent | Volume | KD % | CPC | SF |
|---|---|---:|---:|---:|---:|
| find anyone's ip address | I | 880 | 49% | $0.64 | 5 |
| how can i find my ip | I | 880 | 49% | $0.36 | 6 |
| get my ip | I | 390 | 49% | $2.87 | 4 |
| find ip adress | I | 260 | 49% | $0.45 | 6 |
| ip local | I | 210 | 49% | $0.00 | 5 |
| how to find my ip adress | I | 170 | 49% | $0.36 | 6 |
| ip che | I, C | 170 | 49% | $1.35 | 4 |
| get ip number | I | 140 | 49% | $1.84 | 5 |
| how to locate ip address on my computer | I | 140 | 49% | $0.18 | 6 |
| how is ip | I | 110 | 49% | $0.52 | 4 |

### Set 2 — trace / lookup / navigational

| Keyword | Intent | Volume | KD % | CPC | SF |
|---|---|---:|---:|---:|---:|
| google ip number | I | 480 | 29% | $0.00 | 5 |
| trace ip address | I | 260 | 29% | $0.66 | 4 |
| ip address tracker exact location | I | 210 | 29% | $0.50 | 4 |
| find my internet address | I | 210 | 28% | $0.28 | 5 |
| ipinfo io | N | 210 | 28% | $0.31 | 5 |
| whatsmyip org | I, N | 170 | 29% | $0.21 | 4 |
| great britain ip address | I | 170 | 28% | $1.00 | 5 |
| ip address www.google.com | I | 170 | 29% | $0.00 | 3 |
| how to find my computer's ip address | I | 110 | 29% | $0.18 | 6 |
| google ip adress | I | 110 | 28% | $0.00 | 5 |

## 2. Cluster map (intent → page target)

Existing cluster **B** pillar = `/free-tools/ipchecker` (self-lookup) with `/free-tools/iplookup`
owning arbitrary-IP tool intent (`note: ipchecker owns self-lookup; iplookup owns arbitrary lookup`).
The extract splits into five intent groups:

| Group | Keywords | Volume sum | Owner |
|---|---|---:|---|
| **B1 — find/get my IP** (self) | how can i find my ip (880), get my ip (390), find my internet address (210), find ip adress (260), how to find my ip adress (170), ip che (170), get ip number (140), how is ip (110) | 2,250 | ipchecker (page copy + guide + FAQ) |
| **B2 — local/computer IP** | ip local (210), how to locate ip address on my computer (140), how to find my computer's ip address (110) | 460 | ipchecker ("local vs public" section + OS steps) |
| **B3 — trace any IP** | find anyone's ip address (880), trace ip address (260), ip address tracker exact location (210) | 1,350 | ipchecker pillar gets the **how-to content**; the actual lookup action cross-links to `/free-tools/iplookup` (keeps tool-intent ownership clean) |
| **B4 — Google-related** | google ip number (480), ip address www.google.com (170), google ip adress (110) | 760 | ipchecker FAQs ("what IP Google sees", "IP of www.google.com" → DNS tool link) |
| **B5 — navigational competitor / geo** | ipinfo io (210), whatsmyip org (170) → **not targeted** (navigational, would be brand bidding); great britain ip address (170) → geo FAQ | 340 | skip N-intents; one honest GB FAQ |

KD note: Set 1 sits at 49% (hard — head is dominated by utilities). Set 2 sits at **28–29%
(winnable now)** — the trace/how-to/Google group is where quick wins are.

## 3. Live SERP observations (15 Dec 2026)

Method: DuckDuckGo HTML endpoint with browser headers via Code Mode `fetch`. Google, Bing
(UI/RSS), Brave, Ecosia, Yahoo, Mojeek, Startpage, Yandex and the harness websearch
integration were all blocked, CAPTCHA'd or bot-poisoned during this session; DDG began
rate-limiting after the first batch.

**`find anyone's ip address` (880, KD 49%)** — full top positions captured:

| # | URL | Title |
|---|---|---|
| 1 | whatismyipaddress.com/ip-lookup | Instant IP Address Lookup - WhatIsMyIPAddress |
| 2 | wikihow.com/Trace-an-IP-Address | How to Easily Find and Trace an IP Address on the Internet |
| 3 | ipvanish.com/blog/find-someones-ip-address/ | How to find someone's IP address - IP lookup guide |
| 4 | geolocation.com/?ip | IP Address Lookup & IP Location Finder \| Geolocation |

**`how can i find my ip` (880, KD 49%)** — 10 organic results returned (utility + OS-how-to
mix). **`what is my ip`** — 10 organic results returned (classic IP-utility domains).

SERP shape: head/self-lookup queries are owned by long-standing IP utilities; trace/how-to
queries split between a lookup utility (#1) and **editorial how-tos** (wikiHow, IPVanish) —
i.e. informational content can win positions on the trace cluster even against older domains.

## 4. Current page teardown (gaps found)

Page: `app/free-tools/ipchecker/page.js` (client component) + `layout.js`.

| # | Gap | Evidence |
|---|---|---|
| 1 | **None of the 20 target keywords appear in title/H1/headings.** Only "what is my ip" is covered. | H1 = "What is my IP address?"; no H2 mentions find/trace/local/computer IP |
| 2 | **Fabricated metrics** — violates standing guardrails (no invented metrics/claims) | "10K+ Monthly Active Users", "99.9% Accuracy Rate", "Trusted by Thousands Worldwide", "Join thousands of satisfied users", "100% Privacy Focused", "24/7 Tool Availability", "Accurate & Reliable" checklist |
| 3 | **No how-to content at all** — zero coverage of B1/B2 guide keywords (6,440 combined monthly searches across sets are informational) | Page is pure tool UI + specs |
| 4 | **No trace content** — B3 (1,350 vol, KD 29%) uncovered | — |
| 5 | **Thin FAQ** — 5 questions, none matching extracted questions | FAQS array |
| 6 | **Schema URL trailing slash** — canonical/sitemap use no trailing slash | `url: "https://peonode.com/free-tools/ipchecker/"` |
| 7 | Meta description doesn't carry find/trace terms | "Check my public IP instantly…" |
| 8 | Hero eyebrow/breadcrumb fine; CTA copy weak ("Run free IP lookup" — leaks iplookup head term) | PageHero actions |

Competitor honesty gap (from observed SERP + teardown): rivals overclaim exact location and
accuracy; we answer `ip address tracker exact location` **honestly** (IP → registered network
region, never street-level) — differentiates and matches the "estimate not proof" tone already
used by the AI-image-detector page.

## 5. Build spec (keyword → element map)

| Target | Where |
|---|---|
| title: `What Is My IP? Free IP Address Checker & Lookup (IPv4/IPv6)` | layout.js (58 chars + brand) |
| description with find-my-IP + trace terms | layout.js |
| H1: `What is my IP address?` (unchanged — owns head) | PageHero |
| Hero description: find my internet address / get my IP / IP check | PageHero |
| H2 **How to find my IP address** → covers how can i find my ip, get my ip, find ip adress, how to find my ip adress, get ip number, find my internet address | new section |
| H3 **Local IP vs public IP** → ip local, how to locate ip address on my computer | new section |
| H3 OS steps: Windows / macOS / iPhone & Android / router → how to find my computer's ip address | new section |
| H2 **How to trace an IP address** → trace ip address, find anyone's ip address, ip address tracker exact location (honest limitations + link to `/free-tools/iplookup`) | new section |
| H2 **Why use this IP checker** (honest, no fabricated numbers — replaces 10K+/99.9%/100% block) | replaced section |
| H2 **How this IP lookup works** (replaces "Built by PeoNode Experts" unverifiable team claims) | replaced section |
| FAQ +1 → 12 total: how can i find my ip; local vs public; trace an IP; exact location?; what IP Google sees (google ip number); IP of www.google.com (→ dns-propagation); Great Britain IP; … | FAQS array → FAQPage schema (rendered from one source) |
| keyword-map: ipchecker secondary += find/trace/local/Google group; note updated | lib/seo/keyword-map.js |
| Internal links: trace section → `/free-tools/iplookup`; existing ToolCrossLinks + RelatedResources untouched | page.js |

Not targeting: `ipinfo io`, `whatsmyip org` (navigational). Future opportunity (like cluster
G): a blog post targeting the editorial `how to find my ip` / `trace an IP` SERP — out of
scope for this pass.

## 6. QA gates (same as prior features)

`node scripts/validate-links.js` → exit 0 · `npm run lint` → 0/0 · `npm run build` → exit 0 ·
`node scripts/qa-ipchecker.js` (new): JSON-LD parses, no fabricated fields, FAQ questions
match visible FAQ, 1 h1, no heading skips, canonical/sitemap, banned-claim regex, no
trailing-slash internal links.
