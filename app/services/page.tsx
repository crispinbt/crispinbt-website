import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { CTA } from "@/components/CTA";

const services = [
  {
    title: "Technical SEO",
    description:
      "Site audits, crawlability, Core Web Vitals and technical health. Fix the foundations before scaling.",
    href: "/services/technical-seo",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
  },
  {
    title: "Site Migrations",
    description:
      "Moving domain, platform or design? I'll map every redirect, test it before launch and check it again once you're live.",
    href: "/services/site-migration",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 8h14m0 0l-4-4m4 4l-4 4M20 16H6m0 0l4-4m-4 4l4 4"
        />
      </svg>
    ),
  },
  {
    title: "AI Search Visibility Audit",
    description:
      "Find out whether ChatGPT, Perplexity and Google's AI Mode name you or a competitor, and what to fix first. £450 fixed.",
    href: "/services/ai-search-audit",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-5.2-5.2M17 10a7 7 0 11-14 0 7 7 0 0114 0zM7.5 10l2 2 3.5-4"
        />
      </svg>
    ),
  },
  {
    title: "Content Strategy",
    description:
      "Content plans built around what your customers search for, organised so each page supports the others.",
    href: "/services/content-strategy",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
  },
  {
    title: "Local SEO",
    description:
      "Google Business Profile, location pages and local links, for single sites and multi-location brands.",
    href: "/services/local-seo",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "SEO Automation",
    description:
      "Scripts, API pipelines and reporting that take the repetitive work off your team.",
    href: "/services/seo-automation",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
  },
  {
    title: "Social Media Management",
    description:
      "Branded templates, content calendars, scheduling and sponsor-facing reporting. For clubs and businesses that need the channel to earn.",
    href: "/services/social-media-management",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 8h10M7 12h6m-6 8l-3-3V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H10l-3 3z"
        />
      </svg>
    ),
  },
  {
    title: "Custom Projects",
    description:
      "Website builds, one-off tools and consultancy for anything that doesn't fit a package.",
    href: "/services/custom-projects",
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
        />
      </svg>
    ),
  },
];

export const metadata: Metadata = {
  title: "SEO Services | Swansea & UK",
  description:
    "Technical SEO, content strategy, local SEO, SEO automation, social media management and custom projects. Based in Swansea, serving UK businesses.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--primary)]">
          SEO Services
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
          Technical audits, content strategy, local SEO, social media
          management and custom projects. Based in Swansea, serving
          businesses across the UK.
        </p>
      </header>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.href}
            title={service.title}
            description={service.description}
            href={service.href}
            icon={service.icon}
          />
        ))}
      </div>
      <div className="mt-16 text-center">
        <p className="text-[var(--muted-foreground)]">
          Not sure where to start? Book a free consultation.
        </p>
        <CTA href="/contact" variant="primary" className="mt-4">
          Get Free Audit
        </CTA>
      </div>
    </div>
  );
}
