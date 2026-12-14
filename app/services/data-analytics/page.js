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
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Marketing Analytics Services — GA4, GTM, Tracking & Dashboards",
  description:
    "Marketing analytics services: Google Analytics 4 setup, Google Tag Manager, conversion tracking, attribution and dashboards that turn raw data into decisions.",
  path: "/services/data-analytics",
  keywords: [
    "marketing analytics services",
    "data analytics services",
    "Google Analytics 4 setup",
    "GA4 implementation",
    "Google Tag Manager services",
    "conversion tracking setup",
    "marketing attribution services",
    "business intelligence dashboards",
    "GA4 implementation services USA",
    "conversion tracking agency UK",
  ],
});

const path = "/services/data-analytics";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Data Analytics" },
];

const problems = [
  {
    title: "Numbers nobody trusts",
    body: "Two dashboards disagree, totals move between reports, and every meeting starts by arguing about which figure is right instead of what to do.",
  },
  {
    title: "Conversions that never fired",
    body: "Forms submitted but not recorded, purchases tracked twice, and ad platforms claiming credit for sales that came from somewhere else.",
  },
  {
    title: "Data without decisions",
    body: "Reports arrive on schedule and change nobody's mind — charts of everything, insights about nothing.",
  },
  {
    title: "Privacy rules ignored",
    body: "Consent behaviour never checked, cookies firing before approval, and measurement that quietly breaks the moment a regulation is enforced.",
  },
];

const comparisonRows = [
  [
    "Google Analytics 4",
    "Sessions, users, events and conversions",
    "What people do on your site or app",
    "Needs correct event design to answer real questions",
  ],
  [
    "Google Tag Manager",
    "Where and when tags fire",
    "The plumbing — pixels, events, conversions",
    "A wrong container change breaks tracking silently",
  ],
  [
    "Conversion tracking",
    "The specific actions worth money",
    "Leads, purchases, sign-ups",
    "Duplicates and gaps distort every platform report",
  ],
  [
    "Attribution",
    "Which channels contributed to a result",
    "Budget decisions across channels",
    "No model sees every touchpoint — read with humility",
  ],
  [
    "Dashboards",
    "The readable layer for humans",
    "Regular reporting and monitoring",
    "Garbage in, polished garbage out",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Google Analytics 4 Setup & Implementation",
    tagline: "Measurement designed around your questions, not defaults.",
    what: "GA4 out of the box records generic activity. Useful measurement starts from the decisions you need to make — which campaigns produce customers, which pages assist sales — and defines the events that answer them.",
    work: "We audit or create the GA4 property, design an event schema around your actual questions, configure conversions and key events, enable the right enhanced measurement, and validate everything against real user paths before it becomes the basis for decisions.",
    deliverables: [
      "GA4 property audit or clean implementation",
      "Event and conversion schema designed for your questions",
      "Enhanced measurement and key events configured",
      "Validation against real user journeys",
    ],
    fit: "Businesses on default GA4 setup — or none at all — who need trustworthy numbers before spending another dollar on traffic.",
  },
  {
    index: "02",
    title: "Google Tag Manager Services",
    tagline: "One container, every tag in order.",
    what: "Tag Manager is where tracking actually lives — pixels, conversion tags, remarketing, consent. When it is unmanaged, tags duplicate, fire on the wrong pages, and a single careless publish breaks measurement for everyone.",
    work: "We structure the container with naming conventions and documentation, move tags from hard-coded snippets to governed triggers, wire consent-aware firing, and test every change in preview before publish — so tracking changes become routine instead of risky.",
    deliverables: [
      "Organised container with naming conventions",
      "Consent-aware tag and trigger configuration",
      "Documented change process and preview testing",
      "Regular audit for duplicates and decay",
    ],
    fit: "Any site running multiple marketing tags — especially those where 'who changed the container' has ever been a real question.",
  },
  {
    index: "03",
    title: "Conversion Tracking Setup",
    tagline: "The events that connect effort to revenue.",
    what: "Conversion tracking is the bridge between marketing spend and business results — form submissions, calls, purchases and sign-ups recorded correctly and attributed back to their source. Broken here, and every platform optimizes toward the wrong thing.",
    work: "We define what counts as a conversion with your team, implement it across GA4 and the ad platforms with deduplication, verify each event end to end from real user action to recorded result, and keep a baseline so changes are caught immediately.",
    deliverables: [
      "Conversion definitions agreed with your team",
      "Implementation across GA4 and ad platforms",
      "End-to-end verification from action to record",
      "Alerting so broken tracking is noticed fast",
    ],
    fit: "Any business running ads or email — and especially anyone who has ever discovered a conversion was silently missing for weeks.",
  },
  {
    index: "04",
    title: "Attribution & Cross-Platform Measurement",
    tagline: "Understanding which channels actually contributed.",
    what: "People discover you on one channel and convert on another. Attribution tries to credit that journey honestly — and every model has limits, because no single system sees the whole path.",
    work: "We connect platform measurement to your own data, set up cross-channel reporting that reconciles rather than contradicts, compare models where platform data allows, and present conclusions with their uncertainty stated — so budget decisions are informed, not oversold.",
    deliverables: [
      "Cross-channel measurement setup",
      "Reconciliation between platform and analytics data",
      "Attribution views compared with caveats stated",
      "Clear guidance on what the data can and cannot say",
    ],
    fit: "Businesses advertising on multiple platforms where each platform's self-reported numbers add up to more than the total.",
  },
  {
    index: "05",
    title: "Reporting Dashboards",
    tagline: "One readable view your team actually opens.",
    what: "A dashboard earns its place when it changes behaviour — surfacing what needs attention this week. Most dashboards do the opposite: forty widgets, no narrative, and a meeting spent explaining them instead of deciding.",
    work: "We define the decisions each audience makes, build dashboards around those decisions with the minimum useful set of metrics, annotate what normal looks like, and keep them maintained as the business changes.",
    deliverables: [
      "Dashboard scoped to real decisions",
      "Metrics defined and documented",
      "Baselines and annotations for context",
      "Ongoing maintenance as questions change",
    ],
    fit: "Teams drowning in reports from five tools who want one view they can trust in a weekly meeting.",
  },
];

