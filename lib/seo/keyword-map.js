/**
 * Central keyword ownership map — single source of truth for keyword
 * targeting, cannibalisation control and internal linking.
 *
 * Ownership rules (see docs/KEYWORD-CLUSTER-MAP.md):
 *  - Exactly one primary keyword per indexable URL.
 *  - No two URLs share the same primary search intent.
 *  - `competes` lists pages that historically overlapped and how it was resolved.
 *
 * Cluster keys: A dns-email | B ip-network | C image-performance |
 *               D hosting | E technical-seo | F services |
 *               G ai-content-detection
 */

export const CLUSTERS = {
  A: {
    key: "dns-email",
    name: "DNS & Email Configuration",
    pillar: "/free-tools/dns-propagation",
    intent: "Informational → Tool",
  },
  B: {
    key: "ip-network",
    name: "IP & Network Diagnostics",
    pillar: "/free-tools/ipchecker",
    intent: "Tool",
  },
  C: {
    key: "image-performance",
    name: "Image Optimisation & Web Performance",
    pillar: "/free-tools/image-compressor",
    intent: "Informational → Tool",
  },
  D: {
    key: "hosting",
    name: "Web Hosting & Comparisons",
    pillar: "/hosting",
    intent: "Commercial investigation",
  },
  E: {
    key: "technical-seo",
    name: "Technical SEO & Developer Utilities",
    pillar: "/free-tools",
    intent: "Informational → Tool",
  },
  F: {
    key: "services",
    name: "Professional Services",
    pillar: "/services",
    intent: "Commercial investigation",
  },
  G: {
    key: "ai-content-detection",
    name: "AI Content Detection",
    pillar: "/free-tools/ai-image-detector",
    intent: "Informational → Tool",
  },
};

const HOSTING_BLOGS = [
  ["best-web-hosting-for-new-bloggers-in-2025", "best web hosting for new bloggers", ["best hosting for beginners", "cheap web hosting", "wordpress hosting"], "Listicle"],
  ["fastcomet-review", "FastComet review", ["fastcomet pricing", "fastcomet vs siteground", "fastcomet migration"], "Review"],
  ["jethost-review-can-it-really-beat-bluehost-hostinger", "JetHost review", ["jet host vs bluehost", "jet host vs hostinger", "jethost performance"], "Review"],
  ["misshosting-review-the-stress-free-web-host-youve-been-looking-for", "MissHosting review", ["misshosting pricing", "misshosting reliability", "budget web hosting"], "Review"],
  ["best-web-hosting-small-business-uk", "best web hosting for small business UK", ["uk web hosting", "uk business hosting", "cheap uk hosting"], "Listicle"],
  ["interserver-web-hosting-review", "InterServer review", ["interserver pricing", "interserver uptime", "interserver vs hostinger"], "Review"],
  ["cloud86-web-hosting-review", "Cloud86 review", ["cloud86 pricing", "cloud86 hosting performance", "european cloud hosting"], "Review"],
  ["veerotech-web-hosting-review", "VeeroTech review", ["veerotech pricing", "veerotech support", "managed cloud hosting"], "Review"],
  ["hostiso-web-hosting-review", "Hostiso review", ["hostiso pricing", "hostiso hosting", "european budget hosting"], "Review"],
  ["a2-hosting-review-turbo-speed-tested", "A2 Hosting review", ["a2 hosting turbo", "a2 hosting pricing", "a2 hosting vs siteground"], "Review"],
  ["dreamhost-review", "DreamHost review", ["dreamhost pricing", "dreamhost wordpress", "dreamhost vs bluehost"], "Review"],
  ["scalahosting-review", "Scala Hosting review", ["scala hosting pricing", "scala hosting ssvps", "scala hosting vs hostinger"], "Review"],
  ["accuweb-hosting-review", "AccuWeb Hosting review", ["accuweb pricing", "accuweb hosting plans", "windows hosting accuweb"], "Review"],
  ["jet-web-hosting-vs-misshosting", "Jet Web Hosting vs Miss Hosting", ["jet hosting vs misshosting", "hosting comparison budget"], "Comparison"],
  ["crazydomains-review", "CrazyDomains review", ["crazydomains pricing", "crazydomains hosting australia", "crazydomains vs ventraip"], "Review"],
  ["greengeeks-review", "GreenGeeks review", ["greengeeks pricing", "greengeeks eco hosting", "greengeeks vs bluehost"], "Review"],
  ["hostarmada-review-2025", "HostArmada review", ["hostarmada pricing", "hostarmada cloud ssd", "hostarmada vs siteground"], "Review"],
  ["inmotion-hosting-review", "InMotion Hosting review", ["inmotion pricing", "inmotion vs bluehost", "inmotion business hosting"], "Review"],
  ["webcentral-review", "WebCentral review", ["webcentral pricing", "webcentral hosting australia", "webcentral vs crazydomains"], "Review"],
  ["hostmetro-web-hosting-review", "Hostmetro review", ["hostmetro pricing", "hostmetro unlimited hosting", "budget hosting review"], "Review"],
  ["hosting-dot-com-review", "Hosting.com review", ["hosting.com pricing", "hosting.com deal", "hosting.com vs a2"], "Review"],
  ["best-windows-hosting-providers", "best Windows hosting providers", ["windows hosting", "asp.net hosting", "best windows web host"], "Listicle"],
  ["bluehost-review", "Bluehost review", ["bluehost pricing", "bluehost wordpress", "bluehost vs dreamhost"], "Review"],
  ["best-linux-hosting-providers", "best Linux hosting providers", ["linux web hosting", "best linux host", "cpanel hosting"], "Listicle"],
  ["best-email-hosting-providers", "best email hosting providers", ["business email hosting", "email hosting pricing", "hosted email providers"], "Listicle"],
  ["top-shared-hosting-providers", "best shared hosting providers", ["shared hosting pricing", "cheap shared hosting", "shared hosting comparison"], "Listicle"],
  ["best-wordpress-hosting-australia", "best wordpress hosting australia", ["wordpress hosting australia", "managed wordpress hosting australia", "cheap wordpress hosting australia", "wordpress hosting sydney"], "Listicle"],
  ["bluehost-ai-builder-review", "Bluehost AI website builder", ["bluehost ai builder review", "bluehost ai builder pricing", "bluehost ai builder free", "how to use bluehost ai builder"], "Review"],
];

