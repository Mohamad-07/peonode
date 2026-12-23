import { ArrowDown, ArrowRight, Search } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from "react-icons/si";

/**
 * Category-specific hero diagrams for the service pages.
 *
 * Built from HTML/CSS (not SVG text) so every label stays crisp, selectable
 * and readable at mobile widths. All visuals are illustrative framing for
 * the copy next to them — they contain no metrics or performance claims.
 */

const Panel = ({ caption, note, children }) => (
  <figure className="rounded-2xl border border-brand-line bg-brand-off p-5 sm:p-6">
    <figcaption className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gray">
      <span
        className="h-1.5 w-1.5 rounded-full bg-brand-red"
        aria-hidden="true"
      />
      {caption}
    </figcaption>
    <div className="mt-4">{children}</div>
    {note ? (
      <p className="mt-4 border-t border-brand-line pt-3 text-xs leading-relaxed text-brand-gray">
        {note}
      </p>
    ) : null}
  </figure>
);

const Node = ({ children, tone = "light" }) => {
  const tones = {
    light: "border-brand-line bg-white text-brand-ink",
    red: "border-brand-red bg-brand-red text-white",
    muted: "border-dashed border-[#555555]/40 bg-white text-brand-gray",
  };
  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-center text-[13px] font-medium leading-snug ${tones[tone]}`}
    >
      {children}
    </div>
  );
};

const DownArrow = () => (
  <div className="flex justify-center py-1" aria-hidden="true">
    <ArrowDown className="h-4 w-4 text-brand-red" />
  </div>
);

/* ------------------------------------------------------------------ 01 */

const WorkflowVisual = () => (
  <Panel
    caption="AI & Automation"
    note="Automations run in accounts you own, with approval steps where a decision needs a person."
  >
    <Node>Form, WhatsApp or inbox receives a new lead</Node>
    <DownArrow />
    <Node tone="red">AI agent qualifies, drafts and routes the work</Node>
    <div className="flex items-center justify-center gap-2 py-1" aria-hidden="true">
      <ArrowRight className="h-4 w-4 rotate-90 text-brand-red" />
    </div>
    <div className="grid grid-cols-2 gap-2">
      <Node>WhatsApp reply sent in seconds</Node>
      <Node>CRM record updated</Node>
    </div>
    <div className="mt-2">
      <Node tone="muted">Human approval for anything sensitive</Node>
    </div>
  </Panel>
);

/* ------------------------------------------------------------------ 02 */

const budgets = [
  { label: "Search — high-intent queries", width: "w-[46%]" },
  { label: "Social — demand & retargeting", width: "w-[32%]" },
  { label: "Video — reach & consideration", width: "w-[22%]" },
];

const CampaignVisual = () => (
  <Panel
    caption="Performance marketing"
    note="Budget is moved between campaigns as the account data changes — not set once and forgotten."
  >
    <div className="flex items-center gap-2 rounded-xl border border-brand-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-brand-ink">
      <Search className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
      Objective: qualified leads, not clicks
    </div>
    <div className="mt-3 space-y-2.5">
      {budgets.map((item) => (
        <div key={item.label} className="rounded-xl border border-brand-line bg-white p-3">
          <p className="text-[12px] font-medium leading-snug text-brand-ink">
            {item.label}
          </p>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-line"
            aria-hidden="true"
          >
            <div className={`h-full rounded-full bg-brand-red ${item.width}`} />
          </div>
        </div>
      ))}
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
      {["In-market", "Lookalike", "Retargeting", "Job title"].map((chip) => (
        <span
          key={chip}
          className="rounded-full border border-brand-line bg-white px-2.5 py-1 text-[11px] text-brand-gray"
        >
          {chip}
        </span>
      ))}
    </div>
  </Panel>
);

/* ------------------------------------------------------------------ 03 */

const SearchVisual = () => (
  <Panel
    caption="Search visibility"
    note="The same foundation serves ranked results and the answers AI engines cite."
  >
    <div className="flex items-center gap-2.5 rounded-full border border-brand-line bg-white px-4 py-2.5 text-[13px] text-brand-gray">
      <Search className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
      <span className="truncate">how to choose the right software…</span>
    </div>
    <div className="mt-3 space-y-2">
      <div className="rounded-xl border border-brand-line bg-white px-3.5 py-2.5">
        <p className="text-[12px] font-medium text-brand-ink">
          Ranked result — crawlable, well-structured page
        </p>
        <p className="mt-0.5 text-[11px] text-brand-gray">peonode.com › guide</p>
      </div>
      <div className="rounded-xl border-2 border-brand-red bg-white px-3.5 py-2.5">
        <p className="text-[12px] font-semibold text-brand-ink">
          AI answer — cited sources
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5" aria-hidden="true">
          <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[11px] font-medium text-white">
            Your page
          </span>
          <span className="rounded-full bg-brand-off px-2.5 py-0.5 text-[11px] text-brand-gray">
            Other sources
          </span>
        </div>
      </div>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
      {["Structured data", "Topic depth", "Internal links", "Clean HTML"].map(
        (chip) => (
          <span
            key={chip}
            className="rounded-full border border-brand-line bg-white px-2.5 py-1 text-[11px] text-brand-gray"
          >
            {chip}
          </span>
        )
      )}
    </div>
  </Panel>
);

/* ------------------------------------------------------------------ 04 */

const funnelSteps = [
  { label: "Visit", width: "w-full" },
  { label: "Land", width: "w-[84%]" },
  { label: "Engage", width: "w-[62%]" },
  { label: "Convert", width: "w-[40%]" },
];

const JourneyVisual = () => (
  <Panel
    caption="Conversion paths"
    note="Each step is measured, then improved — friction removed before more traffic is bought."
  >
    <div className="space-y-2">
      {funnelSteps.map((step, index) => (
        <div
          key={step.label}
          className={`flex h-9 items-center rounded-lg px-3 text-[12px] font-semibold ${
            index === funnelSteps.length - 1
              ? "bg-brand-red text-white"
              : "border border-brand-line bg-white text-brand-ink"
          } ${step.width}`}
        >
          {step.label}
        </div>
      ))}
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <div className="rounded-xl border border-brand-line bg-white px-3 py-2 text-[11px] leading-snug text-brand-gray">
        <span className="font-semibold text-brand-ink">Keep</span> — one clear
        CTA per screen
      </div>
      <div className="rounded-xl border border-dashed border-[#555555]/40 bg-white px-3 py-2 text-[11px] leading-snug text-brand-gray">
        <span className="font-semibold text-brand-ink">Fix</span> — forms that
        ask too much
      </div>
    </div>
  </Panel>
);

/* ------------------------------------------------------------------ 05 */

const swatches = [
  { color: "bg-brand-red", hex: "#E50914" },
  { color: "bg-brand-ink", hex: "#141414" },
  { color: "bg-brand-gray", hex: "#555555" },
  { color: "bg-brand-line", hex: "#E5E5E5" },
];

const IdentityVisual = () => (
  <Panel
    caption="Visual identity"
    note="One system — logo, type, colour and layout rules — applied consistently everywhere."
  >
    <div className="grid grid-cols-2 gap-3">
      <div className="flex items-center justify-center rounded-xl border border-brand-line bg-white py-5">
        <span className="font-display text-5xl italic leading-none text-brand-ink">
          Aa
        </span>
      </div>
      <div className="flex items-center justify-center rounded-xl border border-brand-line bg-white py-5">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-ink text-lg font-bold text-white"
          aria-hidden="true"
        >
          P<span className="text-brand-red">.</span>
        </span>
      </div>
    </div>
    <div className="mt-3 rounded-xl border border-brand-line bg-white p-3">
      <div className="flex gap-2">
        {swatches.map((swatch) => (
          <div key={swatch.hex} className="flex-1">
            <div className={`h-7 rounded-md ${swatch.color}`} aria-hidden="true" />
            <p className="mt-1 text-center text-[10px] tracking-tight text-brand-gray">
              {swatch.hex}
            </p>
          </div>
        ))}
      </div>
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
      {["Type scale", "Grid", "Components"].map((item) => (
        <div
          key={item}
          className="rounded-lg border border-brand-line bg-white px-2 py-1.5 text-center text-[11px] text-brand-gray"
        >
          {item}
        </div>
      ))}
    </div>
  </Panel>
);

/* ------------------------------------------------------------------ 06 */

const pipeline = [
  { label: "Website", note: "events fire" },
  { label: "Google Tag Manager", note: "tags managed" },
  { label: "Google Analytics 4", note: "sessions & conversions" },
  { label: "Reporting dashboard", note: "one readable view" },
];

const MeasurementVisual = () => (
  <Panel
    caption="Measurement path"
    note="Every number in your reports traces back to an event someone can verify."
  >
    <ol className="space-y-2">
      {pipeline.map((step, index) => (
        <li key={step.label} className="flex items-center gap-3">
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
              index === pipeline.length - 1
                ? "bg-brand-red text-white"
                : "border border-brand-line bg-white text-brand-gray"
            }`}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span className="flex-1 rounded-xl border border-brand-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-brand-ink">
            {step.label}
            <span className="ml-2 text-[11px] font-normal text-brand-gray">
              {step.note}
            </span>
          </span>
        </li>
      ))}
    </ol>
  </Panel>
);

