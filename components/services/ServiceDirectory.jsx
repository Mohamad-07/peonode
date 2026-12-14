import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services";

/**
 * "Six service areas" directory section for the /services index — links to
 * each dedicated service page. Kept distinct from the technical-fixes
 * sections below it so the index stays a navigational hub.
 */
const ServiceDirectory = () => {
  return (
    <section className="section border-b border-brand-line bg-white" id="service-areas">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <span className="eyebrow">Service areas</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
              Six ways we work with you
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-gray">
              Each area has its own page — the full scope, the process we
              follow and the questions clients usually ask before starting.
              Start where your problem is.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red transition hover:text-brand-dark"
            >
              Not sure which one? Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((service, index) => (
              <li key={service.path}>
                <Link
                  href={service.path}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <span
                    className="font-display text-2xl italic leading-none text-brand-red"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-3 text-base font-semibold text-brand-ink sm:text-lg">
                    {service.navTitle}
                  </span>
                  <span className="mt-1.5 flex-1 text-sm leading-relaxed text-brand-gray">
                    {service.summary}
                  </span>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-red"
                    aria-hidden="true"
                  >
                    View service
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServiceDirectory;
