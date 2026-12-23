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
  title: "Micro-Influencer & UGC Creator Seeding Agency",
  description:
    "Micro-influencer discovery, product seeding, UGC creator management and Spark Ads preparation for small brands and e-commerce businesses.",
  path: "/services/micro-influencer-creator-seeding",
  keywords: ["micro-influencer agency for small brands", "UGC creator seeding", "TikTok creator marketing Pakistan", "affordable influencer seeding e-commerce"],
});
const path = "/services/micro-influencer-creator-seeding";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Micro-Influencer & Creator Seeding" }];
const problems = [
  { title: "Large influencer budgets with weak fit", body: "A creator has reach but an audience, tone or content style that has little to do with the product." },
  { title: "Unclear rights and deliverables", body: "Teams receive content without agreed usage, revisions, formats or whitelisting permissions." },
  { title: "Campaigns are hard to organize", body: "Discovery, outreach, shipping and approvals live across scattered messages, creating delays." },
  { title: "Useful content is never reused", body: "Good creator posts remain organic-only while paid teams lack a steady library of adaptable creative." },
];
const subServices = [
  { index: "01", title: "Creator Discovery & Vetting", tagline: "Fit comes before follower count.", what: "We find creators by audience, niche, content style and geography across TikTok, Instagram and YouTube Shorts.", work: "We review publicly available profile context, audience relevance and performance signals, then present a structured shortlist. We do not claim to verify private audience data without access.", deliverables: ["Niche and audience brief", "Creator shortlist", "Fit and risk notes", "Outreach preparation"], fit: "Brands that need relevant reach rather than the largest available account." },
  { index: "02", title: "Product Seeding Campaigns", tagline: "Get the product into the right hands.", what: "Product seeding creates an opportunity for honest creator interest, but it does not purchase a guaranteed positive result.", work: "We coordinate selection, shipping, usage expectations and timeline while keeping commercial relationships and required disclosures clear.", deliverables: ["Seeding list", "Shipping and tracking process", "Creator communication", "Status reporting"], fit: "Physical or digital products that are useful for creators to test and show naturally." },
  { index: "03", title: "Briefing & Deliverable Management", tagline: "Clear direction without scripting every word.", what: "Strong briefs cover audience, key facts and required formats while leaving creators room to preserve their voice.", work: "We manage expectations, versions, revisions and approvals, and verify that scripts and presentations do not mislead viewers.", deliverables: ["Creative brief", "Timeline and deliverable tracker", "Revision workflow", "Content handoff and archive"], fit: "Brands running multiple creators or needing consistent formats and factual accuracy." },
  { index: "04", title: "Whitelisting & Spark Ads Preparation", tagline: "Prepare approved content for paid distribution.", what: "Whitelisting and Spark Ads use creator authorization to distribute eligible content through approved ad workflows.", work: "We confirm written permission, access requirements and platform setup, then organize the creator assets for the paid team or advertising account.", deliverables: ["Usage and whitelisting request", "Asset naming and approval", "Platform posting preparation", "Paid creative handoff"], fit: "Brands already running paid social or planning to reuse creator content in campaigns." },
];
const processSteps = [
  { title: "Define fit", body: "Agree the audience, category, deliverables, geography and commercial boundaries." },
  { title: "Discover creators", body: "Build a shortlist through relevance and public profile review, then prioritize the strongest matches." },
  { title: "Brief & source", body: "Send products or briefs with clear fact, disclosure and usage requirements." },
  { title: "Manage delivery", body: "Coordinate scripts, assets, revisions and approvals in one status system." },
  { title: "Activate & learn", body: "Organize organic and paid usage, record outcomes and carry useful patterns into the next campaign." },
];
const useCases = [
  { title: "E-commerce", body: "Create product demonstrations and use cases across TikTok, Instagram and YouTube Shorts." },
  { title: "Small brands", body: "Work with relevant creators at a scale that fits the campaign budget." },
  { title: "Pakistani businesses", body: "Coordinate local-language or market-specific creators for domestic and diaspora audiences." },
  { title: "Paid social teams", body: "Turn approved creator content into a structured ad-testing library." },
  { title: "Product launches", body: "Build coordinated awareness across multiple credible creators around a clear launch story." },
];
const principles = [
  { title: "Relevance over reach", body: "An audience aligned with the product is more useful than a high follower count unrelated to the category." },
  { title: "Clear permissions", body: "Usage, reposting and whitelisting rights are confirmed in writing before paid activation." },
  { title: "Honest creator relationships", body: "No fabricated endorsements or undisclosed commercial incentives." },
  { title: "No performance guarantees", body: "We manage the process and handoff, but reach and sales depend on platform, offer and audience behavior." },
];
const faqs = [
  { q: "What is micro-influencer creator seeding?", a: "It is the process of finding relevant smaller creators, sending products or briefs and managing agreed content and usage rights. It is not a guarantee that every creator will post or recommend the product." },
  { q: "Do you guarantee posts or sales?", a: "No. Paid and seeding agreements should state the required deliverables; organic response and sales remain dependent on many variables." },
  { q: "Can creator content become a paid ad?", a: "Only with the creator's clear permission and a setup that follows the platform rules. We prepare content, rights and whitelisting or Spark Ads handoff where applicable." },
  { q: "Can this work with Performance Marketing?", a: "Yes. Relevant creator content can be tested inside paid-social campaigns, and paid performance data can identify formats to brief again." },
  { q: "Can this work with AI Video & Ad Creative?", a: "Yes. Creator footage and successful formats can inform editing, script variations and platform-native advertising creative." },
];
const relatedLinks = [
  { href: "/services/performance-marketing", label: "Performance Marketing", note: "Turn approved creator content into structured paid-social tests." },
  { href: "/services/ai-video-ad-creative", label: "AI Video & Ad Creative Production", note: "Repurpose creator concepts and footage into more ad variations." },
];
const Page = () => (
  <>
    <ServiceSchema path={path} name="Micro-Influencer & Creator Seeding" description="Creator discovery, product seeding, briefing, deliverable management and whitelisting preparation for small brands and e-commerce." breadcrumbs={breadcrumbs} faqs={faqs} />
    <Header /><main>
      <ServiceHero eyebrow="Micro-Influencer & Creator Seeding" title={<>Build Trust With <span className="text-brand-red">Relevant Creators</span></>} description="Connect with nano- and micro-creators who can demonstrate the product naturally, generate usable content and reach relevant audiences without celebrity-level budgets." breadcrumbs={breadcrumbs} topics={["Creator Discovery", "Product Seeding", "Briefing & Delivery", "Whitelisting & Spark Ads"]} primaryCta={{ href: "/contact", label: "Plan a Creator Campaign" }} secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }} visual="identity" />
      <ProblemSection eyebrow="The problem" title="Creator volume is not creator fit" copy="A campaign is weak when selection is based on follower count, rights are unclear or useful content has no route into paid distribution." problems={problems} opportunity={{ title: "Turn creator assets into a testing system.", body: "Relevant creator content can support Performance Marketing and feed AI Video & Ad Creative Production, provided permissions and formats are managed properly." }} />
      <SubServices eyebrow="What we deliver" title="From creator shortlist to usable content" copy="We organize discovery, outreach, briefing, shipping and handoff so the campaign remains controlled and reviewable." items={subServices} />
      <CapabilityBand eyebrow="Capabilities" title="A managed creator workflow" copy="The process covers both the relationship and the production requirements." tone="off" groups={[{ label: "Discovery", items: ["Niche matching", "Public profile review", "Audience relevance", "Shortlist documentation"] }, { label: "Management", items: ["Outreach", "Product shipping", "Creative briefs", "Revision tracking"] }, { label: "Content", items: ["TikTok and Reels", "YouTube Shorts", "Usage guidance", "Asset organization"] }, { label: "Distribution", items: ["Organic usage", "Whitelisting", "Spark Ads handoff", "Paid creative preparation"] }]} />
      <ProcessSteps eyebrow="How we work" title="A clear campaign from brief to usage" copy="Every stage is documented so the team and creators know what is required." steps={processSteps} />
      <UseCases eyebrow="Where it applies" title="Creator seeding for growing brands" copy="The campaign format follows the product, buyer and distribution plan." cases={useCases} variant="rows" />
      <Principles eyebrow="Why PeoNode" title="Managed without manufacturing praise" copy="We preserve creator authenticity while making the commercial and content requirements clear." principles={principles} note="Campaign deliverables, disclosure, usage rights and campaign status are recorded for both the brand and creator." tone="dark" />
      <ServiceFaq eyebrow="FAQ" title="Questions about creator seeding" copy="On influencer fit, UGC, rights and paid reuse." faqs={faqs} />
      <RelatedLinks title="Related services" links={relatedLinks} />
      <SiblingNav current={path} />
      <ServiceCta title={<>Find the creators your audience already trusts.</>} copy="Tell us the product, audience and content formats you need. We will map a relevant creator and delivery process." primary={{ href: "/contact", label: "Start a Creator Search" }} />
    </main><Footer />
  </>
);
export default Page;
