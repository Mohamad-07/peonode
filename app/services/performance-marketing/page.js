import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import ProblemSection from "@/components/services/ProblemSection";
import SubServices from "@/components/services/SubServices";
import ComparisonTable from "@/components/services/ComparisonTable";
import CapabilityBand from "@/components/services/CapabilityBand";
import ProcessSteps from "@/components/services/ProcessSteps";
import UseCases from "@/components/services/UseCases";
import Principles from "@/components/services/Principles";
import ServiceFaq from "@/components/services/ServiceFaq";
import RelatedLinks from "@/components/services/RelatedLinks";
import SiblingNav from "@/components/services/SiblingNav";
import ServiceCta from "@/components/services/ServiceCta";
import ServiceSchema from "@/components/services/ServiceSchema";
import {
  SiGoogleads,
  SiLinkedin,
  SiMeta,
  SiTiktok,
  SiYoutube,
} from "react-icons/si";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Performance Marketing & PPC Management Services",
  description:
    "Performance marketing services: Meta Ads, Google Ads, TikTok, LinkedIn and YouTube campaign management with conversion tracking, testing and clear reporting.",
  path: "/services/performance-marketing",
  keywords: [
    "performance marketing agency",
    "performance marketing services",
    "PPC management services",
    "Google Ads agency",
    "Google Ads management",
    "Meta Ads management",
    "TikTok Ads agency",
    "LinkedIn Ads management",
    "YouTube advertising agency",
    "PPC agency Pakistan",
    "performance marketing agency USA",
  ],
});

const path = "/services/performance-marketing";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Performance Marketing" },
];

const problems = [
  {
    title: "Spend without a feedback loop",
    body: "Campaigns run for months judged on platform clicks because nobody connected forms, calls and purchases back to a source. Decisions get made on the wrong numbers.",
  },
  {
    title: "Budget spread too thin",
    body: "Every platform and objective gets a little, nothing gets enough data to learn, and nobody can say which campaign produced the sale.",
  },
  {
    title: "Creative fatigue",
    body: "The same ad keeps running because producing the next one was nobody's job. Frequency rises, response falls, and the account looks saturated.",
  },
  {
    title: "Traffic landing on the wrong page",
    body: "The ad promises one thing, the page says another, and the click is wasted before a visitor reads a word.",
  },
];

