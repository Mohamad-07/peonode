import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import RelatedResources from "@/components/RelatedResources";
import DetectorTool from "./components/DetectorTool";
import { SITE_URL } from "@/lib/seo";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardCheck,
  FileText,
  Image as ImageIcon,
  Lock,
  Newspaper,
  Palette,
  ScanSearch,
  ShieldCheck,
  Store,
  Upload,
  User,
} from "lucide-react";

const TOOL_PATH = "/free-tools/ai-image-detector";

// Single source of truth: rendered as the visible FAQ and as FAQPage JSON-LD,
// so structured data can never drift from what readers see.
const FAQS = [
  {
    q: "Is this AI image detector free?",
    a: "Yes. The tool is free to use, requires no account, and has no daily check limit. A brief pause between checks keeps the service responsive for everyone.",
  },
  {
    q: "How accurate is AI image detection?",
    a: "Detection models estimate how strongly an image matches patterns learned from AI-generated and real images. The result is a probability, not proof: treat a high-confidence verdict as a strong signal, and confirm important cases against the original source.",
  },
  {
    q: "What does the AI-edited result mean?",
    a: "That verdict means the image looks like a real photograph containing AI-generated regions — for example an object added, removed, or replaced with a generative fill.",
  },
  {
    q: "What image formats can I check?",
    a: "JPEG, PNG, WebP, GIF, BMP, and TIFF up to 10 MB per image. If the image is going on your website, compress JPEG, PNG, or WebP files with our image compressor afterwards.",
  },
  {
    q: "Do you store my images?",
    a: "No. PeoNode does not store the images you upload — each file is sent to the detection service to produce a score, and your check history lives only in this browser tab until you close it.",
  },
  {
    q: "Can an AI image detector be fooled?",
    a: "Yes. Re-saving, screenshotting, cropping, or editing an image can change its signals, and no detector is perfect. Use this result alongside a source check, such as the original poster or a reverse image search.",
  },
  {
    q: "Does this tool name which AI generator made the image?",
    a: "No. It returns a verdict — real, AI-generated, or AI-edited — with a confidence score and per-class probabilities. Generator attribution is not part of this check, so this page makes no claim about which model produced an image.",
  },
];

const VERDICTS = [
  {
    term: "Real photo",
    detail:
      "The image shows patterns typical of a genuine, unedited photograph: natural noise, consistent lighting, and coherent detail.",
    tone: "bg-[#141414] text-white",
  },
  {
    term: "AI-generated",
    detail:
      "The whole image matches patterns the model learned from generated images — the verdict for images produced outright by a generator.",
    tone: "bg-[#E50914] text-white",
  },
  {
    term: "AI-edited",
    detail:
      "A real photograph with AI-generated regions inside it: an object added, removed, or retouched with a generative tool.",
    tone: "bg-[#F8F8F8] text-[#141414] border border-[#E5E5E5]",
  },
];

const STEPS = [
  {
    title: "Upload the image",
    detail:
      "Drop a file into the box or click to browse. JPEG, PNG, WebP, GIF, BMP, and TIFF are supported up to 10 MB.",
    icon: Upload,
  },
  {
    title: "Run the check",
    detail:
      "The image is analysed against patterns from real photographs and AI generators, and scored per class.",
    icon: ScanSearch,
  },
  {
    title: "Read the verdict",
    detail:
      "You get a verdict, a confidence score, and the probability behind each of the three outcomes.",
    icon: ClipboardCheck,
  },
];

const MANUAL_SIGNS = [
  "Hands, teeth, and jewelry — extra or merged fingers, repeating patterns",
  "Text and logos — garbled lettering, warped symbols, nonsense signage",
  "Reflections and shadows — directions that disagree with the light source",
  "Skin and texture — waxy smoothness, airbrushed detail, repeating pores",
  "Crowds and backgrounds — distorted faces, merged bodies, blurred edges",
  "Provenance — the original poster, upload date, and a reverse image search",
];

