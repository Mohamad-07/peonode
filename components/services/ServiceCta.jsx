import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/seo";

/**
 * Final conversion band — same red treatment as the homepage CTA so the
 * brand reads consistently at the decision point. Single occurrence per page.
 */
const ServiceCta = ({ title, copy, primary, secondary }) => {
  return (
    <section className="relative overflow-hidden bg-brand-red">
      {/* Faint white hairline grid — structure without gradients. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/30"
        aria-hidden="true"
      />

      <div className="relative shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
              Start a conversation
            </span>
            <h2 className="mt-6 max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F8F8] sm:text-lg">
              {copy}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Link
              href={primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-brand-red transition hover:-translate-y-0.5 hover:bg-brand-off sm:text-base"
            >
              {primary.label}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            {secondary ? (
              <Link
                href={secondary.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 transition hover:underline"
              >
                {secondary.label}
              </Link>
            ) : (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 transition hover:underline"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCta;
