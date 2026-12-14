"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Menu } from "lucide-react";
import logo from "@/public/peonode-logo.png";
import NetworkToolsNav from "./NetworkToolsNav";
import { NETWORK_TOOL_PATHS } from "@/lib/network-tools";

const MobileMenu = dynamic(() => import("./MobileMenu"), {
  ssr: false,
});

const navLinks = [
  { label: "Web Hosting", href: "/hosting" },
  { label: "Domains", href: "/domain" },
  { label: "Free Tools", href: "/free-tools" },
  { label: "Blogs", href: "/blogs" },
  { label: "Services", href: "/services" },
];

const secondaryLinks = [
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const isActivePath = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const isNetworkToolPage = (pathname) =>
  NETWORK_TOOL_PATHS.some((href) => isActivePath(pathname, href));

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-brand-line bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg focus-visible:ring-offset-4"
            aria-label="PeoNode home"
          >
            <Image
              src={logo}
              alt="PeoNode"
              className="h-9 w-auto sm:h-10"
              width={640}
              height={109}
              priority
            />
          </Link>

          <nav className="hidden lg:flex lg:items-center" aria-label="Main navigation">
            <ul className="flex items-center gap-1 rounded-full border border-brand-line bg-brand-off/90 p-1">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-white text-brand-ink shadow-sm"
                          : "text-brand-gray hover:bg-white hover:text-brand-red"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark lg:inline-flex"
            >
              Let&apos;s Connect
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-white text-brand-ink transition hover:bg-brand-off lg:hidden"
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isNetworkToolPage(pathname) ? <NetworkToolsNav /> : null}

      {isOpen && (
        <MobileMenu
          navLinks={navLinks}
          secondaryLinks={secondaryLinks}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Header;