const processSteps = [
  {
    title: "Audit",
    body: "Inventory existing tags, properties and reports — what fires, what is wrong, what is missing.",
  },
  {
    title: "Define",
    body: "Agree what a conversion is, which questions matter and what each audience needs to see.",
  },
  {
    title: "Implement",
    body: "Events, tags and conversions built with documentation, naming rules and consent respected.",
  },
  {
    title: "Validate",
    body: "Every event verified end to end against real user paths before anything reports on it.",
  },
  {
    title: "Report",
    body: "Dashboards delivered with definitions, baselines and a maintenance plan — not a one-off export.",
  },
];

const useCases = [
  {
    title: "E-commerce",
    body: "Purchase, refund and product-level events wired so ROAS reporting can be reconciled against actual revenue.",
  },
  {
    title: "Lead generation",
    body: "Form submissions and calls tracked with source and campaign intact — from first click to sales handoff.",
  },
  {
    title: "SaaS",
    body: "Sign-ups, activations and trial events measured along the funnel, not just the top of it.",
  },
  {
    title: "Multi-channel advertisers",
    body: "Cross-platform reconciliation so budget decisions rest on totals that agree with themselves.",
  },
  {
    title: "Privacy-sensitive markets",
    body: "Consent-aware measurement for businesses operating under GDPR, UK GDPR or local requirements.",
  },
  {
    title: "Post-audit cleanups",
    body: "For teams who suspect their numbers are wrong — a full audit, then a rebuild of what matters.",
  },
];

const principles = [
  {
    title: "Questions before charts",
    body: "We start from the decisions you need to make, then build the minimum measurement that answers them. Dashboards follow questions, never the reverse.",
  },
  {
    title: "Verified, not assumed",
    body: "Every event is tested from a real user action to the recorded result. If we cannot reproduce it end to end, it does not go in a report.",
  },
  {
    title: "Honest about limits",
    body: "Attribution models disagree, platforms inflate their own role, and no number is perfect. We state what the data cannot tell you as plainly as what it can.",
  },
  {
    title: "Privacy is part of correct",
    body: "Consent behaviour is configured and tested as part of the build — measurement that ignores consent rules is measurement with an expiry date.",
  },
];

const faqs = [
  {
    q: "Why fix tracking before buying more ads?",
    a: "Because platforms optimize toward whatever conversion event they receive. If the event is wrong, incomplete or duplicated, every bidding decision compounds the error — you end up scaling the wrong audience with confidence.",
  },
  {
    q: "What is the difference between GA4 and Google Tag Manager?",
    a: "GA4 is the analytics property that records and reports activity. Tag Manager is the container where tags and events are configured and fired. They work together: GTM is usually how measurement reaches GA4 and the ad platforms in the first place.",
  },
  {
    q: "Can attribution identify every conversion source?",
    a: "No. Cross-device journeys, privacy restrictions and offline steps mean no model sees the complete path — and each model makes different assumptions about credit. We present comparisons with their limits stated rather than one confident-looking number.",
  },
  {
    q: "How long does a GA4 and tracking implementation take?",
    a: "Depends on the site's complexity, how many platforms are involved and the state of the existing setup. A focused audit and repair moves faster than a greenfield implementation across several properties. We scope it with a timeline once we have seen what exists.",
  },
  {
    q: "Do you work with our developers?",
    a: "Yes. Most work happens in GA4, GTM and the ad platforms directly; anything requiring code changes is delivered as clear specifications your team ships, with verification after release. We can also implement directly where we have access.",
  },
  {
    q: "What about consent and privacy requirements?",
    a: "Consent-aware configuration is part of the build: tags that respect user choice, firing rules that follow consent state, and testing that confirms behaviour under each consent path. We advise on implementation; compliance decisions remain with your legal advisors.",
  },
  {
    q: "Do you provide analytics services for businesses in Pakistan?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Projects run remotely in English with written documentation throughout.",
  },
];

