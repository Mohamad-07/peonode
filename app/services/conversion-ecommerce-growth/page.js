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
  title: "Conversion & E-Commerce Growth Services",
  description:
    "Shopify conversion optimization, WooCommerce payment gateway setup, landing page CRO and checkout improvements for businesses in Pakistan and international markets.",
  path: "/services/conversion-ecommerce-growth",
  keywords: [
    "Shopify conversion optimization",
    "WooCommerce payment gateway setup Australia",
    "e-commerce CRO agency",
    "high-converting startup landing pages",
    "checkout optimization",
  ],
});

const path = "/services/conversion-ecommerce-growth";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Conversion & E-Commerce Growth" },
];

const problems = [
  { title: "A slow, complicated checkout", body: "Extra fields, unclear delivery costs or payment failures give visitors a reason to abandon a purchase." },
  { title: "Traffic sent to weak pages", body: "Ad and search clicks arrive on generic pages that do not match the promise, audience or buying stage." },
  { title: "Store architecture that creates doubt", body: "Unclear categories, missing product information and inconsistent trust signals make customers hesitate." },
  { title: "No usable conversion baseline", body: "Analytics report visitors and sales but cannot explain where purchase intent is lost." },
];

const subServices = [
  { index: "01", title: "Landing Page & Funnel Optimization", tagline: "Make each buying step clearer.", what: "We review message match, page structure, offer presentation and the path from visitor to enquiry or purchase.", work: "After analytics and journey review, we prioritize headline and page changes, call-to-action placement, proof, forms and follow-up sequence. Changes can be implemented as focused experiments or direct improvements.", deliverables: ["Page and funnel review", "Prioritized CRO backlog", "Copy and layout recommendations", "Analytics and test setup"], fit: "Campaigns, service businesses and online stores with meaningful traffic but underperforming conversion." },
  { index: "02", title: "Shopify & WooCommerce Store Builds", tagline: "A store that makes the next action obvious.", what: "We build or rebuild stores around usable navigation, product discovery, mobile purchase behavior and practical maintainability.", work: "We define the catalog and page structure, implement the theme or application, connect essential integrations and test the full purchase journey before launch.", deliverables: ["Store architecture", "Theme or template implementation", "Product and collection setup", "Mobile and checkout testing"], fit: "Startups and established brands needing a cleaner store, platform migration or initial e-commerce launch." },
  { index: "03", title: "Payment Gateway Integration", tagline: "Support the payment methods customers expect.", what: "Payment setup affects regional conversion and operational reliability, especially for Pakistan, Australia and international customers.", work: "We map market requirements, integrate available gateways, verify currencies and webhooks, configure refunds and test successful, failed and alternate payment scenarios.", deliverables: ["Gateway selection and implementation", "Test and live-mode validation", "Webhook and order-status testing", "Local or international payment documentation"], fit: "Stores serving one or more markets where checkout method, settlement or regional payment support needs attention." },
  { index: "04", title: "Checkout Friction Fixes", tagline: "Remove avoidable blockers from purchase.", what: "Checkout optimization addresses guest versus account flows, form length, delivery cost surprises, validation failures and mobile usability.", work: "We trace the transaction through analytics and test orders, fix the highest-impact friction, and monitor completion, payment and recovery behavior after release.", deliverables: ["Checkout journey audit", "Field and validation review", "Shipping and tax clarity fixes", "Abandoned-flow and recovery review"], fit: "Stores already receiving traffic but losing purchases between cart and completed order." },
  { index: "05", title: "Fast Startup Websites", tagline: "Launch a focused site without bloated complexity.", what: "A startup website should explain the offer quickly, establish trust and move a qualified visitor toward contact or purchase.", work: "We structure the page set, build responsive templates and connect the existing enquiry or sales system. Performance, metadata and internal linking are included from the start.", deliverables: ["Focused page architecture", "Responsive Next.js or CMS implementation", "Lead or purchase CTA setup", "Technical SEO and launch checks"], fit: "New services and products that need a credible, maintainable launch rather than a long design cycle." },
];

const processSteps = [
  { title: "Baseline", body: "Review analytics, current pages and the actual customer journey before recommending changes." },
  { title: "Diagnose", body: "Identify the strongest sources of friction and rank fixes by potential impact and implementation effort." },
  { title: "Improve", body: "Build or edit the landing page, store and checkout with clean implementation and clear ownership." },
  { title: "Test", body: "Run available tests or controlled releases and validate that actions, payments and forms behave correctly." },
  { title: "Measure", body: "Track meaningful outcomes and refine the next priority rather than declaring the funnel finished." },
];

const useCases = [
  { title: "E-commerce brands", body: "Improve product, cart and checkout journeys for higher purchase completion." },
  { title: "Startups", body: "Turn a new offer into a fast, focused landing page and lead or checkout flow." },
  { title: "Advertising-led businesses", body: "Match paid traffic to the right page and remove friction after the click." },
  { title: "WooCommerce merchants", body: "Connect regional or international payments and resolve broken transaction states." },
  { title: "Shopify stores", body: "Clarify collections and product information, improve mobile purchase paths and reduce avoidable steps." },
  { title: "Service companies", body: "Convert qualified enquiries with stronger offers, proof, forms and follow-up." },
];

