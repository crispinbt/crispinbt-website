"use client";

import Link from "next/link";
import { useState } from "react";
import { CTA } from "./CTA";
import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/agency-partners", label: "Agency Partners" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 whitespace-nowrap text-lg font-semibold text-[var(--primary)] hover:text-[var(--primary-light)]"
        >
          <LogoMark className="size-8 shrink-0" />
          <span>Crispin Boden-Tebbutt</span>
        </Link>

        {/* Desktop nav: the full row needs about 1,250px, so it starts at xl */}
        <div className="hidden items-center gap-6 whitespace-nowrap xl:flex">
          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <CTA href="/audit" variant="primary">
            Get Free Audit
          </CTA>
        </div>

        {/* Mobile and tablet: the audit button stays visible from sm up */}
        <div className="flex items-center gap-3 xl:hidden">
        <div className="hidden sm:block">
          <CTA href="/audit" variant="primary">
            Get Free Audit
          </CTA>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-[var(--muted-foreground)] hover:bg-[var(--border)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          <svg
            className="size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] px-4 py-4 sm:px-6 xl:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <div className="sm:hidden">
                <CTA href="/audit" variant="primary">
                  Get Free Audit
                </CTA>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
