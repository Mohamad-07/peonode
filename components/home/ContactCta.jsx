import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/seo";
import Reveal from "./Reveal";

const ContactCta = () => {
  return (
    <section className="relative overflow-hidden bg-brand-red">
      {/* Faint white hairline grid keeps the band structured without gradients. */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/30" />

      <div className="relative shell py-16 sm:py-20 lg:py-24">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
              Start a conversation
            </span>
            <h2 className="mt-6 max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s Build Something That{" "}
              <em className="font-display font-normal italic">
                Moves Your Business Forward.
              </em>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F8F8] sm:text-lg">
              Have a business challenge, a new idea, or a project in mind?
              Let&apos;s explore how technology and digital strategy can help.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-brand-red transition hover:-translate-y-0.5 hover:bg-brand-off sm:text-base"
            >
              Discuss Your Project
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 transition hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCta;
