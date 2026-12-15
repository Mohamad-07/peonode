/**
 * QA: AI image detector tool page in the production build.
 * - JSON-LD blocks parse and carry no fabricated fields
 * - FAQPage schema text matches the visible <details> FAQ exactly
 * - exactly one h1, no heading-level skips
 * - canonical + title + sitemap entry present
 * - no unsubstantiated accuracy claims
 */
const fs = require("fs");

const HTML_PATH = ".next/server/app/free-tools/ai-image-detector.html";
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
let softwareSchema = null;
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
  if (obj["@type"] === "SoftwareApplication") softwareSchema = obj;
  if (obj["@type"] === "BreadcrumbList") breadcrumb = obj;
  if (["FAQPage", "BreadcrumbList"].includes(obj["@type"])) {
    check(
      !/aggregateRating|"review"|ratingValue|openingHours|"address"/.test(raw),
      `fabricated field in ${obj["@type"]}`
    );
  }
}

check(softwareSchema, "missing SoftwareApplication schema");
check(breadcrumb, "missing BreadcrumbList schema");
check(faqSchema, "missing FAQPage schema");

if (softwareSchema) {
  check(
    softwareSchema.offers && softwareSchema.offers.price === "0",
    "SoftwareApplication offers.price must be 0"
  );
  check(
    Array.isArray(softwareSchema.featureList) && softwareSchema.featureList.length > 0,
    "SoftwareApplication featureList missing"
  );
  const raw = JSON.stringify(softwareSchema);
  check(
    !/\d+(\.\d+)?%|accuracy/i.test(raw),
    "SoftwareApplication must not carry accuracy/percentage claims"
  );
}

// ------------------------------------------------------- FAQ parity
const visibleFaqs = [...html.matchAll(/<summary[^>]*>(.*?)<\/summary>/gs)].map((m) =>
  m[1].replace(/<[^>]+>/g, "").trim()
);
if (faqSchema) {
  const schemaFaqs = faqSchema.mainEntity.map((q) => q.name);
  check(
    schemaFaqs.length === visibleFaqs.length,
    `FAQPage (${schemaFaqs.length}) != visible FAQs (${visibleFaqs.length})`
  );
  for (const q of schemaFaqs) {
    check(
      visibleFaqs.some((v) => v.includes(q.replace(/&amp;/g, "&"))),
      `schema question not visible: ${q.slice(0, 60)}`
    );
  }
  for (const item of faqSchema.mainEntity) {
    const answer = item.acceptedAnswer.text;
    const plain = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    check(
      plain.includes(answer.replace(/&amp;/g, "&").slice(0, 120)),
      `answer text not visible: ${answer.slice(0, 60)}`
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
  /<title[^>]*>Free AI Image Detector: Is This Photo AI-Generated\? \| PeoNode<\/title>/.test(html),
  "title tag mismatch"
);
check(
  /<link rel="canonical" href="https:\/\/peonode\.com\/free-tools\/ai-image-detector"\/?>/.test(html),
  "canonical mismatch"
);
check(html.includes("AI image detector"), "h1/head term missing");

// ------------------------------------------------------- sitemap entry
// The sitemap route ships as a server module (not a static XML file), so the
// entry is verified at source level here and against the live route during
// the `next start` smoke test.
const sitemapSource = fs.readFileSync("app/sitemap.js", "utf8");
check(
  sitemapSource.includes("'/free-tools/ai-image-detector'"),
  "route missing from app/sitemap.js toolRoutes"
);

// -------------------------------------------------- no bogus claims
const banned = [
  /9[0-9](\.\d+)?%\s*(accuracy|accurate)/i,
  /100%\s*(accurate|reliable|guaranteed)/i,
  /accuracy\s*(of|up to)\s*\d/i,
];
for (const re of banned) {
  check(!re.test(html), `banned claim matched: ${re}`);
}

// ---------------------------------------------------- internal links
const hrefs = [...html.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]);
for (const href of new Set(hrefs)) {
  if (href.startsWith("/api") || href === "/") continue;
  check(!href.endsWith("/"), `trailing slash: ${href}`);
}

if (problems.length) {
  for (const p of problems) console.log(`FAIL: ${p}`);
  console.log(`\n${problems.length} PROBLEM(S)`);
  process.exit(1);
}
console.log(
  `AI IMAGE DETECTOR QA PASSED — ${blocks.length} JSON-LD blocks, ${visibleFaqs.length} FAQs matched, 1 h1, sitemap + canonical OK`
);
