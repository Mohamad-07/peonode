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
  title: "Conversion Rate Optimization Services — CRO, Funnels & A/B Testing",
  description:
    "Conversion rate optimization services: landing page optimization, sales funnel optimization, A/B testing and lead generation optimization that turn more visitors into customers.",
  path: "/services/revenue-optimization",
  keywords: [
    "conversion rate optimization services",
    "CRO agency",
    "conversion optimization agency",
    "landing page optimization",
    "sales funnel optimization",
    "A/B testing services",
    "lead generation optimization",
    "website conversion optimization",
    "CRO agency Pakistan",
    "conversion optimization services USA",
  ],
});

const path = "/services/revenue-optimization";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Revenue Optimization" },
];

const problems = [
  {
    title: "Traffic that never converts",
    body: "Visitors arrive, read a little, and leave without a trace — and the response is usually to buy more traffic instead of fixing the page.",
  },
  {
    title: "Forms that ask too much",
    body: "Long forms, unclear value, and required fields that trigger drop-off at the exact moment someone was ready to act.",
  },
  {
    title: "Guesswork instead of evidence",
    body: "Redesigns ship on opinion, nobody can say which change moved what, and the same debates reopen every quarter.",
  },
  {
    title: "Leads that sales never works",
    body: "Forms fill up, but half are unqualified or unreachable — volume looks healthy while revenue stays flat.",
  },
];

const comparisonRows = [
  [
    "Landing page optimization",
    "A single page built for one audience and one action",
    "Paid traffic and campaign clicks",
    "Message match with the ad or search query",
  ],
  [
    "Sales funnel optimization",
    "The full journey — visit, lead, nurture, close",
    "Multi-step purchases and longer sales cycles",
    "Each step's drop-off must be measured first",
  ],
  [
    "A/B testing",
    "Controlled comparison of two variants",
    "Enough traffic to reach a meaningful result",
    "Low-traffic sites need qualitative methods instead",
  ],
  [
    "Lead quality optimization",
    "Qualification built into the form and follow-up",
    "Teams drowning in unworkable leads",
    "Sales must agree on what 'qualified' means",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Landing Page Optimization",
    tagline: "Pages built for the click that sent someone there.",
    what: "A landing page exists to continue the conversation the ad, email or search result started. When the headline promises one thing and the page leads with another, the visitor leaves before reading — and no amount of design polish recovers that mismatch.",
    work: "We rebuild landing pages around message match: the same language the visitor arrived with, one clear action, proof placed where doubts arise, and forms sized to the commitment being asked. Every element earns its place against a specific objection or question.",
    deliverables: [
      "Message-match analysis from ad or query to page",
      "Page structure, copy and form design",
      "Mobile-first build with fast load behaviour",
      "Measurement plan for every key action",
    ],
    fit: "Businesses sending paid or campaign traffic to generic pages — anyone whose ads work harder than the page they land on.",
  },
  {
    index: "02",
    title: "Sales Funnel Optimization",
    tagline: "Fixing the step that leaks, not the steps that work.",
    what: "A funnel is the sequence from first visit to closed customer. Conversion problems are usually concentrated in one or two steps — a confusing pricing page, a nurture sequence that stalls, a handoff where leads go cold — and optimizing the healthy steps wastes effort.",
    work: "We map the funnel as it actually behaves, measure drop-off at each stage, identify where people stall or leave, and prioritize the fixes with the largest effect on what reaches the end. Nurture sequences, follow-up timing and sales handoffs are part of the funnel, not afterthoughts.",
    deliverables: [
      "Funnel map with drop-off measured per stage",
      "Prioritized fix list ranked by impact",
      "Page, form and follow-up improvements",
      "Re-measurement after each change ships",
    ],
    fit: "Companies with steady traffic and steady lead volume where conversion to customers has quietly flattened.",
  },
  {
    index: "03",
    title: "A/B Testing Services",
    tagline: "Decisions made by evidence instead of opinion.",
    what: "A/B testing compares two variants against a real audience to see which performs better on the metric that matters. It settles design arguments permanently — but only when the test is set up correctly, run long enough, and judged against the right number.",
    work: "We form hypotheses from observed behaviour, prioritize tests by expected impact, design the variants, implement them with correct tracking, and read results with statistical care — including when a test is inconclusive and should not be declared a winner.",
    deliverables: [
      "Test backlog prioritized by evidence and impact",
      "Hypothesis, variants and success metrics per test",
      "Correct implementation and tracking",
      "Results read with significance, not vibes",
    ],
    fit: "Sites with enough traffic to test meaningfully, and teams tired of relaunching pages on the strength of the loudest opinion.",
  },
  {
    index: "04",
    title: "Lead Generation Optimization",
    tagline: "More of the leads your sales team can actually close.",
    what: "Lead volume is easy to inflate and easy to regret. The useful optimization is qualification: collecting the signals that predict a good fit — budget, timeline, use case — while asking as little as possible of the person filling the form.",
    work: "We redesign forms and surrounding copy around progressive qualification, add routing so high-intent leads reach a person fast, connect submissions to your CRM with source and campaign intact, and review lead quality with sales so the definition of 'qualified' stays honest.",
    deliverables: [
      "Form and qualification flow redesign",
      "CRM integration with source and campaign data",
      "Routing rules for fast follow-up on hot leads",
      "Lead quality review loop with your sales team",
    ],
    fit: "Service businesses and B2B teams where sales capacity is limited and every unworkable lead costs a real conversation.",
  },
  {
    index: "05",
    title: "Conversion Tracking & Measurement",
    tagline: "Knowing which changes actually moved the number.",
    what: "Optimization without measurement is redecorating. Before testing anything, the conversions themselves must fire correctly — form submissions, calls, purchases — and attribute back to the source that produced them.",
    work: "We verify every conversion event end to end, confirm attribution from source to sale, build the reports that show conversion rate by page and campaign, and keep the baseline stable so tests are read against reality rather than a moving target.",
    deliverables: [
      "Verified conversion event setup",
      "Attribution from source through to sale",
      "Conversion reporting by page and campaign",
      "Stable baseline for ongoing testing",
    ],
    fit: "Any CRO programme — and any business that has ever argued about whether a number in a report was real.",
  },
];

