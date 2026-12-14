import Reveal from "./Reveal";

const steps = [
  {
    index: "01",
    title: "Discover",
    description: "Understand business goals, audiences and challenges.",
  },
  {
    index: "02",
    title: "Strategize",
    description: "Create a practical strategy and implementation roadmap.",
  },
  {
    index: "03",
    title: "Execute",
    description: "Implement the agreed solutions.",
  },
  {
    index: "04",
    title: "Optimize",
    description:
      "Analyze performance and identify opportunities for improvement.",
  },
];

const Process = () => {
  return (
    <section className="bg-white">
      <div className="shell py-16 sm:py-20 lg:py-24">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">How we work</span>
            <h2 className="section-title mt-4">
              A Clear Process.{" "}
              <span className="text-brand-red">Thoughtful Execution.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-gray">
            Four stages, no surprises. You always know what is happening, what
            comes next, and why it matters.
          </p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal
              key={step.index}
              as="li"
              delay={i * 90}
              className="group h-full border-t-2 border-brand-ink pt-6 transition duration-300 hover:border-brand-red lg:pr-6"
            >
              <span
                className="font-display text-5xl italic leading-none text-brand-red transition duration-300 sm:text-6xl"
                aria-hidden="true"
              >
                {step.index}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-ink sm:text-xl">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
