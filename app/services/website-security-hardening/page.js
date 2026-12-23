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
  title: "Website Security Hardening & Ongoing Protection",
  description:
    "Practical WordPress security hardening, patch management, Cloudflare WAF setup, website backups and DMARC implementation for growing businesses.",
  path: "/services/website-security-hardening",
  keywords: ["website security services for small businesses", "WordPress security hardening", "Cloudflare WAF setup", "website malware protection", "DMARC implementation", "automated website backups"],
});
const path = "/services/website-security-hardening";
const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Website Security Hardening" }];
const problems = [
  { title: "Updates are never owned", body: "CMS, plugins or server components remain outdated because no person or process has responsibility." },
  { title: "Accounts have excessive access", body: "Old users, reused passwords and weak admin controls increase the impact of an account compromise." },
  { title: "No reliable recovery path", body: "A site can be damaged or removed but no tested copy exists outside the compromised environment." },
  { title: "Email spoofing is invisible", body: "A domain can send credible-looking fraudulent email when SPF, DKIM and DMARC are incomplete." },
];
const subServices = [
  { index: "01", title: "Security Hardening & Patch Management", tagline: "Reduce common attack paths and keep changes current.", what: "We review WordPress or applicable web-platform configuration, outdated components, exposed endpoints, administrative access and security settings.", work: "After a baseline and backup, we apply agreed patches and hardening, reduce unnecessary access and document exceptions. Critical changes are tested on the live environment or a staging copy where available.", deliverables: ["Security baseline", "Patch and component review", "Admin and access cleanup", "Configuration hardening"], fit: "Websites without a dedicated security owner or a clear update process." },
  { index: "02", title: "Cloudflare WAF & Bot Protection", tagline: "Add a managed edge layer, not a false guarantee.", what: "Cloudflare can help filter traffic, apply WAF rules and reduce automated abuse while preserving legitimate visitors.", work: "We review DNS and proxy design, prepare a managed rule approach, configure appropriate protections and test the main routes. A WAF is complementary to secure application code and hosting." , deliverables: ["Cloudflare architecture review", "WAF and bot rule setup", "DNS and origin protection review", "Legitimate-flow testing"], fit: "Public websites facing bots, abusive traffic or repeated application attacks." },
  { index: "03", title: "Automated Cloud Backups", tagline: "Preserve a separate, restorable copy.", what: "Backups protect code and data only if they are scheduled, stored separately and tested for restoration.", work: "We configure an agreed backup plan, monitor status where supported and provide restoration guidance. Retention and restore scope depend on hosting and database access.", deliverables: ["Backup schedule", "Off-host or cloud storage setup", "Restore documentation", "Test restore or verification where possible"], fit: "Small business and e-commerce websites whose files or data would be expensive to recreate." },
  { index: "04", title: "DMARC & Email Spoofing Protection", tagline: "Improve authentication and visibility for a sending domain.", what: "SPF, DKIM and DMARC align the domain's sending infrastructure and tell receivers how to handle unauthenticated mail.", work: "We inventory legitimate senders, configure DNS records, begin at a monitoring policy where appropriate and improve enforcement over time after checking reports.", deliverables: ["Sender inventory", "SPF and DKIM review", "DMARC record setup", "Monitoring and policy guidance"], fit: "Businesses using public domains for sales, support or marketing mail." },
];
const processSteps = [
  { title: "Baseline", body: "Confirm platform, hosting, DNS and ownership before assessing risk or changing configuration." },
  { title: "Prioritize", body: "Rank the highest-impact issues and isolate changes that require staging or downtime." },
  { title: "Harden", body: "Apply patches, access controls and edge protection through a documented and reversible process." },
  { title: "Protect", body: "Configure backups and email authentication, then confirm monitoring and recovery responsibilities." },
  { title: "Review", body: "Verify key user flows and provide an ongoing checklist for updates and exceptions." },
];
const useCases = [
  { title: "WordPress businesses", body: "Manage updates, access and backup risk for marketing and transactional websites." },
  { title: "E-commerce stores", body: "Protect customer, admin and payment integration surfaces with controlled changes and restore points." },
  { title: "Small agencies", body: "Establish a consistent security baseline across client websites within agreed access." },
  { title: "Public-facing organizations", body: "Reduce bot traffic and exposed attack surfaces with DNS and application controls." },
  { title: "Business email users", body: "Reduce spoofed mail and improve domain reputation across legitimate senders." },
];
const principles = [
  { title: "No absolute guarantees", body: "Security reduces risk; no WAF, backup or patch process prevents every incident." },
  { title: "Ownership and backups first", body: "Account access and recoverability must be confirmed before trusting a security setup." },
  { title: "Least necessary access", body: "Users receive only the access needed for their role, with old accounts removed." },
  { title: "Test real paths", body: "Forms, login, payments and administrator workflows are checked after protective changes." },
];
const faqs = [
  { q: "Can you make my website completely secure?", a: "No. No responsible provider can guarantee complete prevention. We reduce common, measurable risks through access control, patching, WAF configuration and backup planning." },
  { q: "Do you provide WordPress security services?", a: "Yes. Scope can include core and plugin updates, access review, configuration hardening, malware cleanup where authorized and ongoing maintenance." },
  { q: "Can you clean malware from a hacked website?", a: "Malware cleanup is related to but distinct from proactive hardening. Active incidents should be directed to our cyber incident recovery service so containment and access recovery are handled first." },
  { q: "Will Cloudflare prevent every attack?", a: "No. Cloudflare WAF and bot controls can reduce common and automated threats, but application security, hosting, credentials and software updates remain important." },
  { q: "What is DMARC?", a: "DMARC works with SPF and DKIM to tell receiving mail systems how to handle messages from a domain and provide reporting when authentication fails." },
  { q: "Can you guarantee backups will restore?", a: "No. We can configure and verify them where access allows, but successful recovery depends on the platform, storage, encryption and data scope. Restore testing is recommended." },
];
const relatedLinks = [
  { href: "/services/cyber-incident-recovery", label: "Cyber Incident Recovery", note: "For an active hack or account compromise that requires containment and cleanup." },
];
const Page = () => (
  <>
    <ServiceSchema path={path} name="Website Security Hardening & Ongoing Protection" description="Website security hardening, patch management, Cloudflare WAF setup, cloud backups and DMARC implementation." breadcrumbs={breadcrumbs} faqs={faqs} />
    <Header /><main>
      <ServiceHero eyebrow="Website Security Hardening & Protection" title={<>Reduce Website Risk With <span className="text-brand-red">Practical Protection</span></>} description="Protect business websites and infrastructure through security hardening, reliable backups, WAF configuration and email authentication — without maintaining a dedicated security team." breadcrumbs={breadcrumbs} topics={["Patch Management", "Cloudflare WAF", "Cloud Backups", "DMARC"]} primaryCta={{ href: "/contact", label: "Assess My Website Security" }} secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }} visual="recovery" />
      <ProblemSection eyebrow="The problem" title="Security gaps remain when nobody owns them" copy="Many compromises exploit ordinary failures: outdated software, excessive access, missing backups or incomplete email authentication." problems={problems} opportunity={{ title: "Protection works as an ongoing routine.", body: "A secure baseline, a restore path and clear account ownership are more useful than a one-time scan with no follow-through." }} />
      <SubServices eyebrow="What we deliver" title="The controls a growing site should not skip" copy="The scope is practical and risk-based, with a clear distinction between configuration, monitoring and incident recovery." items={subServices} />
      <CapabilityBand eyebrow="Capabilities" title="Application, edge and account protection" copy="We look across the site and the infrastructure responsible for keeping it available and trusted." tone="off" groups={[{ label: "Website", items: ["Platform updates", "Plugin review", "Admin access", "Server configuration"] }, { label: "Edge", items: ["Cloudflare DNS", "WAF rules", "Bot management", "Origin protection"] }, { label: "Recovery", items: ["Cloud backups", "Backup monitoring", "Restore planning", "Post-change review"] }, { label: "Email", items: ["SPF review", "DKIM setup", "DMARC policy", "Sender inventory"] }]} />
      <ProcessSteps eyebrow="How we work" title="A controlled security improvement process" copy="We confirm ownership and backups before making important changes." steps={processSteps} />
      <UseCases eyebrow="Where it applies" title="Protection for growing digital businesses" copy="Services are shaped to the platform, hosting, team and risk profile." cases={useCases} variant="rows" />
      <Principles eyebrow="Why PeoNode" title="Reduce risk without false certainty" copy="We document the controls and the limits of each one." principles={principles} note="Security findings and remaining risks are reported plainly, with recommended owners and priorities." tone="dark" />
      <ServiceFaq eyebrow="FAQ" title="Questions about website security" copy="On hardening, WAF, backups, DMARC and recovery scope." faqs={faqs} />
      <RelatedLinks title="Related service" links={relatedLinks} />
      <SiblingNav current={path} />
      <ServiceCta title={<>Make security part of the operating system.</>} copy="Share the platform, hosting account and concern. We will identify the baseline checks and the highest-value protection work." primary={{ href: "/contact", label: "Request a Security Review" }} />
    </main><Footer />
  </>
);
export default Page;