const comparisonRows = [
  [
    "Google Ads",
    "Captures existing demand — people already searching",
    "Enquiries, sales, store visits",
    "Broad terms drain budget without negative keywords",
  ],
  [
    "Meta Ads (Facebook & Instagram)",
    "Creates and retargets demand with visual creative",
    "Reach, leads, e-commerce sales",
    "Creative fatigue; tracking needs careful setup",
  ],
  [
    "TikTok Ads",
    "Reaches people through native short-form video",
    "Awareness and consideration",
    "Creative must feel native, not polished",
  ],
  [
    "LinkedIn Ads",
    "Targets by role, industry and company size",
    "B2B leads and pipeline",
    "Higher click costs — targeting must stay tight",
  ],
  [
    "YouTube Ads",
    "Demonstrates products and warms up retargeting",
    "Consideration and recall",
    "The first five seconds decide everything",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Meta Ads Management",
    tagline: "Facebook and Instagram campaigns built around creative testing.",
    what: "Meta's advantage is reach and creative — showing your message to people who have not searched for you yet, then bringing them back. In most accounts the weakness is the opposite: creative stops after launch while the auction keeps spending.",
    work: "We structure campaigns by objective and audience, run a creative testing rhythm across hooks, formats and offers, set up the pixel and Conversions API correctly, and manage budget between cold, warm and retargeting audiences. Reporting reads on qualified leads and sales, not impressions.",
    deliverables: [
      "Campaign structure by objective and audience",
      "Creative testing plan with briefs and a test backlog",
      "Pixel and Conversions API conversion tracking",
      "Optimization notes and reporting against leads and sales",
    ],
    fit: "E-commerce, local businesses and consumer brands in markets where Facebook and Instagram influence what people buy — including Pakistan's retail and service economy.",
  },
  {
    index: "02",
    title: "Google Ads Management",
    tagline: "Search, Shopping and Performance Max for high-intent demand.",
    what: "Google Ads puts you in front of people already typing what they need. The waste hides in the details: broad match without negatives, brand terms paying for clicks you already earn organically, and Shopping feeds that disapprove products silently.",
    work: "We build structure around intent stages, run search-term reviews with negative keyword lists, keep Shopping and Performance Max feeds healthy, set bidding strategies to the conversion data actually available, and align ad copy with the landing page it sends people to.",
    deliverables: [
      "Intent-based account and campaign structure",
      "Search-term reviews and negative keyword management",
      "Shopping and Performance Max feed hygiene",
      "Conversion tracking setup and budget pacing",
    ],
    fit: "Businesses where buyers search before buying — professional services, e-commerce, SaaS and home services — and any account currently spending on irrelevant queries.",
  },
  {
    index: "03",
    title: "TikTok Ads Management",
    tagline: "Native short-form creative that earns attention.",
    what: "TikTok rewards content that looks like the feed it appears in. Polished brand ads underperform, and campaigns fail when creative is produced once instead of tested continuously.",
    work: "We plan hooks and formats around what the platform rewards, structure campaigns for controlled testing volume, amplify organic posts that are already working, and iterate weekly on watch-through and conversion data.",
    deliverables: [
      "Creative concepts and hook testing plan",
      "Campaign structure built for controlled testing",
      "Amplification of organic posts that already perform",
      "Weekly creative iteration against performance data",
    ],
    fit: "Consumer brands, e-commerce and businesses selling to younger audiences — where attention is affordable but creative volume is the real constraint.",
  },
  {
    index: "04",
    title: "LinkedIn Ads Management",
    tagline: "B2B targeting by role, industry and company.",
    what: "LinkedIn is the mainstream platform where you can address someone by job title and company size. That precision has a price: clicks cost more, so targeting and offer must be narrow enough to justify them.",
    work: "We build audience combinations from roles, industries and company profiles, run sponsored content and lead generation forms with message match, and exclude the job-seeker and student traffic that quietly consumes B2B budgets.",
    deliverables: [
      "Audience and exclusion strategy",
      "Sponsored content and lead gen form campaigns",
      "Message match from ad to landing page",
      "Cost-per-qualified-lead reporting",
    ],
    fit: "SaaS companies, agencies, professional services and manufacturers selling to other businesses, where one good account outweighs a hundred casual clicks.",
  },
  {
    index: "05",
    title: "YouTube Advertising",
    tagline: "Video that demonstrates, then brings people back.",
    what: "YouTube sits between demand creation and demand capture: it explains a product before someone searches for it, and warms up visitors who return later. It fails when the opening seconds are branding instead of a reason to keep watching.",
    work: "We plan in-stream and bumper formats around a clear hook, build sequencing from awareness through consideration to remarketing, connect viewing audiences to conversion goals, and report on what happened after the view — not the view count.",
    deliverables: [
      "Format and hook strategy across in-stream and bumper",
      "Audience sequencing from reach to retargeting",
      "Conversion measurement beyond view counts",
      "Reporting on post-view outcomes",
    ],
    fit: "Products and services that need explaining — e-commerce with a story, education and SaaS demos — plus brands remarketing to audiences already familiar with them.",
  },
];

const processSteps = [
  {
    title: "Audit & tracking",
    body: "Review the existing account and confirm conversions fire correctly, so waste is visible before anything is changed.",
  },
  {
    title: "Strategy & structure",
    body: "Agree the objective, the platform mix and the campaign structure — with budgets sized for how each platform learns.",
  },
  {
    title: "Launch & learn",
    body: "Ship with clean naming, working tracking and message match between ad and page, then read the first data carefully.",
  },
  {
    title: "Optimize",
    body: "Search-term reviews, creative iteration, audience tuning and budget reallocation on a fixed rhythm.",
  },
  {
    title: "Report & plan",
    body: "Reporting against enquiries and sales, with the next test already planned rather than improvised.",
  },
];

