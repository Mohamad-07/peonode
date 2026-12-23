import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Megaphone,
  Radar,
  ShoppingCart,
  ShieldCheck,
  ShieldAlert,
  Target,
  Users,
  Video,
} from "lucide-react";
import Reveal from "./Reveal";

const categories = [
  {
    index: "01",
    icon: Bot,
    title: "AI & Automation",
    href: "/services/ai-automation",
    description:
      "Deploy agents and automations that take repetitive work off your team's plate — qualification, support, and internal workflows running around the clock.",
    items: [
      "AI Agents",
      "AI Chatbots",
      "WhatsApp Automation",
      "Voice AI Solutions",
      "Workflow Automation",
    ],
    // Large black anchor card with pill-style capabilities.
    span: "lg:col-span-7",
    card: "bg-brand-ink border border-white/10 text-white hover:border-white/25",
    indexClass: "text-white/25",
    titleClass: "text-white",
    descriptionClass: "text-white/70",
    itemClass:
      "rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/90",
    itemWrapperClass: "flex flex-wrap gap-2",
    linkClass: "text-white hover:text-white",
    arrowClass: "group-hover:text-brand-red",
    dividerClass: "border-white/10",
    iconClass: "bg-white/10 text-brand-red",
  },
  {
    index: "02",
    icon: Megaphone,
    title: "Performance Marketing",
    href: "/services/performance-marketing",
    description:
      "Paid campaigns managed platform by platform, with creative, targeting, and budgets tuned toward return — not vanity impressions.",
    items: [
      "Meta Ads Management",
      "Google Ads Management",
      "TikTok Ads Management",
      "LinkedIn Ads Management",
      "YouTube Advertising",
    ],
    // Solid brand-red card with arrow list.
    span: "lg:col-span-5",
    card: "bg-brand-red text-white hover:bg-brand-dark",
    indexClass: "text-white/50",
    titleClass: "text-white",
    descriptionClass: "text-white",
    itemClass: "flex items-start gap-2.5 text-sm text-white",
    linkClass: "text-white hover:text-white",
    dividerClass: "border-white/30",
    iconClass: "bg-white/15 text-white",
    arrow: true,
  },
  {
    index: "03",
    icon: Radar,
    title: "AI SEO & Search Visibility",
    href: "/services/ai-seo",
    description:
      "Rank in classic results and get cited in AI answers — from crawl health to entity-led content architecture.",
    items: [
      "Technical SEO",
      "Generative Engine Optimization",
      "Answer Engine Optimization",
      "Programmatic SEO",
      "Content & Semantic SEO",
    ],
    // White card with a brand-red rule across the top.
    span: "lg:col-span-4",
    card:
      "bg-white border border-brand-line border-t-2 border-t-brand-red shadow-soft hover:shadow-lift",
    indexClass: "text-brand-red",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass:
      "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-brand-off text-brand-red",
  },
  {
    index: "04",
    icon: Target,
    title: "Revenue & Conversion Optimization",
    href: "/services/revenue-optimization",
    description:
      "Find where visitors drop off and fix it — research, testing, and funnels built around how people actually buy.",
    items: [
      "Conversion Rate Optimization",
      "Landing Page Optimization",
      "Sales Funnel Optimization",
      "A/B Testing",
      "Lead Conversion Systems",
    ],
    // Off-white card with a numbered list.
    span: "lg:col-span-4",
    card: "bg-brand-off border border-brand-line hover:shadow-lift",
    indexClass: "text-brand-gray",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass: "flex items-baseline gap-3 text-sm text-brand-gray",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-[#555555]/30",
    iconClass: "bg-white text-brand-red border border-brand-line",
    numbered: true,
  },
  {
    index: "05",
    icon: ShieldAlert,
    title: "Cyber Incident Recovery",
    href: "/services/cyber-incident-recovery",
    description:
      "Get back in control after a breach - hacked site cleanup, account and email recovery, Google warning removal, and hardening so it does not happen twice.",
    items: [
      "Website Hack Recovery",
      "Social Media Account Recovery",
      "Business Email Recovery",
      "Google Warning Removal",
      "Post-Incident Hardening",
    ],
    // Full-width split card: intro left, capabilities right.
    span: "lg:col-span-12",
    card: "bg-white border border-brand-line shadow-soft hover:shadow-lift",
    indexClass: "text-brand-red",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass:
      "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-brand-off text-brand-red",
    split: true,
  },
  {
    index: "06",
    icon: ShoppingCart,
    title: "Conversion & E-Commerce Growth",
    href: "/services/conversion-ecommerce-growth",
    description:
      "Turn existing traffic into customers with stronger landing pages, cleaner checkouts and e-commerce journeys built for action.",
    items: ["Landing Page & Funnel CRO", "Shopify & WooCommerce", "Payment Gateways", "Checkout Fixes", "Fast Startup Websites"],
    span: "lg:col-span-6",
    card: "bg-white border border-brand-line hover:shadow-lift",
    indexClass: "text-brand-red",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass: "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-brand-off text-brand-red border border-brand-line",
  },
  {
    index: "07",
    icon: Users,
    title: "Community & Reddit/Forum Growth",
    href: "/services/community-reddit-growth",
    description:
      "Build credible brand presence through authentic participation, useful answers and relevant third-party discussions.",
    items: ["Reddit & Subreddit Seeding", "Quora Authority Answers", "Third-Party Placements", "Brand Mention Monitoring"],
    span: "lg:col-span-6",
    card: "bg-brand-off border border-brand-line hover:shadow-lift",
    indexClass: "text-brand-gray",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass: "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-white text-brand-red border border-brand-line",
  },
  {
    index: "08",
    icon: Users,
    title: "Micro-Influencer & Creator Seeding",
    href: "/services/micro-influencer-creator-seeding",
    description:
      "Run relevant nano- and micro-creator campaigns that generate useful product awareness and adaptable user-generated content.",
    items: ["Creator Discovery & Vetting", "Product Seeding", "Briefing & Deliverables", "Whitelisting & Spark Ads"],
    span: "lg:col-span-4",
    card: "bg-white border border-brand-line border-t-2 border-t-brand-red hover:shadow-lift",
    indexClass: "text-brand-red",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass: "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-brand-off text-brand-red",
  },
  {
    index: "09",
    icon: Video,
    title: "AI Video & Ad Creative",
    href: "/services/ai-video-ad-creative",
    description:
      "Produce more platform-native creative variations for testing, without the bottleneck of a traditional studio cycle.",
    items: ["Product Video Ads", "Hook & Script Variations", "Static & Carousel Packs", "Localized Reels & TikToks"],
    span: "lg:col-span-4",
    card: "bg-brand-ink border border-white/10 text-white hover:border-white/25",
    indexClass: "text-white/25",
    titleClass: "text-white",
    descriptionClass: "text-white/70",
    itemClass: "rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/90",
    itemWrapperClass: "flex flex-wrap gap-2",
    linkClass: "text-white hover:text-white",
    arrowClass: "group-hover:text-brand-red",
    dividerClass: "border-white/10",
    iconClass: "bg-white/10 text-brand-red",
  },
  {
    index: "10",
    icon: ShieldCheck,
    title: "Website Security Hardening",
    href: "/services/website-security-hardening",
    description:
      "Reduce common website and email risks with practical hardening, patch management, WAF protection and reliable backups.",
    items: ["Security Hardening", "Cloudflare WAF", "Automated Backups", "DMARC Protection"],
    span: "lg:col-span-4",
    card: "bg-white border border-brand-line hover:shadow-lift",
    indexClass: "text-brand-red",
    titleClass: "text-brand-ink",
    descriptionClass: "text-brand-gray",
    itemClass: "flex items-start gap-2.5 text-sm text-brand-gray before:h-1.5 before:w-1.5 before:mt-1.5 before:shrink-0 before:rounded-full before:bg-brand-red",
    linkClass: "text-brand-red hover:text-brand-dark",
    dividerClass: "border-brand-line",
    iconClass: "bg-brand-off text-brand-red border border-brand-line",
  },
];

const CapabilityList = ({ category }) => {
  const items = (
    <ul
      className={
        category.itemWrapperClass ||
        (category.split
          ? "grid gap-x-8 gap-y-3 sm:grid-cols-2"
          : "flex flex-col gap-2.5")
      }
    >
      {category.items.map((item, i) => (
        <li key={item} className={category.itemClass}>
          {category.numbered && (
            <span className="font-display text-xs italic text-brand-gray">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          {category.arrow && (
            <span aria-hidden="true" className="mt-0.5">
              &rarr;
            </span>
          )}
          {item}
        </li>
      ))}
    </ul>
  );

  if (category.split) {
    return (
      <div className="lg:flex-1 lg:border-l lg:border-brand-line lg:pl-10">
        {items}
      </div>
    );
  }
  return items;
};

const Capabilities = () => {
  return (
    <section id="capabilities" className="section scroll-mt-24 bg-white">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 border-b border-brand-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="section-title mt-4">
              Ten capabilities, planned and executed by{" "}
              <span className="text-brand-red">specialists</span>.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-gray">
            Pick a single capability or connect several into one system — each
            is planned, built, and measured hands-on by the team that runs it.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {categories.map((category, i) => {
            const Icon = category.icon;

            return (
              <Reveal
                key={category.title}
                delay={(i % 3) * 80}
                className={`${category.span} h-full`}
              >
                <div
                  className={`group flex h-full flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 sm:p-7 ${category.card}`}
                >
                  <div
                    className={
                      category.split
                        ? "flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10"
                        : "flex flex-1 flex-col"
                    }
                  >
                    <div
                      className={
                        category.split
                          ? "lg:max-w-md"
                          : "flex flex-1 flex-col"
                      }
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${category.iconClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`font-display text-3xl italic leading-none ${category.indexClass}`}
                          aria-hidden="true"
                        >
                          {category.index}
                        </span>
                      </div>

                      <h3
                        className={`mt-5 text-xl font-semibold tracking-tight sm:text-2xl ${category.titleClass}`}
                      >
                        {category.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${category.descriptionClass}`}
                      >
                        {category.description}
                      </p>

                      {!category.split && (
                        <div className="mt-auto pt-5">
                          <CapabilityList category={category} />
                        </div>
                      )}
                    </div>

                    {category.split && <CapabilityList category={category} />}
                  </div>

                  <div
                    className={`mt-6 border-t pt-4 ${category.split ? "lg:mt-8" : ""} ${category.dividerClass}`}
                  >
                    <Link
                      href={category.href}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition ${category.linkClass}`}
                    >
                      Explore this capability
                      <ArrowRight
                        className={`h-4 w-4 transition group-hover:translate-x-1 ${category.arrowClass || ""}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal
          delay={120}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-line bg-brand-off p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-lg font-semibold text-brand-ink">
              Not sure which capability you need first?
            </h3>
            <p className="mt-1 text-sm text-brand-gray">
              Describe the business problem — we will map it to the right mix of
              services.
            </p>
          </div>
          <Link href="/contact" className="btn-primary group shrink-0">
            Discuss a Project
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Capabilities;