const processSteps = [
  {
    title: "Diagnose",
    body: "Analytics, session behaviour and the funnel itself — find where people stall, leave or never arrive.",
  },
  {
    title: "Prioritize",
    body: "Rank opportunities by evidence, impact and effort, then agree the first fix everyone can defend.",
  },
  {
    title: "Build",
    body: "Ship page, form and flow changes with tracking intact — small enough to measure, complete enough to judge.",
  },
  {
    title: "Test",
    body: "Run controlled comparisons where traffic allows, and read results with statistical honesty.",
  },
  {
    title: "Learn",
    body: "Every result — win, loss or inconclusive — feeds the next hypothesis instead of a victory lap.",
  },
];

const useCases = [
  {
    title: "Lead generation sites",
    body: "Forms, follow-up and routing rebuilt so more of the right enquiries reach sales while they are still warm.",
  },
  {
    title: "E-commerce",
    body: "Product, cart and checkout steps measured individually — fixing the one that loses the most people, first.",
  },
  {
    title: "SaaS",
    body: "Trial signup flows, onboarding steps and pricing pages tuned against activation and conversion data.",
  },
  {
    title: "Professional services",
    body: "Trust-building pages and consultation booking flows for buyers who research carefully before enquiring.",
  },
  {
    title: "Local businesses",
    body: "Call, booking and direction actions made obvious on mobile — where most local decisions now happen.",
  },
  {
    title: "Campaign destinations",
    body: "Dedicated landing pages with message match for businesses whose ads outperform the pages they send traffic to.",
  },
];

const principles = [
  {
    title: "Evidence before opinion",
    body: "Observation and data decide what gets changed. If we cannot measure it, we say so and choose a method that can.",
  },
  {
    title: "Fix the biggest leak first",
    body: "Resources go to the step costing the most conversions — not the one that is easiest or most fun to redesign.",
  },
  {
    title: "Small, complete, reversible",
    body: "Changes ship in measurable units with tracking intact, so a bad idea is caught early instead of locked into a redesign.",
  },
  {
    title: "No guaranteed lifts",
    body: "We do not promise percentage improvements — anyone doing so is guessing. We commit to disciplined testing and reporting you can verify against your own data.",
  },
];

const faqs = [
  {
    q: "How do you find conversion blockers?",
    a: "Three lenses together: analytics to see where people drop off, session behaviour to see how they move, and the page itself reviewed against what a first-time visitor needs to decide. The combination usually surfaces issues no single source reveals on its own.",
  },
  {
    q: "What should we optimize first?",
    a: "The step losing the most people relative to its importance — often the page receiving paid traffic, or the form at the bottom of the funnel. We prioritize by expected impact against effort so the first change has the best chance of being visible in the data.",
  },
  {
    q: "How long before we see results?",
    a: "Depends on traffic volume and the size of the change. Structural fixes to a broken funnel can show effects within weeks; A/B tests need enough visitors to reach a meaningful result, which can take longer on low-traffic sites. We set expectations with the plan, not after it.",
  },
  {
    q: "Do you guarantee conversion lifts?",
    a: "No. Guaranteed percentages are marketing, not method. What we commit to is correct measurement, prioritized changes, honest reading of results — including tests that fail — and reporting you can reconcile against your own numbers.",
  },
  {
    q: "Do we need high traffic for A/B testing?",
    a: "For reliable tests, yes — tests need enough conversions to distinguish a real effect from noise. On lower-traffic sites we use qualitative research, analytics and expert review instead, and say clearly which method applies before any test is proposed.",
  },
  {
    q: "Will you redesign our website?",
    a: "Only where evidence shows a redesign is the right answer. Most conversion problems are fixed at the page or step level — cheaper, faster and far less risky than replacing everything at once.",
  },
  {
    q: "Do you work with businesses in Pakistan and internationally?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Projects run remotely in English with written documentation throughout.",
  },
];

