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
  title: "AI SEO Services — Technical, GEO & Answer Engine Optimization",
  description:
    "AI SEO services: technical SEO, generative engine optimization, answer engine optimization, programmatic and content SEO for visibility in search results and AI answers.",
  path: "/services/ai-seo",
  keywords: [
    "AI SEO services",
    "SEO services",
    "SEO agency",
    "technical SEO services",
    "technical SEO agency",
    "generative engine optimization",
    "GEO services",
    "answer engine optimization",
    "programmatic SEO services",
    "content SEO services",
    "SEO agency Pakistan",
    "technical SEO agency USA",
  ],
});

const path = "/services/ai-seo";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "AI SEO & Search Visibility" },
];

const problems = [
  {
    title: "Technical debt nobody owns",
    body: "Redirect chains, blocked resources, duplicated pages and template errors quietly keep pages out of the index while the team keeps publishing.",
  },
  {
    title: "Content without architecture",
    body: "Articles get written one at a time with no topical map, so nothing connects, nothing compounds, and commercial pages sit five clicks from the homepage.",
  },
  {
    title: "Invisible in AI answers",
    body: "When buyers ask an assistant instead of scrolling results, pages with no citable facts, unclear entities and no third-party presence simply do not get mentioned.",
  },
  {
    title: "Measurement that says nothing",
    body: "Rankings tracked for vanity terms, no Search Console baseline, and no idea which queries actually lead to enquiries or revenue.",
  },
];

