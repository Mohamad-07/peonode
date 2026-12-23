import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import ProblemSection from "@/components/services/ProblemSection";
import SubServices from "@/components/services/SubServices";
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
  title: "Community & Reddit/Forum Growth Agency",
  description:
    "Authentic Reddit, Quora and niche-community growth, third-party placement and brand mention monitoring for AI search citation opportunities.",
  path: "/services/community-reddit-growth",
  keywords: ["Reddit marketing agency", "AI citation building", "forum seeding for startups", "brand mention optimization for ChatGPT"],
});
const path = "/services/community-reddit-growth";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Community & Reddit/Forum Growth" }];
const problems = [
  { title: "Low credibility outside owned channels", body: "A brand has a polished website but no credible independent context to support its claims." },
  { title: "Community rules are unfamiliar", body: "Teams enter communities with promotional copy and are removed or ignored instead of earning useful attention." },
  { title: "Brand claims are inconsistent", body: "Different descriptions and facts appear across profiles, answers and third-party pages." },
  { title: "AI search mentions are invisible", body: "There is no process for checking whether engines encounter accurate, relevant descriptions of the brand." },
];
const subServices = [
  { index: "01", title: "Reddit & Subreddit Seeding", tagline: "Useful participation, never fabricated engagement.", what: "We identify relevant communities, understand their rules and plan transparent participation around real expertise and useful answers.", work: "The work includes community fit review, approved content angles, participation plans and reporting. We do not use fake accounts, vote manipulation or spam tactics.", deliverables: ["Subreddit relevance review", "Community rule and tone analysis", "Authentic participation plan", "Response and monitoring notes"], fit: "Brands with genuine expertise or products that can answer real questions in relevant Reddit communities." },
  { index: "02", title: "Quora Authority Answers", tagline: "Answer relevant questions with first-hand context.", what: "Quora can be a useful surface for specific, detailed answers when the brand's role is disclosed and the response genuinely helps.", work: "We map recurring questions, draft useful answers with appropriate sourcing and establish a responsible publishing and review process.", deliverables: ["Question map", "Evidence-backed answer drafts", "Disclosure and profile guidance", "Editorial monitoring"], fit: "Founders, agencies and specialists who can support answers with practical knowledge." },
  { index: "03", title: "Third-Party Listicle & Comparison Placements", tagline: "Earn relevant context, not misleading recommendations.", work: "We research legitimate editorial and comparison surfaces, evaluate relevance and policy, and prepare accurate pitch or submission materials. Placement is not guaranteed and paid placements are disclosed.", what: "Third-party coverage is effective only where a publication independently considers the brand relevant. We avoid fabricated reviews or undeclared endorsements.", deliverables: ["Relevant publication shortlist", "Accurate brand and product facts", "Outreach or editorial brief", "Publication and disclosure tracking"], fit: "Established products or services with a genuinely useful fit for a category or comparison page." },
  { index: "04", title: "Brand Mention Monitoring for AI Citations", tagline: "Understand where engines find the brand.", what: "We review selected prompts and engines, capture whether the brand is mentioned or cited, and identify inconsistent descriptions across sources.", work: "This is a tracking and reputation-content process: we establish baselines, audit relevant mentions and recommend responsible fixes. It does not guarantee inclusion in any AI answer.", deliverables: ["Prompt and engine baseline", "Mention and citation review", "Source and fact consistency audit", "Prioritized reputation actions"], fit: "Brands with enough established online presence to benefit from consistent facts and credible third-party references." },
];
const processSteps = [
  { title: "Map communities", body: "Identify relevant surfaces, audiences and the rules that govern participation." },
  { title: "Audit brand facts", body: "Align descriptions, evidence and responsible disclosure before the brand appears in external conversations." },
  { title: "Create useful context", body: "Prepare answers, briefs and third-party pitches around real buyer questions." },
  { title: "Participate responsibly", body: "Publish only with appropriate authorization and review the response from each community." },
  { title: "Monitor & refine", body: "Track mentions, questions and inconsistencies across traditional and AI-assisted search surfaces." },
];
const useCases = [
  { title: "Startups", body: "Build credible context by answering specialized questions and joining relevant conversations." },
  { title: "SaaS products", body: "Clarify use cases and comparisons across communities where buyers ask for recommendations." },
  { title: "Agencies", body: "Support expert visibility with useful answers and consistent third-party descriptions." },
  { title: "E-commerce brands", body: "Establish product relevance in discussion communities and reputable category coverage." },
  { title: "International brands", body: "Create consistent facts across markets while respecting local communities and policies." },
];
const principles = [
  { title: "Authenticity first", body: "Participation must add information or answer a question. No fake accounts, vote manipulation or deceptive recommendations." },
  { title: "Platform rules", body: "Community policies and disclosure requirements determine what can be published." },
  { title: "Facts over claims", body: "Descriptions are based on verifiable features and clear commercial terms." },
  { title: "No inclusion guarantees", body: "We can improve consistency and relevant presence, but search and AI systems decide what they cite." },
];
const faqs = [
  { q: "Do you offer Reddit marketing?", a: "Yes, through a policy-conscious process that identifies relevant subreddits, understands posting rules and plans genuine participation. We do not provide fake accounts or automated spam." },
  { q: "Can you guarantee Reddit posts or AI citations?", a: "No. Community removal, moderation, publication decisions and AI source selection are outside our control." },
  { q: "How is this different from backlink building?", a: "The objective is brand credibility and useful visibility, not a quantity of links. Relevant mentions, comparisons and discussions can support broader search visibility, but we do not promise link metrics or rankings." },
  { q: "How does this complement AI SEO?", a: "AI SEO & Search Visibility focuses on the foundation of the brand's own site. Community and third-party presence adds credible independent context that can help establish and clarify facts across the wider web." },
  { q: "Do you disclose sponsored or placed content?", a: "Yes. We follow the platform and publisher requirements and disclose commercial relationships where applicable." },
];
const relatedLinks = [
  { href: "/services/ai-seo", label: "AI SEO & Search Visibility", note: "Connect third-party credibility with technical SEO and citable brand facts." },
  { href: "/blogs/website-speed-seo-rankings-guide", label: "Website speed and search guide", note: "A useful internal guide for understanding the wider search foundation." },
];
const Page = () => (
  <>
    <ServiceSchema path={path} name="Community & Reddit/Forum Growth" description="Authentic Reddit and forum participation, Quora answers, third-party placements and brand mention monitoring." breadcrumbs={breadcrumbs} faqs={faqs} />
    <Header /><main>
      <ServiceHero eyebrow="Community & Reddit/Forum Growth" title={<>Earn Trust Through <span className="text-brand-red">Useful Participation</span></>} description="Build relevant brand presence across Reddit, Quora and niche communities through genuine expertise, transparent disclosure and credible third-party context." breadcrumbs={breadcrumbs} topics={["Reddit & Subreddits", "Quora Answers", "Third-Party Placements", "Brand Mention Monitoring"]} primaryCta={{ href: "/contact", label: "Discuss Community Growth" }} secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }} visual="search" />
      <ProblemSection eyebrow="The problem" title="Presence without credibility does not travel" copy="Owned marketing can explain a product, but buyers and AI systems increasingly encounter brands through independent sources and public discussions." problems={problems} opportunity={{ title: "Community visibility should reinforce search visibility.", body: "Credible third-party mentions and relevant community discussions can complement a broader AI SEO and search-visibility strategy." }} />
      <SubServices eyebrow="What we deliver" title="Four community-led visibility services" copy="Every activity is designed around real relevance and transparent participation rather than artificial engagement." items={subServices} />
      <CapabilityBand eyebrow="Ethical capability" title="Useful context across the web" copy="We coordinate community research, editorial facts and monitoring without the fake engagement methods that damage reputation." tone="off" groups={[{ label: "Community", items: ["Reddit policy review", "Subreddit research", "Participation plans", "Quora question mapping"] }, { label: "Editorial", items: ["Third-party research", "Accurate brand briefs", "Disclosure guidance", "Publication tracking"] }, { label: "Authority", items: ["Consistent facts", "Relevant expertise", "Source evidence", "Public profile alignment"] }, { label: "Monitoring", items: ["Mention searches", "Prompt baselines", "Citation review", "Reputation actions"] }]} />
      <ProcessSteps eyebrow="How we work" title="A responsible community process" copy="We begin with relevance and rules, because the wrong participation can create more harm than value." steps={processSteps} />
      <UseCases eyebrow="Where it applies" title="Brands that can contribute real expertise" copy="Community growth works best when the brand has an honest answer to the audience's question." cases={[...useCases]} variant="rows" />
      <Principles eyebrow="Why PeoNode" title="Trust is the measure" copy="We do not use the tactics that create short-term activity but undermine a brand." principles={principles} note="The work is documented, platform-conscious and suitable for review by the people responsible for the brand." tone="dark" />
      <ServiceFaq eyebrow="FAQ" title="Questions about community growth" copy="On Reddit, Quora, placements and AI citation monitoring." faqs={faqs} />
      <RelatedLinks title="Related service" links={relatedLinks} />
      <SiblingNav current={path} />
      <ServiceCta title={<>Become useful to the communities that matter.</>} copy="Tell us who your buyers are and where they ask questions. We will map relevant, policy-compliant surfaces before planning participation." primary={{ href: "/contact", label: "Map My Community Presence" }} />
    </main><Footer />
  </>
);
export default Page;
