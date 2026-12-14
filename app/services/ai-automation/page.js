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
  SiMake,
  SiN8N,
  SiOpenai,
  SiWhatsapp,
  SiZapier,
} from "react-icons/si";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Automation Services — Agents, Chatbots & Workflows",
  description:
    "AI automation services: AI agent development, AI chatbot development, WhatsApp automation, voice AI and workflow automation, built and maintained by PeoNode.",
  path: "/services/ai-automation",
  keywords: [
    "AI automation services",
    "AI automation agency",
    "AI agent development",
    "AI chatbot development",
    "WhatsApp automation services",
    "workflow automation services",
    "voice AI development",
    "business process automation",
    "AI automation company Pakistan",
    "AI automation agency USA",
  ],
});

const path = "/services/ai-automation";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "AI & Automation" },
];

const problems = [
  {
    title: "Repetitive manual entry",
    body: "Copying data between forms, spreadsheets and CRMs, updating the same records by hand, and rebuilding reports that could assemble themselves.",
  },
  {
    title: "Slow responses lose leads",
    body: "Enquiries that arrive after hours or during a busy period wait hours for a reply — and most buyers move on before a second follow-up happens.",
  },
  {
    title: "Qualified leads look like unqualified ones",
    body: "Sales staff spend the first call discovering budget, location or urgency because nothing asked those questions before the call was booked.",
  },
  {
    title: "Disconnected tools",
    body: "CRM, WhatsApp, inbox and spreadsheets each hold part of the picture, and nobody sees all of it without manual reconciliation.",
  },
];

const subServices = [
  {
    index: "01",
    title: "AI Agent Development",
    tagline: "Software that takes a task end to end, with judgment and guardrails.",
    what: "An AI agent goes beyond answering: it reads context from your systems, decides what to do next and completes multi-step work — looking up an order, drafting a reply, updating a record, preparing a handover. It exists for work that needs interpretation rather than a scripted response.",
    work: "We define the task and its boundaries, connect the agent to the systems it needs (CRM, helpdesk, internal tools, APIs), ground it in your own business knowledge, and add approval steps for anything sensitive. Every action is logged, so behaviour can be reviewed and corrected instead of taken on trust.",
    deliverables: [
      "Scoped agent design: tasks, inputs, decision rules and hard limits",
      "Integration with your CRM, helpdesk or internal tools",
      "Testing against real scenarios before anything goes live",
      "Run logs and a handover session for your team",
    ],
    fit: "Businesses with repeatable knowledge work — lead triage, booking and order enquiries, internal research and drafting — where a person currently performs the same steps many times a day.",
  },
  {
    index: "02",
    title: "AI Chatbot Development",
    tagline: "Consistent answers to common questions, on your website.",
    what: "A chatbot handles a defined conversation: answering frequent questions, capturing contact details, and routing a visitor to the right person. It does not take open-ended actions — which makes it predictable, and the right choice when the job is answering rather than doing.",
    work: "We design the conversation around what customers actually ask, ground answers in your own content — services, pricing, policies — set handover rules so a person receives the context, and test the flows before launch. When your information changes, the bot is updated with it.",
    deliverables: [
      "Conversation design built from real customer questions",
      "Answers grounded in your own content and policies",
      "Human handover rules with conversation context attached",
      "Reporting on conversations, deflection and handovers",
    ],
    fit: "Sites with steady inbound questions — service businesses, e-commerce, education and SaaS — where the same answers are typed repeatedly and response speed decides whether the enquiry stays warm.",
  },
  {
    index: "03",
    title: "WhatsApp Automation",
    tagline: "The channel your customers already use, answered at any hour.",
    what: "In Pakistan and many other markets, WhatsApp is where customers actually ask. The constraint is capacity: a small team cannot answer every message instantly, and replies that wait until tomorrow cost enquiries that close today.",
    work: "We build on the WhatsApp Business Platform using approved message templates and conversational flows — answering common questions, qualifying enquiries, booking slots and writing each conversation into your CRM. Everything follows platform rules, and a person can take over any thread at any point.",
    deliverables: [
      "Business Platform setup with approved template messages",
      "Qualification and booking flows",
      "CRM or sheet logging of every conversation",
      "Escalation rules so a person takes over when needed",
    ],
    fit: "Any business already answering customers on WhatsApp — retail, clinics, education, real estate, local services — that loses time to repetitive first responses.",
  },
  {
    index: "04",
    title: "Voice AI Solutions",
    tagline: "Calls answered when nobody can pick up.",
    what: "Voice AI handles inbound calls with a natural conversation: answering common questions, checking availability, booking appointments and taking messages. It covers the calls that arrive when lines are busy or the office is closed — not every call, and never the ones that need a person.",
    work: "We script the call flows, connect them to your calendar or booking system, define exactly when a call transfers to a human, and test against real call scenarios before go-live. Outcomes are logged so you can see what the assistant handled and what it escalated.",
    deliverables: [
      "Call flow scripts and escalation rules",
      "Calendar or booking system integration",
      "Transfer-to-human handling with context preserved",
      "Call outcome logs for ongoing review",
    ],
    fit: "Appointment-driven businesses and high call-volume teams where missed or abandoned calls translate directly into missed bookings.",
  },
  {
    index: "05",
    title: "Workflow Automation",
    tagline: "Connected systems that update themselves.",
    what: "Workflow automation moves data and triggers between the tools you already use: a form submission that creates a CRM record, notifies the team, adds a row to a report and schedules a follow-up. It removes the manual steps that keep information stuck between applications.",
    work: "We map the current process step by step, rebuild it as an automated flow with error handling and failure alerts, run it alongside the manual process until it proves itself, then switch over. We build on n8n, Make and Zapier — or custom code where the workflow demands it.",
    deliverables: [
      "Documented current process and automated future flow",
      "Workflow with error handling and failure alerts",
      "Parallel run before cutover",
      "Handover documentation and team training",
    ],
    fit: "Teams that live across several tools — CRM, forms, spreadsheets, invoicing, messaging — and lose hours each week to copying, chasing and reconciling between them.",
  },
];

