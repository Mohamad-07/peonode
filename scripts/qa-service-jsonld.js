/**
 * QA: validate JSON-LD on the service pages in the production build.
 * - every ld+json block must parse
 * - Service/FAQPage/BreadcrumbList blocks must not carry fabricated fields
 * - FAQPage question count must equal visible <details> count in the HTML
 */
const fs = require("fs");

const pages = [
  "ai-automation",
  "performance-marketing",
  "ai-seo",
  "revenue-optimization",
  "cyber-incident-recovery",
  "conversion-ecommerce-growth",
  "community-reddit-growth",
  "micro-influencer-creator-seeding",
  "ai-video-ad-creative",
  "website-security-hardening",
];

const FORBIDDEN = /aggregateRating|"review"|priceRange|"offers"|"address"|openingHours|ratingValue/i;
let problems = 0;

for (const p of pages) {
  const html = fs.readFileSync(`.next/server/app/services/${p}.html`, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1]);

  let faqSchemaCount = null;
  for (const raw of blocks) {
    let obj;
    try {
      obj = JSON.parse(raw);
    } catch (e) {
      console.log(`${p}: INVALID JSON — ${e.message}`);
      problems++;
      continue;
    }
    const type = obj["@type"];
    if (["Service", "FAQPage", "BreadcrumbList"].includes(type)) {
      if (FORBIDDEN.test(raw)) {
        console.log(`${p}: fabricated field in ${type}`);
        problems++;
      }
      if (type === "FAQPage") faqSchemaCount = obj.mainEntity.length;
    }
  }

  const visibleFaqs = (html.match(/<details/g) || []).length;
  if (faqSchemaCount !== null && faqSchemaCount !== visibleFaqs) {
    console.log(`${p}: FAQPage schema (${faqSchemaCount}) != visible details (${visibleFaqs})`);
    problems++;
  } else if (faqSchemaCount !== null) {
    console.log(`${p}: OK — ${blocks.length} JSON-LD blocks, FAQPage matches ${visibleFaqs} visible FAQs`);
  } else {
    console.log(`${p}: MISSING FAQPage/Service/Breadcrumb schema`);
    problems++;
  }
}

console.log(problems === 0 ? "\nJSON-LD AUDIT PASSED" : `\n${problems} PROBLEM(S)`);
process.exit(problems === 0 ? 0 : 1);