const comparisonRows = [
  [
    "Goal",
    "Rank a page and earn the click",
    "Be cited inside AI-written answers",
    "Be the direct answer to one question",
  ],
  [
    "Where it shows up",
    "Ranked results in Google and Bing",
    "ChatGPT, Perplexity, Gemini, AI Overviews",
    "Snippets, People Also Ask, voice replies",
  ],
  [
    "What gets optimised",
    "The page: relevance, structure, links",
    "The brand across sources: facts, entities, mentions",
    "The passage: one clear, extractable answer",
  ],
  [
    "How progress is measured",
    "Rankings, impressions, clicks",
    "Mentions and citations tracked over time",
    "Answer and snippet ownership",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Technical SEO",
    tagline: "Crawlability, indexability and speed — the part that decides whether anything else matters.",
    what: "Technical SEO is how search systems fetch, render and index your site. When it is broken — blocked resources, redirect chains, orphaned pages, template errors — no amount of content compensates, and the AI crawlers miss the same pages.",
    work: "We audit crawl and index coverage, architecture and internal linking, structured data, Core Web Vitals and render behaviour; rank issues by impact; then work with your developers or implement directly, verifying each change in Search Console after release.",
    deliverables: [
      "Crawl, index and render audit with prioritised fixes",
      "Site architecture and internal linking plan",
      "Structured data implementation and validation",
      "Core Web Vitals and performance remediation",
    ],
    fit: "Any site that has changed platforms, grown past a few hundred pages, or publishes steadily while search visibility stays flat.",
  },
  {
    index: "02",
    title: "Generative Engine Optimization (GEO)",
    tagline: "Being one of the sources that AI answers cite.",
    what: "Generative engines compose answers from many sources instead of returning a list of links. GEO is the work of being among them: specific facts that can be quoted, an identifiable entity, and presence on the third-party surfaces those systems already draw from. The term comes from a 2024 research paper (KDD), and evidence on what moves citations is still evolving — so we measure rather than assume.",
    work: "We make your pages quotable — defined entities, clear authorship, specific claims with sources and consistent facts across the site — identify the directories, references and review surfaces these engines rely on, and track mentions and citations across the major AI surfaces over time.",
    deliverables: [
      "Quotable, evidence-backed content structure",
      "Entity and fact-consistency cleanup across the site",
      "Visibility baseline across major AI surfaces",
      "Ongoing mention and citation tracking",
    ],
    fit: "Brands whose buyers now ask assistants before they search — especially considered purchases such as software, professional services and high-consideration retail.",
  },
  {
    index: "03",
    title: "Answer Engine Optimization (AEO)",
    tagline: "Content shaped so an engine can lift the answer.",
    what: "AEO structures pages so an engine can extract one clear answer: a direct response under the question, lists and tables where they help, and heading structure that matches how people actually ask. It applies to featured snippets, People Also Ask, voice replies and the passages cited inside AI summaries.",
    work: "We map the questions your buyers genuinely ask, restructure key pages to answer them first without padding, add appropriate structured data, and make definitions, comparisons and steps easy to extract — then track which questions your pages now answer.",
    deliverables: [
      "Question and intent map for each priority page",
      "Answer-first restructuring of existing content",
      "Structured data for questions, steps and entities",
      "Tracking of answer and snippet ownership",
    ],
    fit: "Pages already ranking near the top for question-shaped queries, and any business whose buyers research in depth before contacting sales.",
  },
  {
    index: "04",
    title: "Programmatic SEO",
    tagline: "Repeatable page templates that scale without thin content.",
    what: "Programmatic SEO builds pages from a template plus a dataset — location, category, integration, use case. Done badly it produces thousands of near-duplicate pages and an index bloat problem. Done properly it matches genuine, specific demand at scale.",
    work: "We validate demand and the uniqueness of each combination first, design the template and data model, build quality controls (unique content, real value per page, internal linking rules), and set indexation rules so only pages that deserve to be found are indexed.",
    deliverables: [
      "Demand and query validation per page class",
      "Template, data model and content specifications",
      "Quality gates and internal linking rules",
      "Indexation rules and monitoring plan",
    ],
    fit: "Businesses with real inventory, coverage or combinations — marketplaces, directories, multi-location services and SaaS integrations — where each variant represents a genuine query.",
  },
  {
    index: "05",
    title: "Content & Semantic SEO",
    tagline: "Architecture and language that match how topics are understood.",
    what: "Semantic SEO connects pages into topics: the intent behind queries, the entities and subtopics a subject requires, and how pages link so authority flows to what matters. It is what makes a site read as an authority on a subject instead of a pile of articles.",
    work: "We research intent and topical coverage, plan architecture around real buyer questions, restructure existing pages that compete with each other or underperform, and define internal linking rules your team can follow as you publish.",
    deliverables: [
      "Search intent and topical research",
      "Content architecture and page-level briefs",
      "Restructuring of pages that underperform or overlap",
      "Internal linking and editorial rules",
    ],
    fit: "Sites publishing steadily without compounding visibility, and teams about to scale content who need the architecture first.",
  },
];

const processSteps = [
  {
    title: "Audit",
    body: "Crawl the site and review index coverage, structured data, speed and content structure against how search systems behave.",
  },
  {
    title: "Prioritise",
    body: "Rank findings by impact and effort, then agree what gets fixed first — nothing lands on a wish list.",
  },
  {
    title: "Fix",
    body: "Implement technical changes with your developers or directly, verifying each one in Search Console after release.",
  },
  {
    title: "Architect",
    body: "Plan topics, internal links and content so key pages are reachable and each new page strengthens the ones around it.",
  },
  {
    title: "Measure",
    body: "Track rankings, impressions and citations across search and AI surfaces — and explain what moved and why.",
  },
];

const useCases = [
  {
    title: "SaaS companies",
    body: "Comparison and use-case pages that capture demand at every stage, on a technical base that renders properly for crawlers and assistants alike.",
  },
  {
    title: "E-commerce",
    body: "Category and product architecture, structured data for listings, and indexation rules that keep thousands of variants healthy.",
  },
  {
    title: "Publishers & content sites",
    body: "Topical architecture and internal linking so new articles strengthen the library instead of competing with it.",
  },
  {
    title: "Professional services",
    body: "Service pages built around how clients actually describe the problem — answer-first, specific, and citable.",
  },
  {
    title: "Multi-location businesses",
    body: "Location coverage that earns its index entries with genuinely distinct content, not duplicated templates.",
  },
  {
    title: "Startups",
    body: "A search foundation built once, correctly — so early content compounds instead of being reworked a year later.",
  },
];