const PERFORMANCE_BLOGS = [
  ["website-speed-seo-rankings-guide", "how website speed affects SEO", ["page speed seo ranking", "core web vitals seo", "site speed optimization"], "Guide"],
  ["quick-image-optimization-speed-guide", "image optimization for website speed", ["compress images for speed", "fix slow website images", "image optimization seo"], "Guide"],
  ["ultimate-website-caching-guide-hosting", "website caching guide", ["browser caching", "server caching hosting", "cache clear best practices"], "Guide"],
];

const DNS_BLOGS = [
  ["point-interserver-domain-to-network-solutions", "point InterServer domain to Network Solutions", ["interServer nameservers", "change nameservers", "domain dns settings"], "How-to"],
];

const PAYMENT_BLOGS = [
  ["receive-wise-payments-pakistan", "Wise account eligibility in Pakistan", ["receive Wise payments in Pakistan", "Wise account details Pakistan", "Wise SWIFT payments Pakistan"], "Guide", ["payoneer-jazzcash-vs-bank-pakistan"]],
  ["stripe-pakistan-uk-ltd-vs-us-llc", "Stripe from Pakistan: UK LTD vs US LLC", ["Stripe account Pakistan", "UK LTD vs US LLC Pakistan", "Stripe foreign-country requirements"], "Guide", ["virtual-dollar-cards-pakistan"]],
  ["virtual-dollar-cards-pakistan", "virtual dollar card fees in Pakistan", ["virtual USD card Pakistan", "Pakistan card for Facebook ads", "international card fees Pakistan"], "Guide", ["stripe-pakistan-uk-ltd-vs-us-llc", "facebook-reels-monetization-pakistan"]],
  ["payoneer-jazzcash-vs-bank-pakistan", "Payoneer JazzCash vs bank withdrawal", ["Payoneer withdrawal Pakistan", "Payoneer JazzCash fee", "Payoneer to Pakistani bank"], "Comparison", ["receive-wise-payments-pakistan"]],
  ["facebook-reels-monetization-pakistan", "Facebook Reels monetization in Pakistan", ["Facebook monetization Pakistan", "Facebook creator payout Pakistan", "Meta monetization eligibility"], "Guide", ["virtual-dollar-cards-pakistan"]],
  ["payment-gateway-in-pakistan", "payment gateway in Pakistan", ["best payment gateway in Pakistan", "online payment gateway in Pakistan", "internet payment gateway Pakistan", "JazzCash payment gateway", "Easypaisa payment gateway", "PayFast Pakistan", "XPay Pakistan"], "Guide", ["best-payment-gateway-woocommerce-pakistan", "payment-gateways", "kenya-payment-gatway", "receive-wise-payments-pakistan", "stripe-pakistan-uk-ltd-vs-us-llc"]],
  ["best-payment-gateway-woocommerce-pakistan", "best payment gateway for WooCommerce Pakistan", ["WooCommerce payment gateway Pakistan", "payment gateway for WooCommerce Pakistan", "best payment gateway in Pakistan for WooCommerce", "WooCommerce payment integration Pakistan", "JazzCash WooCommerce plugin", "Easypaisa WooCommerce integration", "PayFast WooCommerce integration"], "Guide", ["payment-gateway-in-pakistan", "payment-gateways", "kenya-payment-gatway", "receive-wise-payments-pakistan", "virtual-dollar-cards-pakistan"]],
  ["payment-gateways", "payment gateways", ["payment gateway", "online payment gateways", "best payment gateways for small business", "payment gateway for ecommerce", "credit card payment gateway", "payment processor vs gateway", "merchant account"], "Guide", ["payment-gateway-in-pakistan", "best-payment-gateway-woocommerce-pakistan", "kenya-payment-gatway", "best-payment-gateways-australia"]],
  ["kenya-payment-gatway", "kenya payment gateway options for small business website", ["payment gateway Kenya", "payment gateways in Africa", "M-Pesa payment gateway", "Pesapal Kenya", "Flutterwave Kenya", "Paystack Kenya", "mobile money payment gateway Kenya"], "Guide", ["payment-gateways", "payment-gateway-in-pakistan", "best-payment-gateway-woocommerce-pakistan"]],
  ["best-payment-gateways-australia", "payment gateway australia", ["australian payment gateways", "best payment gateways in Australia", "cheapest payment gateway", "cheapest payment gateway in Australia", "payment gateway comparison Australia", "online payment gateway Australia", "merchant gateway Australia"], "Comparison", ["eway-vs-westpac-vs-nab-payment-gateway-australia", "payment-gateways-shopify-woocommerce-australia", "square-payment-gateway-australia", "nmi-payment-gateway-australia", "payment-gateways"]],
  ["eway-vs-westpac-vs-nab-payment-gateway-australia", "eway payment gateway", ["westpac payment gateway", "nab payment gateway", "eWAY vs Westpac vs NAB", "Westpac OnlinePay", "NAB Gateway", "Australian bank payment gateway", "payment gateway Australia comparison"], "Comparison", ["best-payment-gateways-australia", "payment-gateways-shopify-woocommerce-australia", "stripe-payment-gateway-australia", "square-payment-gateway-australia", "nmi-payment-gateway-australia", "payment-gateways"]],
  ["payment-gateways-shopify-woocommerce-australia", "shopify payment gateway", ["woocommerce payment gateway", "shopify payment gateway australia", "woocommerce payment gateway australia", "Shopify Payments Australia", "WooPayments Australia", "Shopify third party transaction fees Australia", "WooCommerce payment plugins Australia"], "Guide", ["best-payment-gateways-australia", "eway-vs-westpac-vs-nab-payment-gateway-australia", "stripe-payment-gateway-australia", "square-payment-gateway-australia", "nmi-payment-gateway-australia", "payment-gateways"]],
  ["stripe-payment-gateway-australia", "stripe payment gateway", ["stripe payment gateway australia", "Stripe Australia fees", "Stripe AU pricing", "Stripe BECS Direct Debit", "Stripe PayTo", "Stripe WooCommerce Australia", "Stripe Radar Australia"], "Guide", ["best-payment-gateways-australia", "eway-vs-westpac-vs-nab-payment-gateway-australia", "payment-gateways-shopify-woocommerce-australia", "square-payment-gateway-australia", "nmi-payment-gateway-australia", "payment-gateways"]],
  ["square-payment-gateway-australia", "square payment gateway", ["square payment gateway australia", "Square Australia pricing", "Square AU Payment Terms", "Square Instant Transfer Australia", "Square Afterpay Australia", "Square WooCommerce Australia"], "Guide", ["best-payment-gateways-australia", "eway-vs-westpac-vs-nab-payment-gateway-australia", "payment-gateways-shopify-woocommerce-australia", "stripe-payment-gateway-australia", "nmi-payment-gateway-australia", "payment-gateways"]],
  ["nmi-payment-gateway-australia", "nmi payment gateway", ["NMI payment gateway Australia", "NMI Payments Australia", "NMI white label gateway", "NMI Merchant Central", "NMI partner program Australia", "NMI WooCommerce plugin"], "Guide", ["best-payment-gateways-australia", "eway-vs-westpac-vs-nab-payment-gateway-australia", "payment-gateways-shopify-woocommerce-australia", "stripe-payment-gateway-australia", "square-payment-gateway-australia", "payment-gateways"]],
];

