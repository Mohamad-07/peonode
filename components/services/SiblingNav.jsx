import Link from "next/link";
import { SERVICES } from "@/lib/services";

/**
 * Cross-links to the other service pages. Strong internal-linking surface:
 * every service page links to all registered areas (current one marked) plus the hub.
 */
const SiblingNav = ({ current }) => {
  return (
    <section className="border-t border-brand-line bg-brand-off py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Explore services</span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
              Other service areas
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-brand-red transition hover:text-brand-dark"
          >
            All services &rarr;
          </Link>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const active = service.path === current;
            return (
              <li key={service.path}>
                {active ? (
                  <div
                    aria-current="page"
                    className="flex h-full flex-col rounded-2xl border-2 border-brand-red bg-white p-5"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
                      Currently reading
                    </span>
                    <span className="mt-2 text-base font-semibold text-brand-ink">
                      {service.navTitle}
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-brand-gray">
                      {service.summary}
                    </span>
                  </div>
                ) : (
                  <Link
                    href={service.path}
                    className="card card-hover flex h-full flex-col p-5"
                  >
                    <span className="text-base font-semibold text-brand-ink">
                      {service.navTitle}
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-brand-gray">
                      {service.summary}
                    </span>
                    <span
                      className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand-red"
                      aria-hidden="true"
                    >
                      View service &rarr;
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default SiblingNav;
