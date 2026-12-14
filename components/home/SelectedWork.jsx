import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

import botixAi from "@/public/project2.218bb010c2a13fab6694.webp";
import laRuby from "@/public/proj-new01.webp";
import krete from "@/public/proj-new02.webp";
import fireNSteak from "@/public/FNS (1).webp";
import activeCars from "@/public/cars.webp";
import temiaQuran from "@/public/project3.2c61cc145b5a6ef10d29.webp";

const projects = [
  {
    name: "BotixAi",
    industry: "AI & Automation",
    services: ["Web Development"],
    description:
      "Website for an AI automation agency with services, projects, and contact sections.",
    image: botixAi,
    href: "https://botixai.com/",
    alt: "BotixAi AI automation agency website",
  },
  {
    name: "La Ruby",
    industry: "Jewelry & Retail",
    services: ["Shopify Development"],
    description:
      "Shopify storefront for a fine silver jewelry brand.",
    image: laRuby,
    href: "https://www.laruby.store/",
    alt: "La Ruby fine silver jewelry Shopify store",
  },
  {
    name: "Krete",
    industry: "Skincare & Beauty",
    services: ["Shopify Development"],
    description:
      "Online store for a skincare brand selling body serums and cleansers.",
    image: krete,
    href: "https://krete.club/",
    alt: "Krete skincare Shopify store",
  },
  {
    name: "Fire n Steak House",
    industry: "Hospitality",
    services: ["Web Development"],
    description:
      "Restaurant website presenting the story, menu, and reservation details.",
    image: fireNSteak,
    href: "https://firensteakhouse.com/",
    alt: "Fire n Steak House restaurant website",
  },
  {
    name: "Active Cars",
    industry: "Automotive",
    services: ["Web Development"],
    description:
      "Dealership site with live auctions, in-transit units, and inventory search.",
    image: activeCars,
    href: "https://activecarspk.com/home",
    alt: "Active Cars dealership website",
  },
  {
    name: "Temia Quran",
    industry: "Education",
    services: ["WordPress Development"],
    description:
      "WordPress site for an online Quran academy offering Tajweed, Hifz, and Arabic classes.",
    image: temiaQuran,
    href: "https://temiaquran.com/",
    alt: "Temia Quran online academy website",
  },
];

const SelectedWork = () => {
  return (
    <section className="section bg-brand-ink">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow-dark">
              <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
              Selected work
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Turning Ideas Into{" "}
              <em className="font-display font-normal italic text-brand-red">
                Digital Experiences.
              </em>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              A cross-section of websites and stores we have designed and built
              for founders and businesses across different industries.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
          >
            View full portfolio
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-2 lg:gap-x-8 lg:[&>*:nth-child(even)]:mt-20">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 90} className="h-full">
              <article className="group flex h-full flex-col">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-500 group-hover:border-white/25"
                  aria-label={`Visit ${project.name} (opens in a new tab)`}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[4/3] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-ink opacity-0 shadow-sm transition duration-300 group-hover:opacity-100">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand-red px-3 py-1 text-xs font-medium text-white">
                      {project.industry}
                    </span>
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
                    {project.description}
                  </p>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 transition hover:underline"
                  >
                    Visit live site
                    <ArrowUpRight
                      className="h-4 w-4 text-brand-red transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
