/**
 * QA: heading hierarchy and in-page anchor targets for the service pages.
 * - exactly one <h1> per page
 * - no skipped heading levels (h1→h2→h3→h4)
 * - every href="#anchor" has a matching id on the page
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

let problems = 0;

for (const p of pages) {
  const html = fs.readFileSync(`.next/server/app/services/${p}.html`, "utf8");
  const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => +m[1]);

  let prev = 0;
  const skips = [];
  for (const l of levels) {
    if (l > prev + 1 && prev !== 0) skips.push(`${prev}->${l}`);
    prev = l;
  }

  const h1s = levels.filter((l) => l === 1).length;
  const anchors = [...html.matchAll(/href="#([a-z-]+)"/g)].map((m) => m[1]);
  const missing = [...new Set(anchors)].filter(
    (a) => !html.includes(`id="${a}"`)
  );

  if (h1s !== 1) {
    console.log(`${p}: h1 count = ${h1s}`);
    problems++;
  }
  if (skips.length) {
    console.log(`${p}: heading skips ${skips.join(", ")}`);
    problems++;
  }
  if (missing.length) {
    console.log(`${p}: missing anchor targets ${missing.join(", ")}`);
    problems++;
  }
  if (h1s === 1 && !skips.length && !missing.length) {
    console.log(`${p}: OK — h1=1, no level skips, anchors valid`);
  }
}

console.log(problems === 0 ? "\nHEADING/ANCHOR AUDIT PASSED" : `\n${problems} PROBLEM(S)`);
process.exit(problems ? 1 : 0);
