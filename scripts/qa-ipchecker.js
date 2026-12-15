/**
 * QA: IP checker tool page in the production build.
 * - JSON-LD blocks parse, carry no fabricated/rating fields, schema URL has no trailing slash
 * - FAQPage schema questions match the visible FAQ questions exactly (single-source array)
 * - exactly one h1, no heading-level skips
 * - title + canonical + sitemap entry correct
 * - fabricated metrics/claims from the old page are gone
 * - target keyword sections present, internal links clean
 */
const fs = require("fs");

const HTML_PATH = ".next/server/app/free-tools/ipchecker.html";
const problems = [];

function check(cond, message) {
  if (!cond) problems.push(message);
}

if (!fs.existsSync(HTML_PATH)) {
  console.log(`MISSING built page: ${HTML_PATH}`);
  process.exit(1);
}

const html = fs.readFileSync(HTML_PATH, "utf8");

// ------------------------------------------------------------- JSON-LD
const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1]);
check(blocks.length >= 3, `expected >=3 JSON-LD blocks, found ${blocks.length}`);

let faqSchema = null;
let appSchema = null;
let breadcrumb = null;

for (const raw of blocks) {
  let obj;
  try {
    obj = JSON.parse(raw);
  } catch (e) {
    problems.push(`INVALID JSON-LD: ${e.message}`);
    continue;
  }
  if (obj["@type"] === "FAQPage") faqSchema = obj;
  if (obj["@type"] === "WebApplication") appSchema = obj;
  if (obj["@type"] === "BreadcrumbList") breadcrumb = obj;
  if (["FAQPage", "BreadcrumbList", "WebApplication"].includes(obj["@type"])) {
    check(
      !/aggregateRating|"review"|ratingValue|openingHours|"address"/.test(raw),
      `fabricated field in ${obj["@type"]}`
    );
  }
}

check(appSchema, "missing WebApplication schema");
check(breadcrumb, "missing BreadcrumbList schema");
check(faqSchema, "missing FAQPage schema");

if (appSchema) {
  check(
    appSchema.url === "https://peonode.com/free-tools/ipchecker",
    `WebApplication url must have no trailing slash (got ${appSchema.url})`
  );
  check(
    appSchema.offers && appSchema.offers.price === "0",
    "WebApplication offers.price must be 0"
  );
  const raw = JSON.stringify(appSchema);
  check(!/\d+(\.\d+)?%\s*(accuracy|uptime)/i.test(raw), "accuracy/percentage claim in WebApplication");
}

// ------------------------------------------------------- FAQ parity
const visibleQuestions = [...html.matchAll(/<span class="text-sm font-semibold text-slate-950 sm:text-base">([^<]+)<\/span>/g)]
  .map((m) => m[1].trim());

if (faqSchema) {
  const schemaFaqs = faqSchema.mainEntity.map((q) => q.name);
  check(schemaFaqs.length === 12, `expected 12 FAQ schema questions, got ${schemaFaqs.length}`);
  check(
    schemaFaqs.length === visibleQuestions.length,
    `FAQPage (${schemaFaqs.length}) != visible FAQ questions (${visibleQuestions.length})`
  );
  for (const q of schemaFaqs) {
    check(
      visibleQuestions.some((v) => v.includes(q.replace(/&amp;/g, "&"))),
      `schema question not visible: ${q.slice(0, 60)}`
    );
  }
}

// ------------------------------------------------------------ headings
const headings = [...html.matchAll(/<h([1-6])[^>]*>/g)].map((m) => Number(m[1]));
const h1s = headings.filter((n) => n === 1);
check(h1s.length === 1, `expected exactly 1 h1, found ${h1s.length}`);
for (let i = 1; i < headings.length; i++) {
  check(
    headings[i] - headings[i - 1] <= 1,
    `heading skip h${headings[i - 1]} -> h${headings[i]}`
  );
}

// ------------------------------------------------------- head elements
check(
  /<title[^>]*>What Is My IP\? Free IP Address Checker &amp; Lookup \(IPv4\/IPv6\) \| PeoNode<\/title>/.test(html),
  "title tag mismatch"
);
check(
  /<link rel="canonical" href="https:\/\/peonode\.com\/free-tools\/ipchecker"\/?>/.test(html),
  "canonical mismatch"
);

// --------------------------------------------------- target keyword content
const requiredCopy = [
  "How to find my IP address",
  "Local IP vs public IP",
  "Find your IP address on any device",
  "How to trace an IP address",
  "Why an IP tracker cannot give an exact location",
  "Why use this IP checker",
  "How this IP lookup works",
  "How can I find my IP address?",
  "What IP address does Google see for me?",
  "How do I find the IP address of www.google.com?",
  "How do I check whether my IP address is in Great Britain?",
];
for (const t of requiredCopy) {
  check(html.includes(t), `missing target copy: ${t}`);
}

// ------------------------------------------- fabricated claims must be GONE
const banned = [
  /10K\+/,
  /99\.9%\s*<|Accuracy Rate/,
  /Trusted by Thousands/,
  /Join thousands of satisfied users/,
  /100%<\/div>[\s\S]{0,80}Privacy Focused/,
  /24\/7/,
  /Built by PeoNode Experts/,
  /9[0-9](\.\d+)?%\s*(accuracy|accurate)/i,
  /100%\s*(accurate|reliable|guaranteed)/i,
];
for (const re of banned) {
  check(!re.test(html), `banned claim still present: ${re}`);
}

// ---------------------------------------------------- internal links
const hrefs = [...html.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]);
for (const href of new Set(hrefs)) {
  if (href.startsWith("/api") || href === "/") continue;
  check(!href.endsWith("/"), `trailing slash: ${href}`);
}
check(
  [...html.matchAll(/href="(\/[^"#]*)"/g)].some((m) => m[1] === "/free-tools/iplookup"),
  "missing internal link to /free-tools/iplookup (trace section)"
);

// ------------------------------------------------------- sitemap entry
const sitemapSource = fs.readFileSync("app/sitemap.js", "utf8");
check(
  sitemapSource.includes("'/free-tools/ipchecker'"),
  "route missing from app/sitemap.js toolRoutes"
);

if (problems.length) {
  for (const p of problems) console.log(`FAIL: ${p}`);
  console.log(`\n${problems.length} PROBLEM(S)`);
  process.exit(1);
}
console.log(
  `IP CHECKER QA PASSED — ${blocks.length} JSON-LD blocks, ${visibleQuestions.length} FAQs matched, 1 h1, no banned claims, sitemap + canonical OK`
);
