import { Check, X } from "lucide-react";

/**
 * "Problem and opportunity" section — sticky intro column plus a hairline
 * grid of the practical problems businesses hit in this service area.
 *
 * tone: "white" | "off" | "dark"
 */
const ProblemSection = ({
  eyebrow,
  title,
  copy,
  problems = [],
  opportunity,
  tone = "white",
}) => {
  const dark = tone === "dark";
  const sectionBg =
    tone === "off" ? "bg-brand-off" : dark ? "bg-brand-ink" : "bg-white";
  const gridBg = dark ? "bg-white/10" : "bg-brand-line";
  const cardBg = dark ? "bg-brand-ink" : tone === "off" ? "bg-brand-off" : "bg-white";
  const titleColor = dark ? "text-white" : "text-brand-ink";
  const copyColor = dark ? "text-white/70" : "text-brand-gray";

  return (
    <section className={`section ${sectionBg}`}>
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>
            <h2
              className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
            >
              {title}
            </h2>
            <p className={`mt-4 text-base leading-relaxed ${copyColor}`}>{copy}</p>
          </div>

          <ul
            className={`grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 ${gridBg} lg:col-span-8`}
          >
            {problems.map((problem) => (
              <li key={problem.title} className={`p-6 sm:p-7 ${cardBg}`}>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    dark ? "bg-white/10 text-brand-red" : "bg-brand-off text-brand-red"
                  }`}
                  aria-hidden="true"
                >
                  <X className="h-4 w-4" />
                </span>
                <h3
                  className={`mt-4 text-base font-semibold sm:text-lg ${titleColor}`}
                >
                  {problem.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    dark ? "text-white/70" : "text-brand-gray"
                  }`}
                >
                  {problem.body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {opportunity ? (
          <div
            className={`mt-8 flex items-start gap-4 rounded-2xl border p-6 sm:items-center sm:p-7 ${
              dark ? "border-white/15 bg-white/5" : "border-brand-line bg-brand-off"
            }`}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white"
              aria-hidden="true"
            >
              <Check className="h-4 w-4" />
            </span>
            <p
              className={`text-sm leading-relaxed sm:text-base ${
                dark ? "text-white/80" : "text-brand-gray"
              }`}
            >
              <span className={`font-semibold ${dark ? "text-white" : "text-brand-ink"}`}>
                {opportunity.title}
              </span>{" "}
              {opportunity.body}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default ProblemSection;