const useCases = [
  {
    title: "E-commerce",
    body: "Shopping and catalog campaigns on Google and Meta, retargeting sequences, and creative testing against real purchase data — not add-to-carts alone.",
  },
  {
    title: "Local businesses",
    body: "Search campaigns built around service and area intent, call tracking, and Meta reach for the neighbourhood you actually serve.",
  },
  {
    title: "SaaS companies",
    body: "Intent capture on search, demonstration on YouTube, and LinkedIn where the buyer is defined by role rather than by keyword.",
  },
  {
    title: "B2B companies",
    body: "Narrow LinkedIn audiences with exclusions that protect budget, feeding qualified leads into a sales process you can measure.",
  },
  {
    title: "Professional services",
    body: "High-intent search around specific client problems, with landing pages that answer the question the ad raised.",
  },
  {
    title: "Startups",
    body: "One or two channels run properly instead of five run thinly — testing spend until a repeatable path to a customer appears.",
  },
];

const principles = [
  {
    title: "Objectives before platforms",
    body: "The mix follows how your buyers decide, not a standard package. Sometimes the honest recommendation is a single channel, run properly.",
  },
  {
    title: "Tracking first, spend second",
    body: "We do not scale a campaign whose conversions nobody trusts. Measurement is confirmed before optimization begins.",
  },
  {
    title: "Creative is a system, not an asset",
    body: "Ads get a production rhythm and a test backlog, because creative fatigue erodes performance faster than bid changes repair it.",
  },
  {
    title: "No guaranteed returns",
    body: "We do not promise ROAS, leads or revenue — markets, offers and budgets move. We commit to disciplined testing and reporting you can verify.",
  },
];

const faqs = [
  {
    q: "What is the difference between PPC and performance marketing?",
    a: "PPC is the buying model — paying for clicks on platforms such as Google Ads. Performance marketing is the wider discipline: planning paid channels against a business objective, with tracking, creative and landing pages treated as one system rather than separate jobs.",
  },
  {
    q: "Which platform should we start with?",
    a: "It follows your buyers. If people already search for what you sell, search captures that demand first. If the product needs explaining or discovering, social and video create it. We recommend a mix after reviewing your audience, margins and current data — not before.",
  },
  {
    q: "Who owns the ad accounts?",
    a: "You do. Accounts are created in your business's name, and your business keeps ownership of the accounts, the data and the creative. We work as a user inside your account rather than running campaigns behind our own.",
  },
  {
    q: "How is advertising budget handled?",
    a: "Media budget is paid directly to the platform — Google, Meta, TikTok, LinkedIn — and is kept separate from management fees, so you always see what actually reached the auction and what did not.",
  },
  {
    q: "Do you guarantee ROAS, leads or sales?",
    a: "No. Anyone guaranteeing returns is guessing. What we commit to is a process: correct tracking, structured tests, regular optimization, and reporting you can reconcile against your own sales data.",
  },
  {
    q: "How much budget do we need?",
    a: "It depends on your market, margins and platform — click costs differ widely between a local service and a national e-commerce brand. We model a realistic budget from your objectives before recommending spend instead of publishing a one-size figure.",
  },
  {
    q: "Do you work with businesses in Pakistan and internationally?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Projects run remotely in English with written reporting throughout.",
  },
];