/* ------------------------------------------------------------------ 07 */

const recoveryPlatforms = [
  { name: "WhatsApp", Icon: SiWhatsapp },
  { name: "Facebook", Icon: SiFacebook },
  { name: "Instagram", Icon: SiInstagram },
  { name: "LinkedIn", Icon: SiLinkedin },
  { name: "X", Icon: SiX },
  { name: "YouTube", Icon: SiYoutube },
];

const RecoveryVisual = () => (
  <Panel
    caption="Cyber incident recovery"
    note="Recovery runs in accounts you own, with a written record of every change."
  >
    <Node tone="red">Incident reported — site flagged or account locked</Node>
    <DownArrow />
    <Node>Contained: sessions revoked, site isolated</Node>
    <div
      className="flex items-center justify-center gap-2 py-1"
      aria-hidden="true"
    >
      <ArrowRight className="h-4 w-4 rotate-90 text-brand-red" />
    </div>
    <div className="grid grid-cols-2 gap-2">
      <Node>Malware removed, access reclaimed</Node>
      <Node>Google warning cleared</Node>
    </div>
    <div className="mt-2">
      <Node tone="muted">Verified — then hardened so it cannot repeat</Node>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
      {recoveryPlatforms.map(({ name, Icon }) => (
        <span
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-2.5 py-1 text-[11px] text-brand-gray"
        >
          <Icon className="h-3.5 w-3.5 text-brand-red" />
          {name}
        </span>
      ))}
    </div>
  </Panel>
);

