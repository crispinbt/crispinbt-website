import Link from "next/link";
import { LogoMark } from "./Logo";
import { EMAIL, TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Pricing" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/agency-partners", label: "Agencies" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--footer-bg)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <LogoMark className="mt-0.5 size-7 shrink-0" nodeFill="#14b8a6" />
            <div>
              <p className="font-semibold">Crispin Boden-Tebbutt</p>
              <p className="mt-1 text-sm text-white/80">
                Based in Swansea, South Wales
              </p>
              <p className="mt-3 text-sm">
                <a
                  href={`tel:${TELEPHONE_E164}`}
                  className="text-white/80 hover:text-white"
                >
                  {TELEPHONE_DISPLAY}
                </a>
              </p>
              <p className="mt-1 text-sm">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-white/80 hover:text-white"
                >
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/80 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/60">
              &copy; {new Date().getFullYear()} Crispin Boden-Tebbutt
            </p>
            <p className="mt-1 text-xs text-white/60">
              CBT Consulting Ltd, registered in England and Wales, company number
              15359662. Registered office: 29 Lon Ger Y Coed, Cockett, Swansea SA2 0YH.
            </p>
          </div>
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/crispinbt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/80 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://www.upwork.com/freelancers/~0184beec6ba4ae1adf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/80 hover:text-white"
            >
              Upwork
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