const comparisonRows = [
  [
    "AI agent",
    "Reads context, decides and completes multi-step tasks",
    "Work that needs interpretation across systems",
    "Needs guardrails, logging and human review",
  ],
  [
    "Chatbot",
    "Answers defined questions and captures details",
    "Frequent, predictable customer questions",
    "Only as good as the content behind it",
  ],
  [
    "Workflow automation",
    "Moves data and triggers steps between apps",
    "Repeatable, rules-based processes",
    "Cannot handle ambiguity",
  ],
  [
    "Voice AI",
    "Holds conversations on inbound phone calls",
    "Bookings, FAQs and after-hours calls",
    "Complex calls still need a person",
  ],
];

const processSteps = [
  {
    title: "Map the work",
    body: "Document the real process — steps, systems, exceptions and who touches it — before anything is automated.",
  },
  {
    title: "Choose the approach",
    body: "Decide where rules suffice, where a model adds judgment, and where a person stays in the loop.",
  },
  {
    title: "Build and connect",
    body: "Implement flows and integrations with logging, alerts and failure handling from day one.",
  },
  {
    title: "Test and launch",
    body: "Run against real scenarios and a parallel manual process until behaviour is predictable.",
  },
  {
    title: "Monitor and refine",
    body: "Watch runs, fix what breaks, and widen scope only after accuracy is proven.",
  },
];

