/**
 * Platforms, tools and methodologies behind the service.
 *
 * - `logos`: icon grid (authentic platform marks via react-icons)
 * - `groups`: labelled lists for methodologies / deliverable types
 * tone: "white" | "off" | "dark"
 */
const CapabilityBand = ({
  eyebrow,
  title,
  copy,
  logos = [],
  groups = [],
  tone = "off",
}) => {
  const dark = tone === "dark";
  const sectionBg =
    tone === "off" ? "bg-brand-off" : dark ? "bg-brand-ink" : "bg-white";
  const titleColor = dark ? "text-white" : "text-brand-ink";
  const copyColor = dark ? "text-white/70" : "text-brand-gray";

  return (
    <section className={`section border-y border-brand-line ${sectionBg}`}>
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>
            <h2
              className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
            >
              {title}
            </h2>
            <p className={`mt-4 text-base leading-relaxed ${copyColor}`}>{copy}</p>
          </div>

          <div className="lg:col-span-8">
            {logos.length > 0 && (
              <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-brand-line bg-white sm:grid-cols-3 lg:grid-cols-5">
                {logos.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="-mb-px -mr-px flex flex-col items-center justify-center gap-2.5 border-b border-r border-brand-line px-3 py-6 transition duration-300 hover:bg-brand-off"
                  >
                    <Icon
                      className="h-7 w-7 text-brand-gray transition duration-300 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                      aria-hidden="true"
                    />
                    <span className="text-center text-xs font-medium text-brand-gray sm:text-[13px]">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {groups.length > 0 && (
              <div
                className={`grid gap-4 sm:grid-cols-2 ${
                  logos.length > 0 ? "mt-4" : ""
                }`}
              >
                {groups.map((group) => (
                  <div
                    key={group.label}
                    className={`rounded-2xl border p-6 ${
                      dark
                        ? "border-white/15 bg-white/5"
                        : "border-brand-line bg-white"
                    }`}
                  >
                    <h3
                      className={`text-sm font-semibold uppercase tracking-[0.12em] ${
                        dark ? "text-white" : "text-brand-ink"
                      }`}
                    >
                      {group.label}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            dark ? "text-white/75" : "text-brand-gray"
                          }`}
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CapabilityBand;