const USE_CASES = [
  {
    title: "Marketplace listings",
    detail:
      "Check product photos before you buy from a seller you have not used before.",
    icon: Store,
  },
  {
    title: "Profile photos",
    detail:
      "Screen avatars and account images used for impersonation or catfishing.",
    icon: User,
  },
  {
    title: "Documents & receipts",
    detail:
      "Flag proof-of-payment images and screenshots submitted in claims or forms.",
    icon: FileText,
  },
  {
    title: "News & social posts",
    detail:
      "Verify images attached to stories before sharing them further.",
    icon: Newspaper,
  },
  {
    title: "Artwork & illustrations",
    detail:
      "See whether an artwork is a photograph, a generation, or a mix of both.",
    icon: Palette,
  },
  {
    title: "Scam & fraud checks",
    detail:
      "Add one more signal when an image feels too polished or too convenient.",
    icon: ShieldCheck,
  },
];

const LIMITS = [
  {
    term: "Estimate, not proof",
    detail:
      "The score describes how strongly an image matches learned patterns. It cannot establish where an image came from or who made it.",
  },
  {
    term: "Edits move the signal",
    detail:
      "Re-saving, screenshotting, cropping, or retouching can shift the probabilities in either direction — check borderline results twice.",
  },
  {
    term: "One image at a time",
    detail:
      "There is no batch mode and no generator attribution; the tool answers one question per upload: real, generated, or edited.",
  },
  {
    term: "Check the source too",
    detail:
      "Pair the verdict with where the image came from — the original poster, upload history, and reverse image search all carry their own evidence.",
  },
];