const principles = [
  {
    title: "Foundation before features",
    body: "Structured data and clever content cannot rescue a site that cannot be crawled. The order of work matters, and we follow it.",
  },
  {
    title: "No guaranteed rankings or citations",
    body: "Nobody controls the index or an assistant's source selection. We commit to sound method, transparent reporting and verifiable work.",
  },
  {
    title: "Evidence over folklore",
    body: "Claims about search behaviour are tested against your own data rather than repeated because they are trending this quarter.",
  },
  {
    title: "One strategy, three surfaces",
    body: "Ranked results, snippets and AI answers draw on the same material. We optimise once, then measure each surface separately.",
  },
];

const faqs = [
  {
    q: "What is the difference between SEO, GEO and AEO?",
    a: "SEO ranks pages and earns clicks in search results. GEO (generative engine optimization) aims to be cited inside AI-written answers from engines such as ChatGPT, Perplexity and Gemini. AEO (answer engine optimization) shapes content so an engine can lift one clear answer — a snippet, a People Also Ask entry or a voice reply. They share one foundation and differ in the surface they target.",
  },
  {
    q: "Does generative engine optimization replace SEO?",
    a: "No. AI answers are composed from crawlable, well-structured, well-evidenced pages — Google states that optimising for its AI features is still SEO, and independent research reaches the same conclusion. GEO adds work on top of the foundation; it does not remove it.",
  },
  {
    q: "Can you guarantee we will be cited in ChatGPT or AI Overviews?",
    a: "No. Nobody can guarantee inclusion or citation in an AI system, because the sources are chosen by systems we do not control. What we can do is make your pages quotable, consistent and well-connected, then measure whether mentions appear and grow over time.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "It depends on the site's condition, the competition and the publishing pace. Technical fixes can change indexation within weeks; competitive commercial terms take longer. We agree what to measure at the start so progress is visible before rankings move.",
  },
  {
    q: "Do you build backlinks?",
    a: "Relevance, structure and technical health come first — they determine whether links can help at all. Beyond that we advise on earning mentions from sources search systems and AI engines already trust, and we do not buy links or participate in link schemes.",
  },
  {
    q: "Can you work alongside our developers?",
    a: "Yes. Most technical work is delivered as specifications and reviewable changes your team ships, or implemented directly where we have access. Verification after each release is part of the scope, not an afterthought.",
  },
  {
    q: "Do you provide SEO services for businesses in Pakistan?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States and United Kingdom. English-language sites targeting local, national and international audiences are all in scope.",
  },
];

const relatedLinks = [
  {
    href: "/services/community-reddit-growth",
    label: "Community and Reddit growth",
    note: "Support broader search visibility with authentic third-party participation and credible brand mentions.",
  },
  {
    href: "/blogs/website-speed-seo-rankings-guide",
    label: "How page speed affects rankings",
    note: "Core Web Vitals explained, and why performance remains a ranking input.",
  },
  {
    href: "/blogs/quick-image-optimization-speed-guide",
    label: "The 15-minute image fix",
    note: "The fastest way to cut page weight before touching anything else.",
  },
  {
    href: "/free-tools/dns-propagation",
    label: "DNS Propagation Checker",
    note: "Verify DNS changes across global resolvers in seconds — a common migration blocker.",
  },
  {
    href: "/free-tools/image-compressor",
    label: "Image Compressor",
    note: "Compress images without visible quality loss to protect page speed.",
  },
  {
    href: "/courses",
    label: "Technical SEO courses",
    note: "Learn the audit process yourself — courses on technical SEO, hosting and DNS.",
  },
];

const AiSeoPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="AI SEO & Search Visibility Services"
        description="Technical SEO, generative engine optimization, answer engine optimization, programmatic SEO and content architecture for visibility in search results and AI-generated answers."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="AI SEO & Search Visibility"
          title={
            <>
              Modern SEO and Search Visibility for an{" "}
              <span className="text-brand-red">AI-Driven Search Landscape</span>
            </>
          }
          description="Search now happens across ranked results, AI summaries and assistants that cite their sources. We build the technical foundation and content architecture that serves all of them — from crawl health to citable content."
          breadcrumbs={breadcrumbs}
          topics={[
            "Technical SEO",
            "Generative Engine Optimization",
            "Answer Engine Optimization",
            "Programmatic SEO",
            "Content & Semantic SEO",
          ]}
          primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="search"
        />

        <ProblemSection
          eyebrow="The problem"
          title="Why good sites stay invisible"
          copy="Visibility problems rarely come from one dramatic mistake. They come from accumulated technical debt, unstructured content, and pages that were never shaped to be found — by search engines or by assistants."
          problems={problems}
          opportunity={{
            title: "AI answers did not replace the foundation.",
            body: "Generative results are assembled from crawlable, well-structured, well-evidenced pages. Getting the foundation right serves classic rankings and AI citations at the same time — which is why we do not sell them as separate products.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">SEO vs GEO vs AEO</span>
              <h2 className="section-title mt-4">
                Three jobs on the same foundation
              </h2>
              <p className="section-copy mt-4">
                The acronyms describe different surfaces and different units of
                success. The underlying work — indexable, accurate, clearly
                structured pages — is shared by all three.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="How the disciplines differ"
                columns={[
                  "Dimension",
                  "Traditional SEO",
                  "GEO (generative engines)",
                  "AEO (answer engines)",
                ]}
                rows={comparisonRows}
                note="Google itself treats work for its AI features as SEO — these are layers on one discipline, not three separate strategies."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Five services across the search landscape"
          copy="Each service targets a different layer of visibility. Most engagements start with the technical audit, because everything else depends on it."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Capabilities"
          title="The disciplines behind the work"
          copy="Tools follow the audit — Google Search Console, page-speed measurement and structured data validation are the standing instruments. The specifics are agreed once we see the site."
          tone="off"
          groups={[
            {
              label: "Technical foundation",
              items: [
                "Crawlability and indexability",
                "Site architecture and internal linking",
                "Structured data implementation",
                "Core Web Vitals and render behaviour",
              ],
            },
            {
              label: "AI search surfaces",
              items: [
                "Answer-first content formatting",
                "Citable facts, sources and authorship",
                "Entity and consistency signals",
                "Third-party presence where engines look",
              ],
            },
            {
              label: "Content systems",
              items: [
                "Search intent and question mapping",
                "Topical architecture and coverage",
                "Semantic and entity-led optimisation",
                "Editorial briefs and internal linking rules",
              ],
            },
            {
              label: "Programmatic",
              items: [
                "Template and data model design",
                "Quality gates per generated page",
                "Indexation rules and crawl budget control",
                "Monitoring for thin or duplicate output",
              ],
            },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="From audit to measurable visibility"
          copy="Every stage produces an artefact you can review — findings, priorities, fixes and measurements."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Businesses we build search visibility for"
          copy="The approach adapts to how your buyers search — and how much surface area your site has."
          cases={useCases}
          variant="grid"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we approach search"
          copy="Search work is long-term and partly outside anyone's control. These principles keep the work honest anyway."
          principles={principles}
          note="GEO and AEO are not replacements for foundational SEO — they are layers on top of it. Google states that optimising for its AI features is still SEO, and independent benchmarks reach the same conclusion."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions about modern search visibility"
          copy="On GEO, AEO, timelines and what can honestly be promised."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={<>Start with the audit, not the guesswork.</>}
          copy="Tell us the site, the market and what you are trying to be found for. We will come back with what is blocking visibility — in search results and AI answers alike."
          primary={{ href: "/contact", label: "Request a Consultation" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default AiSeoPage;
