/**
 * Category-adapted delivery process. Each page passes its own steps —
 * the step names and content differ per service on purpose.
 *
 * tone: "white" | "off" | "dark"
 */
const ProcessSteps = ({ eyebrow, title, copy, steps = [], tone = "white" }) => {
  const dark = tone === "dark";
  const sectionBg =
    tone === "off" ? "bg-brand-off" : dark ? "bg-brand-ink" : "bg-white";
  const titleColor = dark ? "text-white" : "text-brand-ink";
  const copyColor = dark ? "text-white/70" : "text-brand-gray";
  const stepColor = dark ? "text-white/75" : "text-brand-gray";

  return (
    <section className={`section ${sectionBg}`}>
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>
            <h2
              className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
            >
              {title}
            </h2>
          </div>
          {copy ? (
            <p className={`max-w-md text-base leading-relaxed ${copyColor}`}>
              {copy}
            </p>
          ) : null}
        </div>

        <ol
          className={`mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-6 ${
            steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"
          }`}
        >
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`group border-t-2 pt-6 transition duration-300 ${
                dark ? "border-white/25 hover:border-brand-red" : "border-brand-ink hover:border-brand-red"
              }`}
            >
              <span
                className="font-display text-4xl italic leading-none text-brand-red sm:text-5xl"
                aria-hidden="true"
              >
                {step.index || String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`mt-4 text-lg font-semibold ${titleColor} sm:text-xl`}
              >
                {step.title}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${stepColor}`}>
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSteps;
