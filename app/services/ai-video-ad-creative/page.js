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
  title: "AI Video & Ad Creative Production",
  description:
    "AI-assisted product video ads, hook variations, static and carousel packs, and localized English/Urdu creative for performance campaigns.",
  path: "/services/ai-video-ad-creative",
  keywords: ["AI video ad production", "performance ad creative agency", "TikTok ad creative service", "affordable video ads for small business"],
});
const path = "/services/ai-video-ad-creative";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "AI Video & Ad Creative" }];
const problems = [
  { title: "Creative fatigue arrives too soon", body: "A usable campaign keeps running the same assets until frequency rises and response drops." },
  { title: "Production cannot keep up with testing", body: "Traditional shoot cycles are slow and expensive for the number of hooks, formats and audiences a team needs to test." },
  { title: "One idea becomes unusable formats", body: "A single ad is poorly resized or edited rather than designed for the platform it appears on." },
  { title: "Claims and language are inconsistent", body: "Rapid edits introduce inaccurate facts or awkward translations that undermine the campaign." },
];
const subServices = [
  { index: "01", title: "AI-Assisted Product Video Ads", tagline: "Build more video variations around the offer.", what: "We use AI-assisted workflows where they save production friction: script concepts, visual generation, voice, avatar or edit assistance, subject to rights and availability.", work: "We turn a product brief into a shot or sequence plan, identify usable approved assets, generate and edit platform-ready variations, and review facts before delivery.", deliverables: ["Creative concept and sequence", "AI-assisted production variants", "Platform exports", "Fact and rights review"], fit: "Products with clear demonstrations, benefits and existing visual assets that need faster creative volume." },
  { index: "02", title: "Hook & Script Variations", tagline: "Test the reason to watch, not only the edit.", what: "The opening line and first visual determine whether a viewer pauses. We develop multiple angles that retain the core offer.", work: "We structure hooks around buyer problems, proof and specific use cases, then write short scripts and record or generate alternatives for testing.", deliverables: ["Hook shortlist", "Script variations", "Beat sheet or storyboard", "Version and test labels"], fit: "Campaigns that need controlled creative tests without changing the product or audience." },
  { index: "03", title: "Static & Carousel Ad Packs", tagline: "A consistent set of still formats.", what: "Not every test needs motion. Static and carousel assets can explain features, demonstrate a process or isolate an offer.", work: "We adapt the approved message to image, copy and layout formats, preserving hierarchy and reading order across placements.", deliverables: ["Static ad set", "Carousel structure", "Copy variants", "Responsive export formats"], fit: "Meta, LinkedIn, Google and marketplace campaigns that need more ad units without separate design projects." },
  { index: "04", title: "Localized English/Urdu Variations", tagline: "Language and context for the audience.", what: "Localized variants address the market and rhythm of the language rather than machine-translated phrases alone.", work: "We align scripts and captions for English and Urdu audiences, review meaning and cultural fit, and export the appropriate subtitle or voice format.", deliverables: ["Localized script review", "Urdu or English voice/captions", "Native text layout", "Market-specific variants"], fit: "Brands communicating across Pakistan and international English-speaking markets." },
  { index: "05", title: "Platform-Native Reels & TikTok Edits", tagline: "Edit for the feed, not a widescreen campaign.", what: "Short-form placements need different pacing, framing, captions and hooks across TikTok, Reels and Shorts.", work: "We adapt approved concepts into vertical sequences, readable captions and native opening patterns while keeping claims accurate.", deliverables: ["Vertical 9:16 exports", "Platform-ready captions", "Hook and retention edits", "Asset naming for testing"], fit: "E-commerce, apps and consumer brands using short-form social advertising or organic activation." },
];
const processSteps = [
  { title: "Brief", body: "Define the audience, offer, proof, legal constraints, source assets and placements." },
  { title: "Concept", body: "Develop a small set of strong angles and hooks before generating every format." },
  { title: "Produce", body: "Create voice, visual or edit variants using appropriate AI-assisted and traditional tools." },
  { title: "Quality-check", body: "Review factual claims, legibility, rights, export formats and brand consistency." },
  { title: "Package", body: "Name and deliver variants for ad-team testing, with the rationale and source clearly retained." },
];
const useCases = [
  { title: "E-commerce", body: "Product demonstrations, feature comparisons and offer-led video variations." },
  { title: "Startups", body: "Explain a new app or service at a lower production cost than repeated studio shoots." },
  { title: "Performance teams", body: "Build a predictable creative test backlog across platforms." },
  { title: "Pakistani brands", body: "Create English, Urdu and mixed-language variants for domestic and diaspora audiences." },
  { title: "Consumer apps", body: "Show workflow and outcome in short vertical sequences." },
];
const principles = [
  { title: "Creative serves a test", body: "Assets are designed around distinct angles and measurable learning, not only visual novelty." },
  { title: "AI is a workflow tool", body: "The method and human review remain visible. We use AI where it improves speed or accessibility." },
  { title: "Rights and claims matter", body: "Source assets, voices and generated elements are reviewed for acceptable use and accurate representation." },
  { title: "No guaranteed performance", body: "Better production helps testing, but we do not promise lower costs or higher ROAS." },
];
const faqs = [
  { q: "What can AI-assisted ad production include?", a: "Depending on the brief and rights, it can include concepting, scripts, storyboards, voice, avatars, image or motion generation, editing and subtitle work." },
  { q: "Do you guarantee lower ad costs or higher ROAS?", a: "No. Creative volume and quality may support better testing, but market response and platform economics remain outside our control." },
  { q: "Can the assets work on TikTok, Instagram and YouTube?", a: "Yes. We can export vertical formats and adapt opening, caption and copy requirements for each platform." },
  { q: "Can you create Urdu ad creative?", a: "Yes, subject to the brief and available voices or talent. We review script meaning, typography and local language fit before delivery." },
  { q: "Can creator footage be included?", a: "Yes, if the brand has the creator's permission for the agreed use. We can organize that material into new ad variations." },
];
const relatedLinks = [
  { href: "/services/performance-marketing", label: "Performance Marketing", note: "Use new creative variations inside structured advertising tests." },
  { href: "/services/micro-influencer-creator-seeding", label: "Micro-Influencer & Creator Seeding", note: "Source authentic creator footage and concepts for additional ad formats." },
];
const Page = () => (
  <>
    <ServiceSchema path={path} name="AI Video & Ad Creative Production" description="AI-assisted product video ads, hook variations, static and carousel creative, localized variations and vertical short-form ad edits." breadcrumbs={breadcrumbs} faqs={faqs} />
    <Header /><main>
      <ServiceHero eyebrow="AI Video & Ad Creative Production" title={<>Create More Ad Variations <span className="text-brand-red">Without the Studio Bottleneck</span></>} description="Produce platform-native video, static and carousel creative through a fast, reviewable AI-assisted workflow built for campaign testing." breadcrumbs={breadcrumbs} topics={["Product Video Ads", "Hook Variations", "Static & Carousel Packs", "English/Urdu", "Reels & TikToks"]} primaryCta={{ href: "/contact", label: "Brief an Ad Creative" }} secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }} visual="identity" />
      <ProblemSection eyebrow="The problem" title="Creative production slows campaign learning" copy="Advertising teams need enough meaningful variations to test, but repeated studio work and unclear feedback loops keep the next creative launch weeks away." problems={problems} opportunity={{ title: "Production and testing need one system.", body: "Consistent creative production helps Performance Marketing teams test more hooks and formats and manage creative fatigue." }} />
      <SubServices eyebrow="What we deliver" title="A practical creative production stack" copy="We vary the parts that teach the campaign something useful while preserving the product, offer and required accuracy." items={subServices} />
      <CapabilityBand eyebrow="Capabilities" title="Built for platform-ready testing" copy="The workflow covers concept, production, localization and export rather than delivering isolated files." tone="off" groups={[{ label: "Concept", items: ["Hook research", "Script angles", "Storyboards", "Offer variants"] }, { label: "Production", items: ["AI-assisted visuals", "Voice and edit", "Creator assets", "Retakes and revisions"] }, { label: "Formats", items: ["Reels", "TikTok", "YouTube Shorts", "Static and carousel"] }, { label: "Localization", items: ["English", "Urdu", "Subtitles", "Local text layout"] }]} />
      <ProcessSteps eyebrow="How we work" title="From one approved offer to a testable asset set" copy="The process keeps rights, claims and test labels visible throughout." steps={processSteps} />
      <UseCases eyebrow="Where it applies" title="Creative for campaigns that change often" copy="Useful where the offer, audience or platform requires a steady production rhythm." cases={useCases} variant="rows" />
      <Principles eyebrow="Why PeoNode" title="Fast production, careful review" copy="AI accelerates parts of the workflow; the message and deliverable still need human judgment." principles={principles} note="Source files, permissions and approved facts are organized so the paid team can test with confidence." tone="dark" />
      <ServiceFaq eyebrow="FAQ" title="Questions about AI ad creative" copy="On formats, localization, rights and campaign outcomes." faqs={faqs} />
      <RelatedLinks title="Related services" links={relatedLinks} />
      <SiblingNav current={path} />
      <ServiceCta title={<>Give your next campaign a larger creative test set.</>} copy="Bring the product, offer, placements and source material. We will shape a reviewable production plan around what needs testing." primary={{ href: "/contact", label: "Start an Ad Creative Brief" }} />
    </main><Footer />
  </>
);
export default Page;