/* ------------------------------------------------------------- directory */

const areas = [
  "AI & Automation",
  "Performance Marketing",
  "AI SEO",
  "Revenue Optimization",
  "Cyber Incident Recovery",
  "E-Commerce Growth",
  "Community Growth",
  "Creator Seeding",
  "Ad Creative",
  "Website Security",
];

const DirectoryVisual = () => (
  <Panel
    caption="Service areas"
    note="Each area has its own page, process, and deliverables — start where your problem is."
  >
    <div className="grid grid-cols-2 gap-2">
      {areas.map((area, index) => (
        <div
          key={area}
          className="rounded-xl border border-brand-line bg-white px-3 py-3"
        >
          <span className="font-display text-sm italic text-brand-red" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-1 text-[12px] font-medium leading-snug text-brand-ink">
            {area}
          </p>
        </div>
      ))}
    </div>
  </Panel>
);

const variants = {
  workflow: WorkflowVisual,
  campaign: CampaignVisual,
  search: SearchVisual,
  journey: JourneyVisual,
  identity: IdentityVisual,
  measurement: MeasurementVisual,
  recovery: RecoveryVisual,
  directory: DirectoryVisual,
};

const ServiceVisual = ({ variant = "workflow", label }) => {
  const Visual = variants[variant] || WorkflowVisual;
  return (
    <div role={label ? "img" : undefined} aria-label={label || undefined}>
      <Visual />
    </div>
  );
};

export default ServiceVisual;
