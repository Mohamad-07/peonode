import Image from "next/image";
import Link from "next/link";
import logo from "@/public/peonode-logo.png";

const serviceLinks = [
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "AI SEO & Search Visibility", href: "/services/ai-seo" },
  { label: "Revenue & Conversion", href: "/services/revenue-optimization" },
  { label: "Cyber Incident Recovery", href: "/services/cyber-incident-recovery" },
  { label: "Conversion & E-Commerce", href: "/services/conversion-ecommerce-growth" },
  { label: "Community & Reddit Growth", href: "/services/community-reddit-growth" },
  { label: "Creator Seeding", href: "/services/micro-influencer-creator-seeding" },
  { label: "AI Video & Ad Creative", href: "/services/ai-video-ad-creative" },
  { label: "Website Security Hardening", href: "/services/website-security-hardening" },
];

const resourceLinks = [
  { label: "Hosting Reviews", href: "/hosting" },
  { label: "Domain Research", href: "/domain" },
  { label: "Articles & Guides", href: "/blogs" },
  { label: "Free Online Tools", href: "/free-tools" },
  { label: "Courses", href: "/courses" },
  { label: "Portfolio", href: "/portfolio" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const contactLinks = [
  { label: "hello@peonode.com", href: "mailto:hello@peonode.com" },
  { label: "Bahria Town Phase 7, Rawalpindi", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/rankstack",
    path: "M22.675 0H1.325C0.593 0 0 0.593 0 1.325v21.351C0 23.407 0.593 24 1.325 24h11.489V14.708h-3.13v-3.631h3.13V8.045c0-3.1 1.893-4.787 4.66-4.787 1.325 0 2.463 0.099 2.794 0.143v3.241l-1.918 0.001c-1.504 0-1.795 0.716-1.795 1.763v2.313h3.587l-0.467 3.631h-3.12V24h6.117C23.407 24 24 23.407 24 22.676V1.325C24 0.593 23.407 0 22.675 0z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rankstack/",
    path: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.9.2 2.4.4.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.2.5.4 1.2.4 2.4.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.9-.4 2.4-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.5.2-1.2.4-2.4.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.9-.2-2.4-.4-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.2-.5-.4-1.2-.4-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.9.4-2.4.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .5-.2 1.2-.4 2.4-.4C8.4 2.2 8.8 2.2 12 2.2M12 0.3c-3.3 0-3.7 0-4.9.1-1.2.1-2.1.2-2.8.4-.9.2-1.7.6-2.4 1.3-.7.7-1.1 1.5-1.3 2.4-.2.7-.3 1.6-.4 2.8C0.3 9.5 0.3 9.9 0.3 13.2s0 3.7.1 4.9c.1 1.2.2 2.1.4 2.8.2.9.6 1.7 1.3 2.4.7.7 1.5 1.1 2.4 1.3.7.2 1.6.3 2.8.4 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.2-.1 2.1-.2 2.8-.4.9-.2 1.7-.6 2.4-1.3.7-.7 1.1-1.5 1.3-2.4.2-.7.3-1.6.4-2.8.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.2-.2-2.1-.4-2.8-.2-.9-.6-1.7-1.3-2.4-.7-.7-1.5-1.1-2.4-1.3-.7-.2-1.6-.3-2.8-.4C15.7.3 15.3.3 12 .3z M12 5.8c-3.4 0-6.2 2.8-6.2 6.2 0 3.4 2.8 6.2 6.2 6.2 3.4 0 6.2-2.8 6.2-6.2 0-3.4-2.8-6.2-6.2-6.2z M12 16.3c-2.4 0-4.3-1.9-4.3-4.3 0-2.4 1.9-4.3 4.3-4.3 2.4 0 4.3 1.9 4.3 4.3 0 2.4-1.9 4.3-4.3 4.3z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@rankstack",
    path: "M23.498 6.186c-.275-1.033-1.078-1.84-2.114-2.128C19.552 3.504 12 3.504 12 3.504s-7.552 0-9.384.554C1.579 4.346.777 5.154.502 6.186 0 8.023 0 12 0 12s0 3.977.502 5.814c.275 1.033 1.078 1.84 2.114 2.128 1.832.554 9.384.554 9.384.554s7.552 0 9.384-.554c1.036-.288 1.839-1.096 2.114-2.128C24 15.977 24 12 24 12s0-3.977-.502-5.814zM9.751 15.205V8.795L15.545 12l-5.794 3.205z",
  },
];

const FooterColumn = ({ title, links, titleAs = "h2" }) => {
  const Title = titleAs;
  return (
    <div>
      <Title className="text-sm font-semibold text-white">{title}</Title>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <Link
              href={link.href}
              className="text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-brand-ink text-[#E5E5E5]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* -------- Company information -------- */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-xl bg-white px-3 py-2 shadow-sm"
              aria-label="PeoNode home"
            >
              <Image
                src={logo}
                alt="PeoNode"
                className="h-8 w-auto"
                width={693}
                height={185}
                loading="lazy"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Digital growth and AI solutions — plus honest technology
              resources, hosting research, and free online tools for people who
              build and grow online.
            </p>
            <a
              href="mailto:hello@peonode.com"
              className="mt-5 inline-flex text-sm font-medium text-white underline-offset-4 transition hover:underline"
            >
              hello@peonode.com
            </a>
          </div>

          {/* -------- Link columns -------- */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Services" links={serviceLinks} />
            <FooterColumn title="Resources" links={resourceLinks} />
            <FooterColumn title="Company" links={companyLinks} />
            <FooterColumn title="Contact" links={contactLinks} />
          </div>
        </div>

        {/* -------- Legal + social bar -------- */}
        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-xs text-white/60 sm:text-sm">
              &copy; {new Date().getFullYear()} PeoNode. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-white/60 underline-offset-4 transition hover:text-white hover:underline sm:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`PeoNode on ${social.label}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-brand-red hover:bg-white/10 hover:text-brand-red"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