export default function AIImageDetectorPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Free AI Image Detector",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    description:
      "Upload a photo to check whether it is real, fully AI-generated, or AI-edited, with a confidence score and per-class probabilities.",
    url: `${SITE_URL}${TOOL_PATH}`,
    creator: {
      "@type": "Organization",
      name: "PeoNode",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Verdict: real photo, AI-generated, or AI-edited",
      "Confidence score with per-class probabilities",
      "JPEG, PNG, WebP, GIF, BMP, TIFF support up to 10 MB",
      "No account required",
      "Check history kept in the browser session only",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Free Tools",
        item: `${SITE_URL}/free-tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Image Detector",
        item: `${SITE_URL}${TOOL_PATH}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <main>
        <PageHero
          eyebrow="Free tool"
          title="AI image detector"
          description="Upload a photo and see whether it is real, fully AI-generated, or partially edited — free, with no signup and no daily check limit."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Free Tools", href: "/free-tools" },
            { label: "AI Image Detector" },
          ]}
        />

        {/* ------------------------------------------------------- detector */}
        <section className="section bg-white">
          <div className="shell max-w-4xl">
            <DetectorTool />
          </div>
        </section>

        {/* -------------------------------------------------- verdict guide */}
        <section className="section bg-[#F8F8F8]">
          <div className="shell">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">The three verdicts</span>
              <h2 className="section-title mt-4">
                What the result actually says
              </h2>
              <p className="section-copy mt-4">
                Every check returns one of three classes with the probability
                behind each. The highest probability wins the verdict.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {VERDICTS.map((verdict) => (
                <div key={verdict.term} className="card p-6">
                  <span
                    className={`inline-flex rounded-lg px-3 py-1.5 text-sm font-bold ${verdict.tone}`}
                  >
                    {verdict.term}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                    {verdict.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#555555]">
              The percentages are a statistical estimate from an image-analysis
              model — a strong signal, not proof. See{" "}
              <a href="#limits" className="link-inline">
                how to read it carefully
              </a>{" "}
              below.
            </p>
          </div>
        </section>

        {/* -------------------------------------------------------- how-to */}
        <section className="section bg-white">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <span className="eyebrow">How it works</span>
                <h2 className="section-title mt-4">
                  How to check an image in three steps
                </h2>
                <div className="mt-8 space-y-6">
                  {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.title} className="flex gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#E50914]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="flex items-center gap-2 text-base font-semibold text-[#141414]">
                            <span className="text-[#E50914]">
                              {index + 1}.
                            </span>
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#555555]">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="eyebrow">Manual checks</span>
                <h2 className="section-title mt-4">
                  How to tell if an image is AI-generated by eye
                </h2>
                <p className="section-copy mt-4">
                  Detectors read pixel patterns; your eyes read context. Worth
                  checking on any image that matters:
                </p>
                <ul className="mt-6 space-y-3">
                  {MANUAL_SIGNS.map((sign) => (
                    <li
                      key={sign}
                      className="flex items-start gap-3 rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-sm leading-relaxed text-[#141414]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]"
                        aria-hidden="true"
                      />
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ use cases */}
        <section className="section bg-[#F8F8F8]">
          <div className="shell">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">Who it is for</span>
              <h2 className="section-title mt-4">
                What people use the detector for
              </h2>
              <p className="section-copy mt-4">
                Anywhere a photo is treated as evidence, a quick check before
                you trust it is worth ten seconds.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {USE_CASES.map((useCase) => {
                const Icon = useCase.icon;
                return (
                  <div key={useCase.title} className="card p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141414] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#141414]">
                      {useCase.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                      {useCase.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ formats & limits */}
        <section className="section bg-white">
          <div className="shell">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-6 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#E50914]">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-[#141414]">
                  Supported formats &amp; limits
                </h2>
                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ["Formats", "JPEG, PNG, WebP, GIF, BMP, TIFF"],
                    ["Maximum file size", "10 MB per image"],
                    ["Account", "Not required"],
                    ["Check history", "This browser tab only"],
                    ["Cost", "Free"],
                  ].map(([term, detail]) => (
                    <div
                      key={term}
                      className="flex items-baseline justify-between gap-4 border-b border-[#E5E5E5] pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="font-medium text-[#555555]">{term}</dt>
                      <dd className="text-right font-semibold text-[#141414]">
                        {detail}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-[#555555]">
                  Publishing the image?{" "}
                  <Link href="/free-tools/image-compressor" className="link-inline">
                    Compress JPEG, PNG, and WebP
                  </Link>{" "}
                  afterwards, or read the{" "}
                  <Link
                    href="/blogs/quick-image-optimization-speed-guide"
                    className="link-inline"
                  >
                    15-minute image optimisation fix
                  </Link>
                  .
                </p>
              </div>

              <div id="limits" className="card scroll-mt-24 p-6 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#E50914]">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-[#141414]">
                  Read the result carefully
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                  No detector is infallible, and this one makes no accuracy
                  claims beyond the score it returns. What it does and does not
                  prove:
                </p>
                <dl className="mt-5 space-y-4">
                  {LIMITS.map((limit) => (
                    <div key={limit.term}>
                      <dt className="text-sm font-semibold text-[#141414]">
                        {limit.term}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#555555]">
                        {limit.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 flex items-start gap-2 rounded-xl bg-[#F8F8F8] px-4 py-3 text-xs leading-relaxed text-[#555555]">
                  <Lock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#141414]"
                    aria-hidden="true"
                  />
                  Your image is sent for scoring and is not stored by PeoNode.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ FAQ */}
        <section className="section bg-[#F8F8F8]">
          <div className="shell max-w-3xl">
            <div className="text-center">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title mt-4">
                AI image detector questions, answered
              </h2>
            </div>

            <div className="mt-8 space-y-4">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group card overflow-hidden"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-[#141414] sm:text-base">
                    {item.q}
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] text-[#E50914] transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="border-t border-[#E5E5E5] px-5 py-4 text-sm leading-relaxed text-[#555555]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- CTA */}
        <section className="section bg-white">
          <div className="shell">
            <div className="rounded-2xl bg-[#141414] px-6 py-10 text-center sm:px-10 sm:py-12">
              <span className="eyebrow-dark">AI content at scale</span>
              <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold text-white sm:text-3xl">
                Checking one image is easy. Managing AI content across a site
                is the real work.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Our team works on AI-driven SEO and content systems — the same
                detection questions applied to an entire publishing workflow.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/services/ai-seo" className="btn-primary btn-lg">
                  See our AI SEO services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/free-tools"
                  className="btn-lg border border-white/20 bg-transparent text-white transition hover:bg-white hover:text-[#141414]"
                >
                  Browse all free tools
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- related */}
        <section className="section bg-[#F8F8F8] pt-0">
          <div className="shell max-w-5xl">
            <RelatedResources context={TOOL_PATH} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
