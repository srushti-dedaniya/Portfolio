"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/social";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const headerLinks = navLinks.filter((link) => link.href !== "/contact");

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-container-max mt-4 mx-4 md:mx-auto glass-panel-sm px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-bold tracking-tight text-primary"
        >
          Srushti Dedaniya
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {headerLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-body-sm font-medium transition-colors duration-300 ${
                  active ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-accent transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex btn-primary text-sm"
          >
            <span className="material-symbols-outlined text-lg">mail</span>
            Let&apos;s Talk
          </Link>

          <button
            className="md:hidden text-secondary hover:text-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center gap-8 pt-16">
          {headerLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`font-body text-display-sm font-medium transition-colors duration-300 ${
                  active ? "text-accent" : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary mt-4"
          >
            <span className="material-symbols-outlined text-lg">mail</span>
            Let&apos;s Talk
          </Link>
        </div>
      )}
    </header>
  );
}
