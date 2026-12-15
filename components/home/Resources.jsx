import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { blogData } from "@/content/blogs";
import Reveal from "./Reveal";

const sortByNewest = (a, b) => {
  const dateA = new Date(a.updatedDate || a.date).getTime();
  const dateB = new Date(b.updatedDate || b.date).getTime();
  return (Number.isNaN(dateB) ? 0 : dateB) - (Number.isNaN(dateA) ? 0 : dateA);
};

// Real content from the current site: reviews/comparisons and guides/tutorials.
const reviewPosts = [...blogData]
  .filter((blog) => /review|comparison|vs|best-/i.test(blog.slug))
  .sort(sortByNewest)
  .slice(0, 3);

const tutorialPosts = [...blogData]
  .filter((blog) => blog.type === "tutorial" || blog.type === "Guide")
  .sort(sortByNewest)
  .slice(0, 3);

const fallbackPosts = [...blogData].sort(sortByNewest).slice(0, 3);
const guides = tutorialPosts.length ? tutorialPosts : fallbackPosts;

const tools = [
  { label: "WHOIS Lookup", href: "/free-tools/whois-lookup" },
  { label: "DNS Propagation", href: "/free-tools/dns-propagation" },
  { label: "IP Checker", href: "/free-tools/ipchecker" },
  { label: "Image Compressor", href: "/free-tools/image-compressor" },
  { label: "AI Image Detector", href: "/free-tools/ai-image-detector" },
  { label: "Proxy Detector", href: "/free-tools/proxy-detector" },
  { label: "Privacy Audit", href: "/free-tools/privacy-audit" },
];

const PostLink = ({ post, dark = false }) => (
  <li>
    <Link
      href={`/blogs/${post.slug}`}
      className={`group flex items-start justify-between gap-3 border-t py-3.5 text-sm font-medium leading-snug transition ${
        dark
          ? "border-white/10 text-white/90 hover:text-white"
          : "border-brand-line text-brand-gray hover:text-brand-red"
      }`}
    >
      <span>{post.title}</span>
      <ArrowRight
        className={`mt-0.5 h-4 w-4 shrink-0 transition group-hover:translate-x-1 ${
          dark ? "text-white/50" : "text-brand-gray"
        }`}
        aria-hidden="true"
      />
    </Link>
  </li>
);

const Resources = () => {
  return (
    <section className="section bg-brand-off">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 border-b border-brand-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Resources &amp; insights</span>
            <h2 className="section-title mt-4">
              Explore Technology, Tools{" "}
              <span className="text-brand-red">&amp; Insights.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-gray">
            The technology-resource side of PeoNode — research, tutorials, and
            free utilities that sit alongside our client work.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* -------- Panel 1: reviews & comparisons (black, largest) -------- */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl bg-brand-ink p-6 sm:p-7">
              <span className="font-display text-sm italic text-white/60">
                01 / Research
              </span>
              <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                Software Reviews &amp; Comparisons
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Evidence-based hosting and tool reviews with test data, plus
                head-to-head comparisons to shortlist your options.
              </p>

              <ul className="mt-5">
                {reviewPosts.map((post) => (
                  <PostLink key={post.slug} post={post} dark />
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href="/hosting"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 transition hover:underline"
                >
                  Browse hosting reviews
                  <ArrowRight
                    className="h-4 w-4 text-brand-red transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* -------- Panel 2: guides & tutorials (white) -------- */}
          <Reveal delay={90} className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-soft sm:p-7">
              <span className="font-display text-sm italic text-brand-red">
                02 / Learn
              </span>
              <h3 className="mt-3 text-xl font-semibold text-brand-ink sm:text-2xl">
                Technology Guides &amp; Tutorials
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                Step-by-step walkthroughs for hosting, DNS, technical SEO, and
                performance work.
              </p>

              <ul className="mt-5">
                {guides.map((post) => (
                  <PostLink key={post.slug} post={post} />
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red transition hover:text-brand-dark"
                >
                  All articles &amp; guides
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* -------- Panel 3: free tools (brand red) -------- */}
          <Reveal delay={180} className="lg:col-span-3">
            <div className="flex h-full flex-col rounded-2xl bg-brand-red p-6 text-white sm:p-7">
              <span className="font-display text-sm italic text-white">
                03 / Use
              </span>
              <h3 className="mt-3 text-xl font-semibold sm:text-2xl">
                Free Online Tools
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F8F8]">
                Browser-based diagnostics — no signup, no paywall.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5">
                {tools.map((tool) => (
                  <li key={tool.href}>
                    <Link
                      href={tool.href}
                      className="group flex items-center gap-2 text-sm font-medium text-white underline-offset-4 transition hover:underline"
                    >
                      <Wrench
                        className="h-3.5 w-3.5 shrink-0 text-white transition group-hover:scale-110"
                        aria-hidden="true"
                      />
                      {tool.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href="/free-tools"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 transition hover:underline"
                >
                  All free tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Resources;
