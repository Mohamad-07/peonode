/**
 * The five sub-services, presented as an editorial deep-dive list —
 * not generic cards. Each entry explains what it is, the problem it
 * addresses, what PeoNode does, what the client receives, and who it suits.
 *
 * @param {object} props
 * @param {Array<{index?: string, title: string, tagline: string, what: string, work: string, deliverables: string[], fit: string}>} props.items
 */
const SubServices = ({ eyebrow, title, copy, items = [] }) => {
  return (
    <section className="section bg-white" id="what-we-deliver">
      <div className="shell">
        <div className="max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-4">{title}</h2>
          {copy ? <p className="section-copy mt-4">{copy}</p> : null}
        </div>

        <ol className="mt-12 border-t border-brand-line">
          {items.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-6 border-b border-brand-line py-9 sm:py-11 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-display text-3xl italic leading-none text-brand-red"
                    aria-hidden="true"
                  >
                    {item.index || String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-brand-ink sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                  {item.tagline}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-brand-gray">
                  {item.what}
                </p>
                <p className="mt-3 text-base leading-relaxed text-brand-gray">
                  {item.work}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                      What you receive
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {item.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-gray"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                            aria-hidden="true"
                          />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                      Who it suits
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                      {item.fit}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default SubServices;