/**
 * Keyed by canonical path (no trailing slash). Blog entries also carry `slug`.
 */
export const keywordMap = {
  // ---------------------------------------------------------- hubs & landing
  "/": {
    primary: "PeoNode",
    secondary: ["technology resources", "web hosting reviews", "free online tools", "technical SEO tools"],
    intent: "Navigational (brand)",
    cluster: "E",
    pillar: null,
    tools: ["/free-tools"],
    articles: ["/blogs"],
    competes: [],
  },
  "/free-tools": {
    primary: "free web tools",
    secondary: ["free developer tools", "online web tools", "technical SEO tools", "free online utilities"],
    intent: "Navigational → Commercial",
    cluster: "E",
    pillar: "/free-tools",
    tools: [
      "/free-tools/dns-propagation",
      "/free-tools/ipchecker",
      "/free-tools/iplookup",
      "/free-tools/image-compressor",
      "/free-tools/hosting-recommender",
      "/free-tools/ai-image-detector",
    ],
    articles: ["/blogs/technical-seo-audit-checklist"],
    competes: [],
    note: "Hub owns only 'free web tools'; child tools own their own head terms.",
  },
  "/hosting": {
    primary: "best web hosting",
    secondary: ["web hosting reviews", "best web hosting providers", "hosting comparison"],
    intent: "Commercial investigation",
    cluster: "D",
    pillar: "/hosting",
    tools: ["/free-tools/hosting-recommender"],
    articles: ["/blogs/top-shared-hosting-providers", "/blogs/best-linux-hosting-providers", "/blogs/best-wordpress-hosting-australia"],
    competes: [],
    note: "Hub owns the head term; listicles own segmented heads (shared/linux/windows/email).",
  },
  "/domain": {
    primary: "domain registration deals",
    secondary: ["domain promo codes", "cheap domain names"],
    intent: "Commercial",
    cluster: "E",
    pillar: null,
    tools: [],
    articles: [],
    competes: [],
  },
  "/about": { primary: "PeoNode about", secondary: [], intent: "Navigational", cluster: "E", pillar: null, tools: [], articles: [], competes: [] },
  "/services": { primary: "PeoNode services", secondary: [], intent: "Navigational", cluster: "F", pillar: "/services", tools: [], articles: [], competes: [], note: "Navigational hub. Keeps technical-audit identity ('technical SEO audit', 'programmable SEO'); head terms for service areas belong to their child pages." },

  // ---------------------------------------------------------- cluster F service pages
  "/services/ai-automation": {
    primary: "AI automation services",
    secondary: ["AI automation agency", "AI agent development", "AI chatbot development", "WhatsApp automation services", "workflow automation services", "voice AI development", "business process automation", "AI automation company Pakistan"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: [],
    articles: ["/blogs/best-ai-website-builders"],
    competes: [],
    note: "No blog targets automation/agent/chatbot commercial terms.",
  },
  "/services/performance-marketing": {
    primary: "performance marketing agency",
    secondary: ["performance marketing services", "PPC management services", "Google Ads agency", "Google Ads management", "Meta Ads management", "TikTok Ads agency", "LinkedIn Ads management", "YouTube advertising agency", "PPC agency Pakistan"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: [],
    articles: ["/blogs/virtual-dollar-cards-pakistan", "/blogs/payment-gateway-in-pakistan"],
    competes: [],
    note: "Payment/ads-funding blogs stay informational; no PPC page existed before this.",
  },
  "/services/ai-seo": {
    primary: "AI SEO services",
    secondary: ["SEO services", "SEO agency", "technical SEO services", "technical SEO agency", "generative engine optimization", "GEO services", "answer engine optimization", "programmatic SEO services", "content SEO services", "SEO agency Pakistan"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: ["/free-tools/dns-propagation", "/free-tools/image-compressor"],
    articles: ["/blogs/website-speed-seo-rankings-guide", "/blogs/quick-image-optimization-speed-guide"],
    competes: ["/services", "/blogs/website-speed-seo-rankings-guide"],
    note: "Cannibalization control: /services keeps 'technical SEO audit' + 'programmable SEO' as navigational identity; this page owns 'SEO services'/'SEO agency' heads. Speed blogs remain informational.",
  },
  "/services/revenue-optimization": {
    primary: "conversion rate optimization services",
    secondary: ["CRO agency", "conversion optimization agency", "landing page optimization", "sales funnel optimization", "A/B testing services", "lead generation optimization", "website conversion optimization", "CRO agency Pakistan"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: ["/free-tools/image-compressor"],
    articles: ["/blogs/website-speed-seo-rankings-guide", "/blogs/quick-image-optimization-speed-guide"],
    competes: [],
    note: "No CRO content existed in the blog library.",
  },
  "/services/branding-creative": {
    primary: "brand identity design",
    secondary: ["branding agency", "brand strategy services", "graphic design services", "social media design services", "short-form video production", "UI UX design agency", "website UI UX design", "branding agency Pakistan"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: ["/free-tools/image-compressor"],
    articles: ["/blogs/best-ai-website-builders"],
    competes: ["/portfolio"],
    note: "/portfolio showcases real projects (navigational); this page owns the commercial branding terms.",
  },
  "/services/cyber-incident-recovery": {
    primary: "cyber incident recovery services",
    secondary: ["website hack recovery service", "hacked website recovery", "malware removal services", "hacked social media account recovery", "social media account recovery services", "business email compromise recovery", "hacked account recovery service", "Google Safe Browsing removal service", "SEO spam removal services", "Google Business Profile recovery services"],
    intent: "Commercial investigation",
    cluster: "F",
    pillar: "/services",
    tools: ["/free-tools/dns-propagation", "/free-tools/privacy-audit"],
    articles: [],
    competes: [],
    note: "Replaced /services/data-analytics (301). Owns all recovery head terms; no other page targets incident/account recovery, so no cannibalization.",
  },
  "/courses": { primary: "PeoNode courses", secondary: [], intent: "Navigational", cluster: "E", pillar: null, tools: [], articles: [], competes: [] },
  "/portfolio": { primary: "PeoNode portfolio", secondary: [], intent: "Navigational", cluster: "E", pillar: null, tools: [], articles: [], competes: [] },
  "/contact": { primary: "contact PeoNode", secondary: [], intent: "Navigational", cluster: "E", pillar: null, tools: [], articles: [], competes: [] },

  // ---------------------------------------------------------- cluster A tools
  "/free-tools/dns-propagation": {
    primary: "DNS propagation checker",
    secondary: ["DNS checker", "DNS propagation", "DNS records checker", "DNS lookup tool", "check nameservers"],
    intent: "Tool",
    cluster: "A",
    pillar: "/free-tools/dns-propagation",
    tools: ["/free-tools/dns-propagation"],
    articles: ["/blogs/point-interserver-domain-to-network-solutions"],
    competes: [],
    note: "Pillar of Cluster A. Hub must not use this as a primary keyword.",
  },
  "/free-tools/whois-lookup": {
    primary: "WHOIS domain lookup",
    secondary: ["domain registration lookup", "RDAP lookup", "domain registrar lookup", "domain expiry checker"],
    intent: "Tool",
    cluster: "A",
    pillar: "/free-tools/whois-lookup",
    tools: ["/free-tools/whois-lookup", "/free-tools/dns-propagation"],
    articles: ["/blogs/point-interserver-domain-to-network-solutions"],
    competes: [],
  },
  "/free-tools/domain-age-checker": {
    primary: "domain age checker",
    secondary: ["check domain age", "domain registration date", "domain creation date lookup", "how old is a domain"],
    intent: "Tool",
    cluster: "A",
    pillar: "/free-tools/domain-age-checker",
    tools: ["/free-tools/domain-age-checker", "/free-tools/whois-lookup", "/free-tools/dns-propagation"],
    articles: [],
    competes: [],
  },

  // ---------------------------------------------------------- cluster B tools
  "/free-tools/ipchecker": {
    primary: "what is my IP",
    secondary: ["find my IP address", "IP address checker", "local IP address", "trace IP address", "get my IP", "public IP lookup"],
    intent: "Tool",
    cluster: "B",
    pillar: "/free-tools/ipchecker",
    tools: ["/free-tools/ipchecker", "/free-tools/iplookup", "/free-tools/proxy-detector", "/free-tools/privacy-audit", "/free-tools/user-agent-inspector"],
    articles: [],
    competes: ["/free-tools/iplookup"],
    note: "Cannibalisation resolved: ipchecker owns self-lookup intent plus the trace/how-to informational content (which cross-links to iplookup for the lookup action); iplookup owns arbitrary-IP tool intent. Navigational competitor terms (ipinfo.io, whatsmyip.org) deliberately not targeted.",
  },
  "/free-tools/proxy-detector": {
    primary: "proxy VPN location mismatch detector",
    secondary: ["WebRTC leak test", "timezone mismatch check", "VPN consistency checker"],
    intent: "Tool",
    cluster: "B",
    pillar: "/free-tools/ipchecker",
    tools: ["/free-tools/proxy-detector", "/free-tools/ipchecker", "/free-tools/privacy-audit", "/free-tools/user-agent-inspector"],
    articles: [],
    competes: [],
  },
  "/free-tools/privacy-audit": {
    primary: "browser privacy exposure audit",
    secondary: ["what websites know about me", "browser fingerprint check", "location permission exposure"],
    intent: "Tool",
    cluster: "B",
    pillar: "/free-tools/ipchecker",
    tools: ["/free-tools/privacy-audit", "/free-tools/ipchecker", "/free-tools/proxy-detector", "/free-tools/user-agent-inspector"],
    articles: [],
    competes: [],
  },
  "/free-tools/user-agent-inspector": {
    primary: "user agent inspector",
    secondary: ["my user agent string", "browser OS detector", "user agent breakdown"],
    intent: "Tool",
    cluster: "B",
    pillar: "/free-tools/ipchecker",
    tools: ["/free-tools/user-agent-inspector", "/free-tools/ipchecker", "/free-tools/proxy-detector", "/free-tools/privacy-audit"],
    articles: [],
    competes: [],
  },
  "/free-tools/iplookup": {
    primary: "IP address lookup",
    secondary: ["IP lookup tool", "IP geolocation lookup", "ISP lookup", "IP finder"],
    intent: "Tool",
    cluster: "B",
    pillar: "/free-tools/ipchecker",
    tools: ["/free-tools/iplookup", "/free-tools/ipchecker"],
    articles: [],
    competes: ["/free-tools/ipchecker"],
    note: "Does not target 'what is my IP' or 'IP address checker'.",
  },

  // ---------------------------------------------------------- cluster C tools
  "/free-tools/image-compressor": {
    primary: "image compressor",
    secondary: ["compress image online", "free image compressor", "reduce image size", "image size reducer"],
    intent: "Tool",
    cluster: "C",
    pillar: "/free-tools/image-compressor",
    tools: ["/free-tools/image-compressor"],
    articles: [
      "/blogs/quick-image-optimization-speed-guide",
      "/blogs/website-speed-seo-rankings-guide",
      "/blogs/ultimate-website-caching-guide-hosting",
    ],
    competes: [],
    note: "Supports JPEG, PNG, WebP only — never claim GIF support.",
  },

  // ---------------------------------------------------------- cluster D tools
  "/free-tools/hosting-recommender": {
    primary: "AI hosting recommender",
    secondary: ["hosting quiz", "which hosting is best for me", "web hosting selector"],
    intent: "Tool → Commercial",
    cluster: "D",
    pillar: "/hosting",
    tools: ["/free-tools/hosting-recommender"],
    articles: ["/blogs/best-web-hosting-for-new-bloggers-in-2025", "/blogs/top-shared-hosting-providers"],
    competes: [],
  },

  // ---------------------------------------------------------- cluster G tools
  "/free-tools/ai-image-detector": {
    primary: "AI image detector",
    secondary: ["free AI image detector", "AI generated image checker", "check if image is AI generated", "is this image AI generated", "AI image detector no signup"],
    intent: "Tool",
    cluster: "G",
    pillar: "/free-tools/ai-image-detector",
    tools: ["/free-tools/ai-image-detector", "/free-tools/image-compressor", "/free-tools/privacy-audit"],
    articles: ["/blogs/quick-image-optimization-speed-guide"],
    competes: [],
    note: "Owns the AI-detection head term. No blog targets detection queries yet — a future cluster-G companion post can own 'how to tell if an image is AI generated' without touching this page's head.",
  },
};

// ------------------------------------------------------------ blog ownership
for (const [slug, primary, secondary, format] of HOSTING_BLOGS) {
  keywordMap[`/blogs/${slug}`] = {
    slug,
    primary,
    secondary,
    intent: format === "Listicle" || format === "Comparison" ? "Commercial investigation" : "Commercial (review)",
    cluster: "D",
    pillar: "/hosting",
    tools: ["/free-tools/hosting-recommender"],
    articles: [],
    competes: [],
    format,
  };
}

for (const [slug, primary, secondary, format] of PERFORMANCE_BLOGS) {
  keywordMap[`/blogs/${slug}`] = {
    slug,
    primary,
    secondary,
    intent: "Informational",
    cluster: "C",
    pillar: "/free-tools/image-compressor",
    tools: ["/free-tools/image-compressor"],
    articles: [],
    competes: [],
    format,
  };
}

for (const [slug, primary, secondary, format] of DNS_BLOGS) {
  keywordMap[`/blogs/${slug}`] = {
    slug,
    primary,
    secondary,
    intent: "Informational (how-to)",
    cluster: "A",
    pillar: "/free-tools/dns-propagation",
    tools: ["/free-tools/dns-propagation"],
    articles: [],
    competes: [],
    format,
  };
}

for (const [slug, primary, secondary, format, articles] of PAYMENT_BLOGS) {
  keywordMap[`/blogs/${slug}`] = {
    slug,
    primary,
    secondary,
    intent: "Informational",
    cluster: "E",
    pillar: "/free-tools",
    tools: [],
    articles,
    competes: [],
    format,
  };
}

keywordMap["/blogs/best-ai-website-builders"] = {
  slug: "best-ai-website-builders",
  primary: "best AI website builders",
  secondary: ["AI website builder", "AI site builder", "AI website generator", "prompt to website"],
  intent: "Commercial investigation",
  cluster: "E",
  pillar: "/free-tools",
  tools: [],
  articles: [
    "/blogs/bluehost-review",
    "/blogs/website-speed-seo-rankings-guide",
    "/blogs/top-shared-hosting-providers",
  ],
  competes: [],
  format: "Listicle",
};

/** Resolve ownership for a canonical path (or blog slug). */
export function getKeywordEntry(pathOrSlug) {
  if (!pathOrSlug) return null;
  const path = pathOrSlug.startsWith("/") ? pathOrSlug : `/blogs/${pathOrSlug}`;
  return keywordMap[path] || null;
}

/** All primary keywords — used to detect accidental double-ownership. */
export function listPrimaryKeywords() {
  return Object.entries(keywordMap).map(([path, entry]) => ({
    path,
    primary: entry.primary,
    cluster: entry.cluster,
  }));
}
