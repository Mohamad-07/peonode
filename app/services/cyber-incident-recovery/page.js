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
  SiFacebook,
  SiGoogle,
  SiGooglesearchconsole,
  SiInstagram,
  SiLinkedin,
  SiMeta,
  SiTiktok,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Cyber Incident Recovery Services — Websites, Accounts & Email",
  description:
    "Recovery services for hacked websites, compromised social media accounts and business email takeovers: containment, malware cleanup, access restoration, Google warning removal and post-incident hardening.",
  path: "/services/cyber-incident-recovery",
  keywords: [
    "cyber incident recovery services",
    "website hack recovery service",
    "hacked website recovery",
    "malware removal services",
    "hacked social media account recovery",
    "social media account recovery services",
    "business email compromise recovery",
    "hacked account recovery service",
    "Google Safe Browsing removal service",
    "SEO spam removal services",
    "Google Business Profile recovery services",
    "cyber recovery services Pakistan",
  ],
});

const path = "/services/cyber-incident-recovery";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Cyber Incident Recovery" },
];

const problems = [
  {
    title: "Someone else has the keys",
    body: "A login still works for a person who should not have one — a former contractor, an unknown admin, a session you cannot account for — and you find out when something changes.",
  },
  {
    title: "The site is serving content you never published",
    body: "Injected pages, redirects to unfamiliar domains, defacement, or new administrator accounts appearing in a system you thought you controlled.",
  },
  {
    title: "Google is warning people away",
    body: "\"This site may be hacked\" or \"Deceptive site ahead\" sits next to your name in search results — clicks stop before your ranking even matters.",
  },
  {
    title: "It happened before — and came back",
    body: "A previous cleanup closed the symptoms: files removed, site back online, entry point never found. The same attack walked in the same door weeks later.",
  },
];

const comparisonRows = [
  [
    "Website compromise",
    "Defacement, injected pages, redirects, rogue admin users",
    "Rankings, revenue, visitor trust",
    "Isolate the site and preserve what the attacker touched",
  ],
  [
    "Social account takeover",
    "Unknown logins, changed handles or bios, ad spend you did not approve",
    "Audience, ad budget, years of content",
    "Evict sessions and reclaim the recovery details they changed",
  ],
  [
    "Email compromise (BEC)",
    "Hidden forwarding rules, alerts silently deleted, replies sent as you",
    "Payments, supplier trust, customer data",
    "Revoke tokens and sessions, then verify the mailbox end to end",
  ],
  [
    "Search warning",
    "\"This site may be hacked\" or a malware warning beside your results",
    "All organic traffic from Google",
    "Clean every trace first — request review only once verifiably clean",
  ],
  [
    "Profile or domain lockout",
    "Business profile edited or claimed by someone else; registrar emails changed",
    "Maps presence, years of reviews, domain control",
    "Prove ownership through the platform's claim process",
  ],
];

