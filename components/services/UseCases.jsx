/**
 * Industry use cases — "grid" renders cards, "rows" renders an
 * editorial industry → application list. Pages pick the variant that
 * suits their content so the service pages do not read identically.
 */
const UseCases = ({ eyebrow, title, copy, cases = [], variant = "grid" }) => {
  if (!cases.length) return null;

  return (
    <section className="section border-t border-brand-line bg-white">
      <div className="shell">
        <div className="max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-4">{title}</h2>
          {copy ? <p className="section-copy mt-4">{copy}</p> : null}
        </div>

        {variant === "rows" ? (
          <dl className="mt-10 border-t border-brand-line">
            {cases.map((useCase) => (
              <div
                key={useCase.title}
                className="grid gap-2 border-b border-brand-line py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
              >
                <dt className="text-base font-semibold text-brand-ink sm:col-span-4 sm:text-lg">
                  {useCase.title}
                </dt>
                <dd className="text-sm leading-relaxed text-brand-gray sm:col-span-8 sm:text-base">
                  {useCase.body}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cases.map((useCase) => (
              <li
                key={useCase.title}
                className="card card-hover flex h-full flex-col p-6"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-off text-brand-red"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <h3 className="mt-4 text-base font-semibold text-brand-ink sm:text-lg">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                  {useCase.body}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default UseCases;