const relatedLinks = [
  {
    href: "/blogs/website-speed-seo-rankings-guide",
    label: "Page speed and its business effects",
    note: "Slow pages lose visitors before they see your offer — the Core Web Vitals guide.",
  },
  {
    href: "/blogs/quick-image-optimization-speed-guide",
    label: "The 15-minute image fix",
    note: "The fastest performance win, which often shows up in mobile conversion rates.",
  },
  {
    href: "/portfolio",
    label: "Sites we have built",
    note: "Landing pages and stores designed to convert — see the work.",
  },
];

const RevenueOptimizationPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="Revenue & Conversion Optimization Services"
        description="Conversion rate optimization services covering landing page optimization, sales funnel optimization, A/B testing, lead generation optimization and conversion tracking for businesses in Pakistan and international markets."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="Revenue Optimization"
          title={
            <>
              Turn More Website Visitors Into{" "}
              <span className="text-brand-red">Qualified Leads and Customers</span>
            </>
          }
          description="Conversion rate optimization for businesses that already have traffic — landing pages, funnels, A/B testing and lead systems that remove the friction between a visit and a sale."
          breadcrumbs={breadcrumbs}
          topics={[
            "Landing Page Optimization",
            "Sales Funnel Optimization",
            "A/B Testing Services",
            "Lead Generation Optimization",
            "Conversion Tracking",
          ]}
          primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="journey"
        />

        <ProblemSection
          eyebrow="The problem"
          title="Where revenue quietly leaks"
          copy="If traffic is steady but enquiries are not, the problem is rarely awareness. It is friction — small decisions the page makes badly, repeated by every visitor."
          problems={problems}
          opportunity={{
            title: "You usually do not need more traffic first.",
            body: "Improving conversion multiplies the value of every visit you already pay for or earn. Fixing the step that leaks often produces more revenue than buying additional clicks into the same broken journey.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">Choosing the lever</span>
              <h2 className="section-title mt-4">
                Four interventions, four different problems
              </h2>
              <p className="section-copy mt-4">
                Conversion work is not one discipline. The right intervention
                depends on where in the journey people are lost.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="Which approach fits"
                columns={[
                  "Approach",
                  "What it addresses",
                  "Best suited to",
                  "Key dependency",
                ]}
                rows={comparisonRows}
                note="We diagnose before prescribing — the loudest complaint is not always the biggest leak."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Five ways we improve conversion"
          copy="Each service targets a different stage of the journey. Most engagements start with diagnosis, then combine two or three of them."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Capabilities"
          title="The methods behind the numbers"
          copy="Qualitative and quantitative evidence together — because analytics shows what happened, and research explains why."
          tone="dark"
          groups={[
            {
              label: "Research",
              items: [
                "Funnel and drop-off analysis",
                "Session behaviour review",
                "Form and checkout friction audits",
                "Voice-of-customer and objection mapping",
              ],
            },
            {
              label: "Experimentation",
              items: [
                "Hypothesis-driven A/B testing",
                "Statistical significance and sample checks",
                "Test backlogs prioritized by impact",
                "Inconclusive results reported honestly",
              ],
            },
            {
              label: "Build",
              items: [
                "Landing page copy and design",
                "Form and flow redesign",
                "Mobile-first implementation",
                "CRM and conversion event wiring",
              ],
            },
            {
              label: "Measurement",
              items: [
                "Verified conversion tracking",
                "Conversion reporting by source and page",
                "Stable baselines for testing",
                "Attribution through to sales",
              ],
            },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="A loop, not a redesign"
          copy="Diagnosis, change, measurement — repeated. Each cycle leaves the site better instrumented than it found it."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Who benefits most from CRO"
          copy="Conversion work pays off wherever a measurable journey exists between a visit and a result."
          cases={useCases}
          variant="rows"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we make optimization decisions"
          copy="Conversion work is where opinions run strongest. These principles keep the process evidence-led."
          principles={principles}
          note="Every change is traceable to an observation and measured after it ships — so you can always say what changed, why, and what happened next."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions before optimizing"
          copy="On diagnosis, testing, timelines and what can honestly be promised."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={
            <>
              Find the step that is costing you customers.
            </>
          }
          copy="Share your site, your traffic sources and what happens today between a visit and a sale. We will come back with where the journey leaks and what we would fix first."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default RevenueOptimizationPage;