const subServices = [
  {
    index: "01",
    title: "Website Hack Recovery & Malware Cleanup",
    tagline: "Contain the attack, remove every foothold, restore a clean site.",
    what: "A compromised site is still a live environment: malware in files and database tables, backdoors that survive a reinstall, rogue administrator accounts and spam pages injected for someone else's rankings. Cleaning what is visible without finding the entry point guarantees a second incident.",
    work: "We isolate the site and preserve a working copy as evidence, remove malicious code and database injections, delete rogue users, sessions and created accounts, restore clean files or a verified backup where needed, check the site page by page, then patch or flag the vulnerability the attacker used to get in.",
    deliverables: [
      "Containment with a preserved copy for evidence",
      "Malware, backdoor and database injection removal",
      "Rogue account, session and created-file cleanup",
      "Verified clean state with the entry point closed or flagged",
    ],
    fit: "Businesses whose site is defaced, redirecting, flagged by Google — or has been cleaned before and infected again.",
  },
  {
    index: "02",
    title: "Hacked Social Media Account Recovery",
    tagline: "Regain control of Instagram, Facebook, LinkedIn, TikTok, X and YouTube.",
    what: "When a social account is taken, the attacker inherits the audience: posts, direct messages, ad accounts and the trust built over years. Recovery means proving ownership to the platform, evicting every session the attacker still holds, and restoring the recovery methods they changed on the way out.",
    work: "We document the account and its legitimate access history, work through the platform's ownership and recovery flows — including Meta Business Manager where ad assets are involved — remove unauthorized users, sessions and connected apps the moment access returns, and reset recovery email, password and two-factor before handing control back.",
    deliverables: [
      "Ownership evidence packaged the way platforms require",
      "Unauthorized users, sessions and connected apps removed",
      "Recovery methods, password and 2FA reset",
      "Handover with a secured-access checklist",
    ],
    fit: "Founders, creators and teams locked out of a business account — especially where ad accounts or a connected agency are involved.",
  },
  {
    index: "03",
    title: "Business Email & Account Takeover Recovery",
    tagline: "Stop the attacker reading — and replying as — your company.",
    what: "Business email compromise is quiet: forwarding rules that copy an attacker, rules that delete the alerts, tokens that survive password resets, and replies that look like they come from you. The damage usually surfaces later as a wrong payment or a supplier who followed the wrong instruction.",
    work: "We assess the mailbox and tenant for attacker persistence — rules, delegates, connected apps, tokens, active sessions — and remove it, verify the mailbox is clean and back in its owner's hands, check SPF, DKIM and DMARC records, and where money or data moved, document a written timeline for your finance team, insurer or counsel.",
    deliverables: [
      "Persistence removed: rules, delegates, tokens, sessions",
      "Mailbox verified clean and returned to its owner",
      "Authentication records checked (SPF, DKIM, DMARC)",
      "Written timeline of what was accessed or sent",
    ],
    fit: "Teams on Google Workspace or Microsoft 365 after a phishing-driven takeover, a wrong payment, or supplier invoice fraud.",
  },
  {
    index: "04",
    title: "Google Safe Browsing & Search Warning Removal",
    tagline: "Off the danger list — and kept off.",
    what: "A warning next to your name in Google stops clicks before your ranking matters. Google keeps flagging until the injected content is gone and a review passes — and requesting that review on a still-infected site fails, burning the attempt while the warning stays up.",
    work: "We remove every injected page, redirect and doorway file, confirm the cleanup through Search Console's security issues report, request Google's review only once the site is verifiably clean, and monitor afterwards — because a site whose entry point stayed open gets re-listed within days.",
    deliverables: [
      "Injected, spam and doorway content removed",
      "Search Console security issues resolved",
      "Review requested at the right time, not too early",
      "Re-flag monitoring after the warning comes off",
    ],
    fit: "Any site carrying a Google security warning — usually the last stage of a hack and the first thing your visitors see.",
  },
  {
    index: "05",
    title: "Google Business Profile & Domain Access Recovery",
    tagline: "Reclaim the assets customers actually use to find you.",
    what: "Profiles, domains and ad accounts get locked the same way personal accounts do: a changed recovery email, a former team member who never handed access over, an ownership request nobody saw. These assets carry years of reviews and ranking — starting over is the expensive option.",
    work: "We prove ownership through each platform's claim and ownership-request flows, escalate hijacked profiles and registrar changes through the proper channels with documentation, map who can still access what, and once control is back, separate personal logins from business assets so the same door cannot open twice.",
    deliverables: [
      "Ownership and claim process handled end to end",
      "Registrar and platform escalations documented",
      "Access map: who can touch what, written down",
      "Personal and business credentials separated",
    ],
    fit: "Businesses locked out of a Google Business Profile, domain registrar or Meta ad account — often right after a staff or agency change.",
  },
  {
    index: "06",
    title: "Post-Incident Hardening & Monitoring",
    tagline: "Close the route in, not just the symptom.",
    what: "Most re-hacks are the same attack repeated: an unpatched plugin, a password reused from the incident, a backup nobody has ever tested, an admin account created during the panic and forgotten. Recovery without hardening is a pause, not a fix.",
    work: "We patch and update the stack, enforce unique credentials and two-factor everywhere that matters, prune user access to what each person actually needs, restore and test backups, remove any account or key created during the incident, and leave monitoring in place so the next unexpected change is noticed in minutes rather than months.",
    deliverables: [
      "Patch and update pass across site and platform",
      "MFA enforced and credentials reset across accounts",
      "Access audit with backups restored and tested",
      "Monitoring and alerting running after handover",
    ],
    fit: "Every recovery engagement ends here — also available standalone for sites cleaned by someone else.",
  },
];

const processSteps = [
  {
    title: "Contain",
    body: "Stop the bleeding: isolate the site, revoke live sessions, and preserve what the attacker touched as evidence.",
  },
  {
    title: "Assess",
    body: "Establish scope — files, accounts, mailboxes, ad assets — and what is still under someone else's control.",
  },
  {
    title: "Restore",
    body: "Bring back a clean, working state: files, accounts and mailboxes returned to the people who own them.",
  },
  {
    title: "Verify",
    body: "Prove it: scans, logins, blacklists and forwarding rules tested. Nothing is called clean because it looks clean.",
  },
  {
    title: "Harden",
    body: "Close the entry point, reset credentials, and leave monitoring watching for the next attempt.",
  },
];