const useCases = [
  {
    title: "E-commerce",
    body: "Order status answers, abandoned-cart follow-ups and inventory queries handled on WhatsApp before they reach a support inbox.",
  },
  {
    title: "Local service businesses",
    body: "After-hours enquiries answered, appointments booked and no-show reminders sent without anyone watching the phone.",
  },
  {
    title: "SaaS companies",
    body: "Onboarding questions triaged, trial users routed by intent, and repetitive support tickets answered from your own documentation.",
  },
  {
    title: "Professional services",
    body: "Lead qualification that collects scope, budget and timing before a consultant spends time on the first call.",
  },
  {
    title: "Agencies",
    body: "Client status updates, reporting assembly and internal approvals moved off spreadsheets and into scheduled flows.",
  },
  {
    title: "Startups",
    body: "Small teams using automation as capacity — covering first response and data hygiene while founders sell and build.",
  },
];

const principles = [
  {
    title: "Automate the process, not the buzzword",
    body: "We start from the task, its frequency and its exceptions. Some jobs genuinely need a model; many need a rule, and we say which is which.",
  },
  {
    title: "You own the accounts and the data",
    body: "Automations run in your accounts on your subscriptions, with documentation handed over — no dependency on a black box we control.",
  },
  {
    title: "People stay in the loop where it matters",
    body: "Sensitive steps carry approval gates and full logs. Autonomy is earned with proven accuracy, never assumed at launch.",
  },
  {
    title: "Measured before it is trusted",
    body: "Every automation starts narrow and is compared against how the team does the work today before it takes on more.",
  },
];

const faqs = [
  {
    q: "What is the difference between an AI agent and a chatbot?",
    a: "A chatbot answers questions within a defined conversation and captures details. An AI agent reads context from your systems and completes multi-step tasks — looking something up, deciding what comes next and acting. Agents need guardrails and logging; chatbots need accurate content behind them.",
  },
  {
    q: "Which process should we automate first?",
    a: "Start with work that is frequent, rule-shaped and low-risk: lead follow-up, status updates, common answers. It is easy to compare against how the team does it today, which shows whether the automation is working before you expand it.",
  },
  {
    q: "Do we need to replace our current tools?",
    a: "Usually not. Most automations connect the tools you already use through their APIs or an automation platform such as n8n, Make or Zapier. If a tool genuinely blocks progress, we show you the options and the trade-offs before anything is built.",
  },
  {
    q: "How long does an automation project take?",
    a: "It depends on the number of integrations, how clear the process is today and how much testing the work requires. We scope projects in phases — the first automation is deliberately small — and give you a timeline with the proposal rather than a generic figure.",
  },
  {
    q: "What does automation cost?",
    a: "Pricing depends on scope: how many systems are connected, how much judgment the automation must exercise, and what testing and maintenance are required. Platform subscription costs stay separate and in your own accounts. We quote after a short discovery, per project or per retained scope.",
  },
  {
    q: "What happens when an automation gets something wrong?",
    a: "Every run is logged, failures raise alerts, and sensitive actions wait for approval. When something goes wrong you can see exactly where and correct it — these systems are built to be inspectable, not opaque.",
  },
  {
    q: "Do you work with businesses outside Pakistan?",
    a: "Yes. PeoNode is based in Rawalpindi and works with businesses across Pakistan as well as internationally, including the United States, United Kingdom and UAE. Projects run remotely in English with written documentation throughout.",
  },
];

const relatedLinks = [
  {
    href: "/blogs/best-ai-website-builders",
    label: "AI website builders, compared",
    note: "Our hands-on look at what current AI site-building tools can and cannot do.",
  },
  {
    href: "/about",
    label: "About PeoNode",
    note: "Who does the work, and how our team approaches research and delivery.",
  },
  {
    href: "/free-tools/hosting-recommender",
    label: "AI Hosting Recommender",
    note: "A practical example of AI-assisted guidance we built for our own audience.",
  },
];

