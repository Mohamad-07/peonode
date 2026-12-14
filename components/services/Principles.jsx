/**
 * "Why PeoNode" — working principles specific to the service category.
 * Content is passed per page; no invented metrics, clients or awards.
 *
 * tone: "white" | "off" | "dark"
 */
const Principles = ({ eyebrow, title, copy, principles = [], note, tone = "white" }) => {
  const dark = tone === "dark";
  const sectionBg =
    tone === "off" ? "bg-brand-off" : dark ? "bg-brand-ink" : "bg-white";
  const titleColor = dark ? "text-white" : "text-brand-ink";
  const copyColor = dark ? "text-white/70" : "text-brand-gray";

  return (
    <section className={`section border-t border-brand-line ${sectionBg}`}>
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

          <ol
            className={`mt-0 grid sm:grid-cols-2 lg:col-span-8 ${
              dark
                ? "gap-px overflow-hidden rounded-2xl bg-white/10"
                : "gap-4"
            }`}
          >
            {principles.map((principle, i) => (
              <li
                key={principle.title}
                className={`p-6 sm:p-7 ${
                  dark
                    ? "bg-brand-ink"
                    : "rounded-2xl border border-brand-line bg-white"
                }`}
              >
                <span
                  className="font-display text-2xl italic leading-none text-brand-red"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`mt-3 text-base font-semibold sm:text-lg ${titleColor}`}
                >
                  {principle.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    dark ? "text-white/70" : "text-brand-gray"
                  }`}
                >
                  {principle.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {note ? (
          <p
            className={`mt-8 max-w-3xl text-sm leading-relaxed ${
              dark ? "text-white/60" : "text-brand-gray"
            }`}
          >
            {note}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default Principles;
