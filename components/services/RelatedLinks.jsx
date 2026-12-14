import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * Contextual "further reading" strip — links only to routes that exist
 * (verified blog slugs, free tools and hubs). One block per page, placed
 * after the FAQ.
 *
 * @param {object} props
 * @param {Array<{href: string, label: string, note: string}>} props.links
 */
const RelatedLinks = ({ eyebrow = "Further reading", title, links = [] }) => {
  if (!links.length) return null;

  return (
    <section className="border-t border-brand-line bg-brand-off py-14 sm:py-16">
      <div className="shell">
        <div className="max-w-2xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
            {title}
          </h2>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="card card-hover group flex h-full flex-col p-5"
              >
                <span className="text-sm font-semibold text-brand-ink">
                  {link.label}
                </span>
                <span className="mt-1.5 flex-1 text-sm leading-relaxed text-brand-gray">
                  {link.note}
                </span>
                <span
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-red"
                  aria-hidden="true"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedLinks;
