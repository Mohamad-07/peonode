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
  title: "Brand Identity Design & Creative Services — Branding Agency",
  description:
    "Branding and creative services: brand strategy, identity design, graphic design, social media creatives, short-form video and UI/UX design for distinctive brands.",
  path: "/services/branding-creative",
  keywords: [
    "brand identity design",
    "branding agency",
    "brand strategy services",
    "graphic design services",
    "social media design services",
    "short-form video production",
    "UI UX design agency",
    "website UI UX design",
    "branding agency Pakistan",
    "graphic design agency USA",
  ],
});

const path = "/services/branding-creative";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Branding & Creative" },
];

const problems = [
  {
    title: "Every asset looks different",
    body: "Posts, ads and pages each use different colours, type and tone — so nothing accumulates into recognition.",
  },
  {
    title: "Looks like everyone else",
    body: "The brand follows whichever template is trending, which means it disappears the moment a competitor opens the same one.",
  },
  {
    title: "Design decided by taste alone",
    body: "Redesigns happen because someone is tired of the current look, with no shared criteria for what better would mean.",
  },
  {
    title: "Creative that stops at launch",
    body: "A one-off identity package sits unused because nobody defined how it applies to next month's social posts or landing pages.",
  },
];

const comparisonRows = [
  [
    "Brand strategy",
    "Positioning, audience, voice and the decisions underneath",
    "Before any visual work",
    "The brief everything else executes against",
  ],
  [
    "Visual identity",
    "Logo, type, colour and layout rules",
    "When recognition matters more than decoration",
    "Needs guidelines to survive contact with real use",
  ],
  [
    "Graphic design",
    "Campaign assets, collateral, social and ad creative",
    "Ongoing output against a defined system",
    "Without a system, each asset restarts from zero",
  ],
  [
    "UI/UX design",
    "Structure and flow of digital products and sites",
    "When the experience is the product",
    "Must serve real tasks, not just look considered",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Brand Strategy",
    tagline: "The decisions before the design.",
    what: "Brand strategy defines who you are for, what you stand for and how you sound — the criteria that make design choices answerable instead of arbitrary. Without it, every review becomes a taste argument nobody can settle.",
    work: "We work through your audience, competitive context, positioning and voice with your team, distil it into a brief with clear do's and don'ts, and use that brief to judge every design decision that follows — including ours.",
    deliverables: [
      "Positioning and audience definition",
      "Brand voice and messaging principles",
      "Visual direction grounded in the strategy",
      "A brief your team can reuse for future work",
    ],
    fit: "New companies defining themselves for the first time, and established ones whose brand no longer matches how the business has grown.",
  },
  {
    index: "02",
    title: "Brand Identity Design",
    tagline: "A system, not a logo.",
    what: "Identity is the coherent set of visual rules — logo, typography, colour, layout, imagery — that makes everything you publish recognisably yours. The logo is one element; the system is what makes it work across a hundred different surfaces.",
    work: "We design the core marks and the system around them: type scales, colour roles, spacing and composition rules, with real applications mocked up so you see the identity working before it is handed over. Guidelines document how to use it — and how not to.",
    deliverables: [
      "Primary and secondary logo variations",
      "Typography, colour and layout system",
      "Applications: social, web, documents, signage",
      "Usage guidelines with do's and don'ts",
    ],
    fit: "Businesses that need recognition to compound — anyone publishing regularly across channels who is currently redesigning from scratch each time.",
  },
  {
    index: "03",
    title: "Graphic & Social Media Design",
    tagline: "Consistent output at publishing speed.",
    what: "The gap between having an identity and using it is production capacity. Social design is where brands usually break: templates that do not exist, formats that change weekly, and a different person improvising every post.",
    work: "We build a creative system — templates, grids, type and colour rules, motion treatments — and produce the ongoing assets against it: social posts, campaign graphics, presentations and digital collateral that all read as one brand.",
    deliverables: [
      "Template systems for social and campaign formats",
      "Ongoing asset production against the system",
      "Campaign and launch creative",
      "Asset library organised for your team",
    ],
    fit: "Teams publishing weekly or daily who want consistency without hiring a full in-house design function.",
  },
  {
    index: "04",
    title: "Short-Form Video",
    tagline: "Video built for how people actually watch.",
    what: "Short-form is its own craft: hooks in the first seconds, captions for sound-off viewing, pacing that matches the feed. Branded video conventions work against it — polished openers lose to content that feels native.",
    work: "We develop concepts and scripts around your message, produce and edit for vertical formats with captions and platform-native pacing, and build series formats so output stays consistent instead of restarting for every shoot.",
    deliverables: [
      "Concepts and scripts tied to a clear message",
      "Production and editing for vertical formats",
      "Captions, hooks and platform-native pacing",
      "Series formats for consistent ongoing output",
    ],
    fit: "Product launches, service explainers and brands building a publishing rhythm on Reels, TikTok and Shorts. (We do not offer studio-scale animation or broadcast production.)",
  },
  {
    index: "05",
    title: "UI/UX Design",
    tagline: "Interfaces that make the next step obvious.",
    what: "UI/UX applies the brand to the places people actually decide — the website, the app, the checkout. Good interface design makes tasks feel obvious; bad design makes a beautiful brand expensive to interact with.",
    work: "We map the flows that matter, design wireframes and prototypes around real user goals, apply your identity as a working design system with components and states, and hand developers documented specs instead of screenshots.",
    deliverables: [
      "User flows and wireframes for priority journeys",
      "High-fidelity UI with your brand applied",
      "Reusable component library and design system",
      "Developer-ready specs and prototypes",
    ],
    fit: "Companies shipping a website, product or redesign where the interface has to carry both the brand and the task.",
  },
];