const relatedLinks = [
  {
    href: "/services/conversion-ecommerce-growth",
    label: "Conversion and e-commerce growth",
    note: "Improve the landing pages and checkout experience behind the advertising traffic.",
  },
  {
    href: "/services/micro-influencer-creator-seeding",
    label: "Micro-influencer and creator seeding",
    note: "Create usable creator content that can become a consistent paid-social test library.",
  },
  {
    href: "/blogs/virtual-dollar-cards-pakistan",
    label: "Funding Meta ads from Pakistan",
    note: "Our guide to virtual dollar cards and the payment checks Pakistani advertisers face.",
  },
  {
    href: "/blogs/payment-gateway-in-pakistan",
    label: "Payment gateways in Pakistan",
    note: "Before scaling e-commerce ads, the checkout has to work — the complete local guide.",
  },
  {
    href: "/portfolio",
    label: "Sites we have built",
    note: "Campaigns need somewhere worth sending traffic — see the websites and stores we have built.",
  },
];

const PerformanceMarketingPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="Performance Marketing Services"
        description="Performance marketing and PPC management across Google Ads, Meta, TikTok, LinkedIn and YouTube, with conversion tracking, structured testing and reporting for businesses in Pakistan and international markets."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="Performance Marketing"
          title={
            <>
              Performance Marketing That Makes{" "}
              <span className="text-brand-red">Every Advertising Decision Count</span>
            </>
          }
          description="We plan, launch and optimize advertising across search, social and video platforms — with conversion tracking that ties spend to enquiries and sales instead of clicks. Working with businesses in Pakistan and international markets."
          breadcrumbs={breadcrumbs}
          topics={[
            "Meta Ads Management",
            "Google Ads Management",
            "TikTok Ads Management",
            "LinkedIn Ads Management",
            "YouTube Advertising",
          ]}
          primaryCta={{ href: "/contact", label: "Talk to Our Team" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="campaign"
        />

        <ProblemSection
          eyebrow="The problem"
          title="Why ad accounts stop producing"
          copy="Most advertising accounts do not fail on targeting. They fail on feedback loops, creative volume and the page behind the click."
          problems={problems}
          opportunity={{
            title: "Fix measurement before scaling spend.",
            body: "Campaigns are only as good as the numbers behind them. We confirm that conversions fire correctly first, so every optimization decision rests on data your business can actually trust.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">Platform fit</span>
              <h2 className="section-title mt-4">
                Which platform, for which job
              </h2>
              <p className="section-copy mt-4">
                The five platforms we manage are not interchangeable. Each wins
                at a different stage of how people decide to buy.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="Platform strengths"
                columns={[
                  "Platform",
                  "What it does best",
                  "Typical objective",
                  "Watch-outs",
                ]}
                rows={comparisonRows}
                note="We recommend the mix that matches how your buyers actually decide — not every business needs every platform."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Five advertising services, run hands-on"
          copy="Each platform is managed as its own discipline — its own creative, its own targeting logic and its own definition of a result."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Platforms"
          title="The channels we run every day"
          copy="Every platform below is managed directly — structure, testing and reporting happen inside your own ad accounts, with the history visible to you."
          tone="off"
          logos={[
            { name: "Google Ads", Icon: SiGoogleads },
            { name: "Meta Ads", Icon: SiMeta },
            { name: "TikTok Ads", Icon: SiTiktok },
            { name: "LinkedIn Ads", Icon: SiLinkedin },
            { name: "YouTube", Icon: SiYoutube },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="A campaign cycle you can follow"
          copy="Every stage produces something you can inspect — no black-box account management."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Who each approach suits"
          copy="Objectives differ by business model, so the channel emphasis does too."
          cases={useCases}
          variant="rows"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we make advertising decisions"
          copy="Media buying is a series of judgments under uncertainty. These principles keep those judgments honest."
          principles={principles}
          note="Account structure, spend decisions and results are explained in plain language — you should always be able to say where the budget went and what it produced."
          tone="dark"
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions before you commit ad budget"
          copy="On platforms, ownership, budgets and reporting."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={
            <>
              Let&apos;s make the next advertising decision a measured one.
            </>
          }
          copy="Share your accounts, your objective and what has been tried. We will review structure and tracking first, then show you where the budget is actually going."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default PerformanceMarketingPage;
