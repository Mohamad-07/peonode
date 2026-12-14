import { ChevronDown } from "lucide-react";

/**
 * Service FAQ — native <details>/<summary> so it works without JavaScript
 * and is fully keyboard accessible. Answers are plain strings; the same
 * data feeds the FAQPage JSON-LD in ServiceSchema, keeping visible content
 * and structured data in sync.
 *
 * @param {object} props
 * @param {Array<{q: string, a: string}>} props.faqs
 */
const ServiceFaq = ({ eyebrow, title, copy, faqs = [] }) => {
  if (!faqs.length) return null;

  return (
    <section className="section bg-white" id="faq">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <span className="eyebrow">{eyebrow || "FAQ"}</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
              {title}
            </h2>
            {copy ? (
              <p className="mt-4 text-base leading-relaxed text-brand-gray">
                {copy}
              </p>
            ) : null}
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-brand-line overflow-hidden rounded-2xl border border-brand-line bg-white">
              {faqs.map((faq) => (
                <details key={faq.q} className="group p-5 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-semibold text-brand-ink marker:content-none [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-red transition duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-brand-gray sm:text-[15px]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFaq;