const useCases = [
  {
    title: "E-commerce stores",
    body: "A store serving malware to shoppers — carts, payment flows and rankings all at stake, so containment comes before anything else.",
  },
  {
    title: "Sites flagged by Google",
    body: "A security warning in search results that nobody clicks past — cleaned, verified and taken through Google's review.",
  },
  {
    title: "Founders and creators locked out",
    body: "Personal-brand accounts where the audience, ad history and years of posts are held hostage by an attacker.",
  },
  {
    title: "Finance teams after email fraud",
    body: "A wrong payment or spoofed supplier instruction — mailbox secured, persistence removed, timeline documented.",
  },
  {
    title: "Agencies inheriting incidents",
    body: "Client sites and profiles compromised between handovers — scoped, recovered and handed back with documentation.",
  },
  {
    title: "Re-hack after a cleanup",
    body: "Cleaned once, infected again — this time the entry point gets found, closed and monitored.",
  },
];

const principles = [
  {
    title: "Contain before cleanup",
    body: "Removing malware while the attacker still holds a live session is tidying a room while they keep walking in. Footholds go first — always.",
  },
  {
    title: "Evidence before deletion",
    body: "What the attacker touched is how you learn they got in. We preserve and document before we remove, because the entry point matters more than the symptom.",
  },
  {
    title: "Verified, not assumed",
    body: "Clean means tested: scans, logins, blacklists and mailbox rules checked after the work. If we cannot verify it, we do not call it done.",
  },
  {
    title: "Honest about limits",
    body: "Platform recoveries follow platform rules, and some data cannot come back. We say what is likely, what is possible and what is outside anyone's control before work starts — never after.",
  },
];

const faqs = [
  {
    q: "How do I know my website has been hacked?",
    a: "Common signs: content you did not publish, redirects to unfamiliar sites, new administrator accounts, a Google warning beside your results, or your host contacting you about outbound spam. Some infections show nothing at all — if you suspect one, an assessment answers it either way.",
  },
  {
    q: "How long does website recovery take?",
    a: "It depends on the size of the site, how much was touched, and whether verified clean backups exist. We scope the work after a first assessment instead of quoting a fixed time before seeing the damage — a contained cleanup moves quickly; a re-infection with the entry point still open does not.",
  },
  {
    q: "Can you guarantee getting a hacked social media account back?",
    a: "No one honestly can — the recovery decision belongs to the platform. What we do is build the strongest possible case: documented ownership, evidence in the format the platform expects, its proper recovery flows, and every unauthorized session removed the moment access returns. We tell you what is likely before you commit.",
  },
  {
    q: "Our site shows \"This site may be hacked\" in Google — can you remove it?",
    a: "Yes, in the right order: remove every trace of the injected content, fix the way it got in, verify the cleanup in Search Console, and only then request Google's review. Requesting a review on a site that is still infected fails and delays the warning coming off.",
  },
  {
    q: "What happens during a business email compromise?",
    a: "Attackers who reach a mailbox usually build persistence first — forwarding rules, delegates, tokens that survive password resets — then watch for payment and invoice conversations. Recovery removes that persistence, verifies the mailbox, checks your authentication records, and documents the timeline of what was accessed.",
  },
  {
    q: "What does incident recovery cost?",
    a: "It follows scope: how many systems, accounts and assets are affected, and how much restoration the damage requires. We assess first and price the work in writing — emergency containment and full recovery are quoted separately so you can decide what happens now and what happens next.",
  },
  {
    q: "Do you work with businesses in Pakistan and internationally?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Incident work runs remotely in English with written documentation throughout.",
  },
];

const relatedLinks = [
  {
    href: "/services/ai-seo",
    label: "AI SEO & Search Visibility",
    note: "The other half of warning removal — rebuilding search presence once the hacked content is gone.",
  },
  {
    href: "/free-tools/privacy-audit",
    label: "Privacy Exposure Audit",
    note: "See what your site exposes about its visitors — a sensible check before and after hardening.",
  },
  {
    href: "/free-tools/dns-propagation",
    label: "DNS Propagation Checker",
    note: "Confirm your domain still resolves where it should — the first check when access or hosting is in doubt.",
  },
];

const CyberIncidentRecoveryPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="Cyber Incident Recovery Services"
        description="Recovery services for hacked websites, compromised social media accounts and business email takeovers: containment, malware cleanup, access restoration, Google warning removal and post-incident hardening."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="Cyber Incident Recovery"
          title={
            <>
              Take Back Control After a Breach With{" "}
              <span className="text-brand-red">Verified Website, Account &amp; Email Recovery</span>
            </>
          }
          description="Hacked website recovery, social media and business email account restoration, Google warning removal and post-incident hardening — scoped from evidence and verified before we call it done."
          breadcrumbs={breadcrumbs}
          topics={[
            "Website Hack Recovery",
            "Social Media Account Recovery",
            "Business Email Recovery",
            "Google Warning Removal",
            "Post-Incident Hardening",
          ]}
          primaryCta={{ href: "/contact", label: "Report an Incident" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="recovery"
        />

        <ProblemSection
          eyebrow="The problem"
          title="When someone else has the keys"
          copy="Incidents start quietly — a login that still works for the wrong person, a file that changed overnight, a warning nobody noticed until the traffic dropped."
          problems={problems}
          opportunity={{
            title: "Recovery is a response, not a wipe.",
            body: "Done properly, an incident returns control, removes every foothold the attacker left behind, and closes the route they used in — so the event becomes a documented, fixable problem instead of something that repeats next quarter.",
          }}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <div className="max-w-3xl">
              <span className="eyebrow">The recovery stack</span>
              <h2 className="section-title mt-4">
                Five incidents, five different first moves
              </h2>
              <p className="section-copy mt-4">
                Mixing these up is how a cleanup becomes a re-infection — each
                incident has its own evidence, its own owners and its own
                definition of done.
              </p>
            </div>
            <div className="mt-10">
              <ComparisonTable
                caption="What each incident needs first"
                columns={[
                  "Incident",
                  "What it looks like",
                  "What's at risk",
                  "First move",
                ]}
                rows={comparisonRows}
                note="Most incidents arrive as a mix — a compromised login becomes a spam injection becomes a Google warning. We scope the whole blast radius before cleaning any of it."
              />
            </div>
          </div>
        </section>

        <SubServices
          eyebrow="What we deliver"
          title="Six recovery services, in the order incidents unfold"
          copy="Containment before cleanup, restoration before hardening — every engagement follows the same evidence-led sequence."
          items={subServices}
        />

        <CapabilityBand
          eyebrow="Capabilities"
          title="Where we work during a recovery"
          copy="Servers, platforms and account systems your business owns — accessed with your authorization and documented as we go."
          tone="dark"
          logos={[
            { name: "WhatsApp", Icon: SiWhatsapp },
            { name: "Facebook", Icon: SiFacebook },
            { name: "Instagram", Icon: SiInstagram },
            { name: "LinkedIn", Icon: SiLinkedin },
            { name: "X", Icon: SiX },
            { name: "YouTube", Icon: SiYoutube },
            { name: "TikTok", Icon: SiTiktok },
            { name: "Meta", Icon: SiMeta },
            { name: "Google", Icon: SiGoogle },
            { name: "Search Console", Icon: SiGooglesearchconsole },
          ]}
          groups={[
            {
              label: "Websites",
              items: [
                "WordPress, Joomla and custom site cleanup",
                "File and database integrity checks",
                "Backdoor and rogue admin removal",
                "Backup restoration and patching",
              ],
            },
            {
              label: "Accounts & identity",
              items: [
                "Instagram, Facebook, LinkedIn, TikTok, X and YouTube",
                "Meta Business and ad account access",
                "Session and connected-app eviction",
                "Recovery methods and 2FA reset",
              ],
            },
            {
              label: "Email & collaboration",
              items: [
                "Google Workspace and Microsoft 365",
                "Mailbox rules, delegates and token audit",
                "Phishing persistence removal",
                "SPF, DKIM and DMARC verification",
              ],
            },
            {
              label: "Search & reputation",
              items: [
                "Google Search Console security issues",
                "Safe Browsing warning removal",
                "Injected and doorway page cleanup",
                "Re-flag monitoring after review",
              ],
            },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="From first call to assets you can trust again"
          copy="Every stage produces something you can review — the next stage does not start until the previous one is verified."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Incidents we recover"
          copy="If a customer or a platform can tell something is wrong, it belongs here."
          cases={useCases}
          variant="rows"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we run a recovery"
          copy="An incident is stressful enough without surprises. These rules keep the work evidence-led and the communication plain."
          principles={principles}
          note="Every engagement starts with a scope and ends with a written record: what happened, what we changed, what was recovered, and what to watch next."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions about incident recovery"
          copy="On timelines, platform rules, warning removal and how scope is priced."
          faqs={faqs}
        />

        <RelatedLinks title="Related reading" links={relatedLinks} />

        <SiblingNav current={path} />

        <ServiceCta
          title={<>Tell us what happened. We will tell you what it takes.</>}
          copy="Send the details — what you saw, what you can still access, and which platforms are involved. We come back with what has been touched, what can be recovered, and the order we would do it in."
          primary={{ href: "/contact", label: "Report an Incident" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default CyberIncidentRecoveryPage;
