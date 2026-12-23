import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const capabilities = [
  { index: "01", label: "AI & Automation", href: "/services/ai-automation" },
  {
    index: "02",
    label: "Performance Marketing",
    href: "/services/performance-marketing",
  },
  { index: "03", label: "AI SEO & Search Visibility", href: "/services/ai-seo" },
  {
    index: "04",
    label: "Revenue & Conversion Optimization",
    href: "/services/revenue-optimization",
  },
  {
    index: "05",
    label: "Cyber Incident Recovery",
    href: "/services/cyber-incident-recovery",
  },
  {
    index: "06",
    label: "Conversion & E-Commerce Growth",
    href: "/services/conversion-ecommerce-growth",
  },
  {
    index: "07",
    label: "Community & Reddit/Forum Growth",
    href: "/services/community-reddit-growth",
  },
  {
    index: "08",
    label: "Micro-Influencer & Creator Seeding",
    href: "/services/micro-influencer-creator-seeding",
  },
  {
    index: "09",
    label: "AI Video & Ad Creative Production",
    href: "/services/ai-video-ad-creative",
  },
  {
    index: "10",
    label: "Website Security Hardening",
    href: "/services/website-security-hardening",
  },
];

const HeroSection = () => {
  return (
    <section
      className="relative isolate overflow-hidden bg-brand-ink"
      aria-label="PeoNode introduction"
    >
      {/* Structured backdrop: subtle brand-red glow + hairline grid, no floating blobs. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(229,9,20,0.16)_0%,rgba(229,9,20,0.05)_45%,rgba(20,20,20,0)_75%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#E50914]/70 to-transparent" />

      <div className="shell grid gap-12 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        {/* ---------------- Headline column ---------------- */}
        <div className="lg:col-span-7 lg:pr-8">
          <span
            className="eyebrow-dark animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
            Digital growth &amp; AI solutions company
          </span>

          <h1
            className="mt-7 max-w-3xl text-[2.6rem] font-extrabold leading-[1.06] tracking-tight text-white animate-fade-up sm:text-6xl lg:text-[4.15rem]"
            style={{ animationDelay: "70ms" }}
          >
            We Build, Automate &amp; Grow Businesses in the{" "}
            <em className="font-display font-normal italic text-brand-red">
              AI Era.
            </em>
          </h1>

          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 animate-fade-up sm:text-lg"
            style={{ animationDelay: "150ms" }}
          >
            From intelligent automation and performance marketing to AI-powered
            search optimization, we help businesses navigate the digital
            landscape with smarter strategies and technology.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row sm:items-center"
            style={{ animationDelay: "230ms" }}
          >
            <Link
              href="#capabilities"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark sm:text-base"
            >
              Explore Our Capabilities
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/50 hover:bg-white/10 sm:text-base"
            >
              Discuss a Project
              <ArrowUpRight
                className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <p
            className="mt-8 max-w-xl border-l-2 border-brand-red pl-4 text-sm leading-relaxed text-white/70 animate-fade-up"
            style={{ animationDelay: "310ms" }}
          >
            AI agents and automation, paid media, search visibility, conversion
            systems, creator campaigns, ad creative, security protection, and
            recovery — planned and executed by specialists.
          </p>
        </div>

        {/* ---------------- Capability index ---------------- */}
        <div className="lg:col-span-5">
          <div
            className="animate-fade-up rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Capabilities
              </span>
              <Link
                href="/services"
                className="text-xs font-medium text-white/80 underline-offset-4 transition hover:text-white hover:underline"
              >
                Overview &rarr;
              </Link>
            </div>

            <ul>
              {capabilities.map((item) => (
                <li key={item.index}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-4 border-t border-white/10 px-5 py-4 transition hover:bg-white/[0.06]"
                  >
                    <span className="font-display text-sm italic text-brand-red">
                      {item.index}
                    </span>
                    <span className="flex-1 text-sm font-medium text-white/90 transition group-hover:text-white sm:text-[0.95rem]">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-red"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