const relatedLinks = [
  {
    href: "/free-tools/privacy-audit",
    label: "Privacy Exposure Audit",
    note: "See what your site exposes about its visitors — a starting point for consent-aware measurement.",
  },
  {
    href: "/blogs/website-speed-seo-rankings-guide",
    label: "Page speed and its effects",
    note: "Why performance belongs in the same conversation as measurement — it changes what the data shows.",
  },
  {
    href: "/services/performance-marketing",
    label: "Performance marketing",
    note: "Advertising managed on top of the tracking foundation built here.",
  },
];

const DataAnalyticsPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="Data Analytics & Intelligence Services"
        description="Marketing analytics services covering Google Analytics 4 setup, Google Tag Manager, conversion tracking, attribution and reporting dashboards for businesses in Pakistan and international markets."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="Data Analytics"
          title={
            <>
              Make Better Business Decisions With{" "}
              <span className="text-brand-red">Reliable Data and Clear Insights</span>
            </>
          }
          description="GA4, Google Tag Manager, conversion tracking, attribution and dashboards — measurement built to answer real questions, verified end to end, and readable by the people who act on it."
          breadcrumbs={breadcrumbs}
          topics={[
            "Google Analytics 4 Setup",
            "Google Tag Manager",
            "Conversion Tracking",
            "Attribution & Measurement",
            "Reporting Dashboards",
          ]}
          primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="measurement"
        />

        <ProblemSection
          eyebrow="The problem"
          title="When the numbers cannot be trusted"
          copy="Most reporting problems are not missing data — they are unverified data. Events that fire twice, conversions that never fired, and dashboards nobody reconciles against reality."
          problems={problems}
          opportunity={{
            title: "Measurement is the foundation under every other spend.",
            body: "Advertising, CRO and content decisions all rest on the same layer. When it is correct, teams argue about what to do; when it is broken, they argue about whether the numbers are real — and the market moves while they do.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">The measurement stack</span>
              <h2 className="section-title mt-4">
                Five layers, each with one job
              </h2>
              <p className="section-copy mt-4">
                Confusing these layers is how teams end up with forty widgets
                and no answer to the question they actually asked.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="What each layer does"
                columns={[
                  "Layer",
                  "What it does",
                  "Best suited to",
                  "Watch-outs",
                ]}
                rows={comparisonRows}
                note="We build these layers in order — a dashboard on top of broken tracking only makes the wrong numbers look authoritative."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Five analytics services, built in order"
          copy="The sequence matters: definitions before events, events before dashboards, verification before decisions."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Capabilities"
          title="The instruments we work with"
          copy="Standard Google-stack tooling plus the platforms that consume its data — all configured inside accounts your business owns."
          tone="dark"
          groups={[
            {
              label: "Analytics",
              items: [
                "GA4 properties and event schemas",
                "Enhanced measurement and key events",
                "Explorations and audience segments",
                "Cross-domain and app+web tracking",
              ],
            },
            {
              label: "Tag management",
              items: [
                "Google Tag Manager container design",
                "Consent-aware firing rules",
                "Pixel and Conversions API wiring",
                "Change governance and documentation",
              ],
            },
            {
              label: "Attribution",
              items: [
                "Conversion definitions and deduplication",
                "Cross-platform reconciliation",
                "Model comparison with caveats",
                "Source-to-sale journey reporting",
              ],
            },
            {
              label: "Reporting",
              items: [
                "Decision-scoped dashboards",
                "Metric definitions and baselines",
                "Alerting for anomalies and breakage",
                "Maintenance as the business changes",
              ],
            },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="From audit to numbers you can defend"
          copy="Every stage produces a reviewable artefact — the next stage does not start until the previous one is verified."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Businesses we build measurement for"
          copy="Wherever marketing spend or product decisions depend on knowing what actually happened."
          cases={useCases}
          variant="rows"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we treat data"
          copy="Measurement sits underneath every other decision a business makes. These principles keep that foundation honest."
          principles={principles}
          note="No model sees the whole picture, and no dashboard is permanent. We build measurement to be questioned — with definitions written down so anyone on your team can audit what the numbers mean."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions about measurement"
          copy="On GA4, GTM, attribution limits and implementation."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={<>Trust the numbers before you spend against them.</>}
          copy="Send us your site, your ad accounts and the reports you currently rely on. We will come back with what is firing, what is broken, and what we would rebuild first."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default DataAnalyticsPage;