const processSteps = [
  {
    title: "Discover",
    body: "Understand the business, audience and competitive context — and what has already been tried.",
  },
  {
    title: "Define",
    body: "Positioning, voice and visual direction agreed as a brief, so design decisions have criteria.",
  },
  {
    title: "Design",
    body: "Identity and applications developed together, reviewed against the brief rather than taste.",
  },
  {
    title: "Deliver",
    body: "Files, templates and guidelines handed over so your team can produce without us.",
  },
  {
    title: "Deploy",
    body: "Applied across web, social and campaigns — because an identity only works where it is used.",
  },
];

const useCases = [
  {
    title: "Startups",
    body: "Strategy and identity built once, correctly — so early brand decisions do not need expensive rework a year later.",
  },
  {
    title: "E-commerce",
    body: "Product, campaign and social creative on one system, ready for the publishing volume stores actually need.",
  },
  {
    title: "Professional services",
    body: "Trust signals and a composed visual voice for firms where reputation is the product.",
  },
  {
    title: "Rebrands",
    body: "Modernising an identity that no longer fits — with guidelines that keep the new system from drifting back.",
  },
  {
    title: "SaaS & products",
    body: "Design systems and UI work that scale across screens, states and teams without losing consistency.",
  },
  {
    title: "Campaigns",
    body: "Launch creative across social, ads and landing pages — one message, one look, every surface.",
  },
];

const principles = [
  {
    title: "Strategy before styling",
    body: "We will not pick colours until we can say who the brand is for and what it must communicate. Design follows the brief.",
  },
  {
    title: "Systems over one-offs",
    body: "Every deliverable is built to be reused by your team — templates, rules and guidelines, not a folder of files only we understand.",
  },
  {
    title: "Distinct beats decorated",
    body: "The goal is recognition, not ornament. If the work could belong to any competitor with a logo swap, it is not finished.",
  },
  {
    title: "Applied, not archived",
    body: "An identity earns its value in use. We deploy across the surfaces that matter and hand over what your team needs to keep going.",
  },
];

const faqs = [
  {
    q: "What is the difference between branding and graphic design?",
    a: "Branding covers the strategy — positioning, audience, voice — and the identity system that expresses it. Graphic design is the production of specific assets within that system. Design without strategy is decoration; strategy without design stays abstract.",
  },
  {
    q: "What is delivered in an identity project?",
    a: "Typically: logo variations, typography and colour systems, layout and imagery rules, applications across your main surfaces, and usage guidelines. The exact scope follows the brief — a company that publishes daily needs template systems too, and that shapes what gets built.",
  },
  {
    q: "How long does identity work take?",
    a: "Depends on scope — a focused identity refresh moves faster than a full strategy plus identity programme, and review cycles with your team affect the calendar. We give you a timeline with the proposal once the scope is agreed, not a generic figure.",
  },
  {
    q: "Do you produce short-form video?",
    a: "Yes — concepts, scripts, production and editing for vertical short-form (Reels, TikTok, Shorts), including captions and series formats. We do not offer studio-scale animation, broadcast commercials or long-form production, and we will say so if that is what you need.",
  },
  {
    q: "Can you work with our existing brand?",
    a: "Yes. Many engagements extend a system that already exists — adding templates, applications or digital UI rules rather than replacing everything. We start by assessing what is worth keeping.",
  },
  {
    q: "Do you handle website design as well?",
    a: "Yes — UI/UX design for websites and products is part of this service, including design systems and developer handoff. Development can be handled by your team or ours.",
  },
  {
    q: "Do you work with businesses in Pakistan and internationally?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Projects run remotely in English with written documentation throughout.",
  },
];

