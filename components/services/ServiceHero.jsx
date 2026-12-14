import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ServiceVisual from "./ServiceVisuals";

/**
 * Shared hero for the six service pages and the /services directory.
 *
 * Server component. Breadcrumbs are plain links (no client JS); the
 * diagram is decorative markup — HTML/CSS, not SVG text — so labels stay
 * crisp and readable at every breakpoint.
 */
const ServiceHero = ({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  topics = [],
  primaryCta = { href: "/contact", label: "Discuss Your Project" },
  secondaryCta,
  visual = "workflow",
  visualLabel,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-brand-line bg-white">
      {/* Faint hairline grid, masked so it never competes with the copy. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(20,20,20,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,20,20,0.035)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(ellipse_75%_70%_at_75%_0%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-red/60 via-brand-line to-transparent"
        aria-hidden="true"
      />

      <div className="relative shell py-10 sm:py-14 lg:py-16">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-gray">
              {breadcrumbs.map((item, index) => (
                <li key={item.label} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-brand-line"
                      aria-hidden="true"
                    />
                  )}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="transition hover:text-brand-red"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-brand-ink" aria-current="page">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-5 max-w-3xl text-[2.2rem] font-bold leading-[1.1] tracking-tight text-brand-ink sm:text-[2.9rem] lg:text-[3.3rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-gray sm:text-lg">
              {description}
            </p>

            {topics.length > 0 && (
              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label="Services covered on this page"
              >
                {topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-brand-line bg-brand-off px-3.5 py-1.5 text-xs font-medium text-brand-gray"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryCta.href}
                className="btn-primary group btn-lg"
              >
                {primaryCta.label}
                <ChevronRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              {secondaryCta ? (
                <Link href={secondaryCta.href} className="btn-secondary btn-lg">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceVisual variant={visual} label={visualLabel} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