const principles = [
  { title: "Conversion is a system", body: "Creative, page structure, checkout and tracking work together. A faster ad does not compensate for a weak purchase journey." },
  { title: "Change from evidence", body: "Recommendations start with observed behavior, transaction logs and buyer questions rather than assumptions." },
  { title: "Protect trust", body: "Clear pricing, delivery and refund information matter more than cosmetic urgency." },
  { title: "No conversion guarantees", body: "We can improve the journey and test changes, but we cannot guarantee revenue or purchase rate." },
];

const faqs = [
  { q: "What is an e-commerce conversion rate optimization agency?", a: "A CRO agency reviews how visitors find and move through a store, then improves the landing pages, product information, forms and checkout so more qualified visitors complete an intended action." },
  { q: "Can you build Shopify or WooCommerce stores?", a: "Yes. We can support store architecture and implementation for Shopify or WooCommerce, subject to access and the agreed scope. Existing platforms and custom integrations are reviewed before work begins." },
  { q: "Do you integrate Australian or Pakistani payment gateways?", a: "We support gateway integration where the provider exposes an implementation route and the business meets its account requirements. Availability, currencies and compliance differ by provider and market." },
  { q: "Can this service work with Performance Marketing?", a: "Yes. Businesses already spending on ads can get more from the traffic by aligning campaigns with the landing page and removing product or checkout friction. We recommend reviewing the paid journey and the conversion journey together." },
  { q: "Will you guarantee higher revenue or conversion?", a: "No. Results depend on traffic quality, offer, pricing, market and implementation. We commit to a transparent diagnosis, prioritized changes and measurable testing." },
  { q: "Do you redesign the entire website?", a: "Only when the agreed scope needs it. Some engagements are focused page or checkout fixes; a full rebuild is recommended only when the structure itself is the constraint." },
];

const relatedLinks = [
  { href: "/services/performance-marketing", label: "Performance Marketing", note: "Align paid campaigns with stronger landing pages and product journeys." },
  { href: "/blogs/best-payment-gateway-woocommerce-pakistan", label: "WooCommerce payment gateway guide", note: "Understand practical payment choices for a Pakistani WooCommerce store." },
  { href: "/blogs/payment-gateways-shopify-woocommerce-australia", label: "Shopify and WooCommerce payments in Australia", note: "Compare the planning questions for Australian payment setup." },
];

const Page = () => (
  <>
    <ServiceSchema path={path} name="Conversion & E-Commerce Growth" description="Conversion optimization, Shopify and WooCommerce builds, payment gateway integration, checkout fixes and startup landing pages." breadcrumbs={breadcrumbs} faqs={faqs} />
    <Header />
    <main>
      <ServiceHero eyebrow="Conversion & E-Commerce Growth" title={<>Turn Existing Traffic Into <span className="text-brand-red">Paying Customers</span></>} description="Fix the slow checkouts, weak pages and leaky funnels that prevent ad clicks and organic visits from becoming enquiries or sales." breadcrumbs={breadcrumbs} topics={["Landing Page CRO", "Shopify & WooCommerce", "Payment Gateways", "Checkout Fixes", "Startup Websites"]} primaryCta={{ href: "/contact", label: "Review My Funnel" }} secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }} visual="journey" />
      <ProblemSection eyebrow="The problem" title="Traffic is not the same as conversion" copy="Buying journeys fail in small, compounding places: the wrong page, unclear value, a difficult form or a checkout that creates uncertainty." problems={problems} opportunity={{ title: "Improve the journey before buying more traffic.", body: "Businesses spending on Performance Marketing can improve results by aligning the advertisement with the landing page and removing friction between interest and purchase." }} />
      <SubServices eyebrow="What we deliver" title="Commercial pages and stores built for action" copy="The scope follows the actual constraint — from a single landing page to the end-to-end store experience." items={subServices} />
      <CapabilityBand eyebrow="Capabilities" title="The details that make purchase easier" copy="We work across the page, platform and transaction so the solution is coherent, maintainable and measurable." tone="off" groups={[{ label: "Experience", items: ["Message match", "Mobile usability", "Page hierarchy", "Trust and proof"] }, { label: "E-commerce", items: ["Store architecture", "Product pages", "Cart behavior", "Checkout fields"] }, { label: "Payments", items: ["Gateway integration", "Currencies", "Webhooks", "Failed-payment handling"] }, { label: "Measurement", items: ["Event tracking", "Purchase validation", "Funnel analysis", "Test planning"] }]} />
      <ProcessSteps eyebrow="How we work" title="A practical path from friction to fix" copy="Every engagement starts with the journey customers actually use, not a generic template." steps={processSteps} />
      <UseCases eyebrow="Where it applies" title="Where conversion work creates leverage" copy="The most effective changes preserve the offer while making the next decision easier." cases={useCases} variant="rows" />
      <Principles eyebrow="Why PeoNode" title="Clearer journeys, not manufactured urgency" copy="We improve trust and usability instead of hiding costs or adding artificial pressure." principles={principles} note="Implementation details, analytics assumptions and testing decisions are documented so the store remains maintainable." tone="dark" />
      <ServiceFaq eyebrow="FAQ" title="Questions about conversion and e-commerce" copy="On CRO, stores, payments and realistic outcomes." faqs={faqs} />
      <RelatedLinks title="Related services and guides" links={relatedLinks} />
      <SiblingNav current={path} />
      <ServiceCta title={<>Find the friction stopping a sale.</>} copy="Share your store or landing page, traffic source and current conversion problem. We will identify the first journey questions worth testing." primary={{ href: "/contact", label: "Request a Conversion Review" }} />
    </main>
    <Footer />
  </>
);

export default Page;