const relatedLinks = [
  {
    href: "/portfolio",
    label: "See our work",
    note: "Websites, stores and brand applications PeoNode has designed and built.",
  },
  {
    href: "/blogs/best-ai-website-builders",
    label: "AI website builders, compared",
    note: "Our hands-on review of AI design tools — useful context before choosing a route.",
  },
  {
    href: "/free-tools/image-compressor",
    label: "Image Compressor",
    note: "Keep creative assets light so design-heavy pages still load fast.",
  },
];

const BrandingCreativePage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="Branding & Creative Services"
        description="Branding and creative services covering brand strategy, identity design, graphic and social media design, short-form video and UI/UX design for businesses in Pakistan and international markets."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="Branding & Creative"
          title={
            <>
              Build a Distinctive Brand and Creative Identity That{" "}
              <span className="text-brand-red">Connects With Your Audience</span>
            </>
          }
          description="Strategy, identity and the creative output that keeps it alive — brand systems, graphic and social design, short-form video and UI/UX, built to be used every day rather than filed away."
          breadcrumbs={breadcrumbs}
          topics={[
            "Brand Strategy",
            "Brand Identity Design",
            "Graphic & Social Design",
            "Short-Form Video",
            "UI/UX Design",
          ]}
          primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="identity"
        />

        <ProblemSection
          eyebrow="The problem"
          title="Why brands fail to accumulate"
          copy="Recognition is compound interest: the same voice, look and message, repeated. Most brands lose it not in one decision but in a hundred small inconsistencies."
          problems={problems}
          opportunity={{
            title: "Consistency is a system, not a discipline.",
            body: "Brands stay consistent when the rules make the right thing the easy thing — templates, guidelines and component libraries that let anyone on your team produce on-brand work without starting over.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">Where branding ends and design begins</span>
              <h2 className="section-title mt-4">
                Four layers, one system
              </h2>
              <p className="section-copy mt-4">
                Confusing these layers is how projects end up with beautiful
                assets that say nothing — or a strategy deck nobody can apply.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="How the disciplines differ"
                columns={[
                  "Layer",
                  "What it covers",
                  "When it matters",
                  "The trap without it",
                ]}
                rows={comparisonRows}
                note="We can enter at any layer — but the layers below the one you asked for still shape the result."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Five creative services, built as one system"
          copy="Each can stand alone, but they compound: strategy informs identity, identity drives design, and design makes the interface feel like the same brand."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Capabilities"
          title="The craft behind the deliverables"
          copy="From positioning workshops to developer handoff — the full path from what the brand means to how it appears."
          tone="off"
          groups={[
            {
              label: "Strategy",
              items: [
                "Positioning and audience research",
                "Competitive and category review",
                "Voice, messaging and naming",
                "Creative briefs and direction",
              ],
            },
            {
              label: "Identity",
              items: [
                "Logo and mark design",
                "Typography and colour systems",
                "Layout, imagery and motion rules",
                "Guidelines and asset libraries",
              ],
            },
            {
              label: "Content creative",
              items: [
                "Social template systems",
                "Campaign and launch graphics",
                "Short-form video concepts and editing",
                "Presentation and collateral design",
              ],
            },
            {
              label: "Digital design",
              items: [
                "Website and product UI/UX",
                "Wireframes, prototypes and user flows",
                "Design systems and components",
                "Developer-ready specifications",
              ],
            },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="From brief to deployed identity"
          copy="Each stage produces something reviewable — the next stage does not begin until the previous one is agreed."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Businesses we build brands for"
          copy="The pattern is the same wherever recognition and consistency decide who gets remembered."
          cases={useCases}
          variant="grid"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we make creative decisions"
          copy="Creative work is subjective by nature. These principles make the process discussable — and the outcome defensible."
          principles={principles}
          note="We show the reasoning behind every major design decision, tied back to the agreed brief — so feedback can be specific instead of a matter of taste."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions before starting"
          copy="On scope, deliverables, timelines and how the work fits together."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={<>Give the brand a system it can grow into.</>}
          copy="Tell us where the brand stands today and where it needs to go. We will come back with what to keep, what to rebuild, and which layer to start with."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default BrandingCreativePage;
