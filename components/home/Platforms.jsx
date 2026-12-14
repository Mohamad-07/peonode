import {
  SiGoogleads,
  SiMeta,
  SiTiktok,
  SiLinkedin,
  SiYoutube,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiN8N,
  SiMake,
  SiZapier,
} from "react-icons/si";
import Reveal from "./Reveal";

const platforms = [
  { name: "Google Ads", Icon: SiGoogleads },
  { name: "Meta Ads", Icon: SiMeta },
  { name: "TikTok Ads", Icon: SiTiktok },
  { name: "LinkedIn Ads", Icon: SiLinkedin },
  { name: "YouTube", Icon: SiYoutube },
  { name: "Google Analytics 4", Icon: SiGoogleanalytics },
  { name: "Google Tag Manager", Icon: SiGoogletagmanager },
  { name: "n8n", Icon: SiN8N },
  { name: "Make", Icon: SiMake },
  { name: "Zapier", Icon: SiZapier },
];

const Platforms = () => {
  return (
    <section className="section border-y border-brand-line bg-brand-off">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Platform expertise</span>
          <h2 className="section-title mt-4">
            The Platforms Behind Our Work.
          </h2>
          <p className="section-copy mt-4">
            Campaigns, automations, and reporting live inside the tools above.
            We build, measure, and optimize in them every day.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-brand-line bg-white sm:grid-cols-3 lg:grid-cols-5">
            {platforms.map(({ name, Icon }) => (
              <li
                key={name}
                className="group -mb-px -mr-px flex flex-col items-center justify-center gap-3 border-b border-r border-brand-line px-4 py-7 transition duration-300 hover:bg-brand-off sm:py-8"
              >
                <Icon
                  className="h-7 w-7 text-brand-gray transition duration-300 group-hover:-translate-y-0.5 group-hover:text-brand-red sm:h-8 sm:w-8"
                  aria-hidden="true"
                />
                <span className="text-center text-xs font-medium text-brand-gray transition group-hover:text-brand-ink sm:text-sm">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Platforms;