const AiAutomationPage = () => {
  return (
    <>
      <ServiceSchema
        path={path}
        name="AI & Automation Solutions"
        description="AI automation services covering AI agent development, AI chatbot development, WhatsApp automation, voice AI and workflow automation for businesses in Pakistan and international markets."
        breadcrumbs={breadcrumbs}
        faqs={faqs}
      />

      <Header />
      <main>
        <ServiceHero
          eyebrow="AI & Automation"
          title={
            <>
              AI &amp; Automation Solutions for{" "}
              <span className="text-brand-red">Smarter Business Operations</span>
            </>
          }
          description="We design, build and run automations that take repetitive work off your team — AI agents that qualify leads, chatbots that answer customers, WhatsApp flows, voice AI and connected workflows. Based in Pakistan, working with businesses internationally."
          breadcrumbs={breadcrumbs}
          topics={[
            "AI Agent Development",
            "AI Chatbot Development",
            "WhatsApp Automation",
            "Voice AI Solutions",
            "Workflow Automation",
          ]}
          primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
          secondaryCta={{ href: "#what-we-deliver", label: "See what we deliver" }}
          visual="workflow"
        />

        <ProblemSection
          eyebrow="The problem"
          title="Where the day actually goes"
          copy="Automation opportunities are rarely exotic. They are the same small tasks, repeated daily, that consume attention, delay every response and quietly cap what a small team can handle."
          problems={problems}
          opportunity={{
            title: "Start where the work is frequent and predictable.",
            body: "The best first automation is usually high-volume, rule-shaped and low-risk — lead follow-up, status updates, common answers — so it can be measured against today's process before it is trusted with anything sensitive.",
          }}
        />

        <SubServices
          eyebrow="What we deliver"
          title="Five ways we remove repetitive work"
          copy="Each service solves a different kind of problem. Most engagements combine two of them — a workflow that moves the data, with an agent or bot where judgment is needed."
          items={subServices}
        />

        <section className="section border-t border-brand-line bg-brand-off">
          <div className="shell">
            <ComparisonTable
              caption="Choose the right approach"
              columns={["Approach", "What it does", "Best suited to", "Limit to know"]}
              rows={comparisonRows}
              note="Choosing the wrong approach is the most common reason automation projects disappoint — the tool gets picked before the task is understood."
            />
          </div>
        </section>

        <CapabilityBand
          eyebrow="Platforms & tooling"
          title="Built on tools you can own and audit"
          copy="We work with established AI and automation platforms — and with plain APIs when that is the better answer. The accounts, the data and the documentation stay with you."
          tone="dark"
          logos={[
            { name: "OpenAI", Icon: SiOpenai },
            { name: "n8n", Icon: SiN8N },
            { name: "Make", Icon: SiMake },
            { name: "Zapier", Icon: SiZapier },
            { name: "WhatsApp Business", Icon: SiWhatsapp },
          ]}
        />

        <ProcessSteps
          eyebrow="How we work"
          title="A deliberate path from manual to automated"
          copy="No automation goes live on faith. Each stage produces something you can review before the next one begins."
          steps={processSteps}
        />

        <UseCases
          eyebrow="Where it applies"
          title="Industries and teams we build for"
          copy="The pattern is the same wherever a person repeats the same steps many times a day."
          cases={useCases}
          variant="grid"
        />

        <Principles
          eyebrow="Why PeoNode"
          title="How we think about automation"
          copy="Automation is a tool for removing friction, not a slogan. Our working principles keep projects honest."
          principles={principles}
          note="We do not claim that AI replaces human teams. The goal is to remove repetitive steps so people spend their time on judgment, relationships and exceptions — and every automation we build is designed to be reviewed by a person."
        />

        <ServiceFaq
          eyebrow="FAQ"
          title="Questions businesses ask before automating"
          copy="Straight answers on scope, tools, timing and cost."
          faqs={faqs}
        />

        <RelatedLinks
          title="Related reading"
          links={relatedLinks}
        />

        <SiblingNav current={path} />

        <ServiceCta
          title={
            <>
              Tell us which process is eating your team&apos;s time.
            </>
          }
          copy="Send the workflow, the tools involved and what a person does today. We will come back with what can be automated, what should stay human, and what each phase involves."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
        />
      </main>
      <Footer />
    </>
  );
};

export default AiAutomationPage;
