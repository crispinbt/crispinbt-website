import Link from "next/link";
import { Hero } from "@/components/Hero";
import { AnimateSection } from "@/components/AnimateSection";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonial } from "@/components/Testimonial";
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

const UPWORK_PROFILE = "https://www.upwork.com/freelancers/~0184beec6ba4ae1adf";

// Verbatim from the verified testimonials on the Upwork profile (all Feb 2026).
// Do not edit the wording: these are other people's words, and each is publicly
// checkable against the profile linked beneath it.
const testimonials = [
  {
    quote:
      "We have been working with Crispin to improve our website user experience and SEO, increasing our inbound leads. We held introductory calls with various freelance SEO experts, but Crispin demonstrated the greatest knowledge by a long distance. He has since been easy to work with and very flexible. We've seen some great results since we started working with Crispin, with a noticeable increase in our inbound leads coming through the website as a result of the work and overall strategy developed.",
    name: "Jamie W.",
    company: "Senior Account Manager",
  },
  {
    quote:
      "We've worked with Crispin on a number of technical SEO projects. He's an extremely skilled practitioner as well as being an excellent communicator. We would highly recommend him to anyone looking for top end SEO consultancy.",
    name: "James G.",
    company: "Director of Digital & Strategy",
  },
  {
    quote:
      "I've worked with Crispin on a number of technical SEO projects and he's solid. He's easy to work with, communicates well, and just gets on with it. Genuine specialist, no nonsense. Would happily recommend him to anyone needing strong technical SEO support.",
    name: "Thomas J.",
    company: "Freelance SEO Consultant",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        title="SEO Consultant | Swansea, South Wales & UK-wide"
        subheading="Technical SEO and content strategy, measured against enquiries and revenue"
        primaryCta={{ label: "Get Free Audit", href: "/audit" }}
        secondaryCta={{ label: "Book Consultation", href: "/contact" }}
        tertiaryCta={{ label: "View Services", href: "/services" }}
        imageSrc="/images/headshot.jpg"
        imageAlt="Crispin Boden-Tebbutt, SEO Consultant"
      />

      {/* Trust signals */}
      <AnimateSection>
      <section className="relative border-t border-[var(--border)] py-16 bg-mesh bg-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-[var(--muted-foreground)]">
            Trusted by leading UK brands
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {[
              "Penguin Random House",
              "Imagination Technologies",
              "GoCompare",
              "Amber Energy",
            ].map((name) => (
              <div
                key={name}
                className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-6 py-3 text-center text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)]/30 hover:text-[var(--primary)]"
              >
                {name}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-12 gap-y-6 text-center text-sm text-[var(--muted-foreground)]">
            <div>
              <span className="block text-2xl font-bold text-[var(--accent)]">
                10
              </span>
              years in SEO
            </div>
            <div>
              <span className="block text-2xl font-bold text-[var(--accent)]">
                100+
              </span>
              projects delivered
            </div>
            <div>
              <span className="block text-2xl font-bold text-[var(--accent)]">
                UK-wide
              </span>
              serving businesses across the country
            </div>
            <div>
              <span className="block text-2xl font-bold text-[var(--accent)]">
                Technical + content
              </span>
              full-spectrum SEO expertise
            </div>
            <div>
              <span className="block text-2xl font-bold text-[var(--accent)]">
                Agency partner
              </span>
              white-label for leading UK agencies
            </div>
          </div>
        </div>
      </section>
      </AnimateSection>

      <AnimateSection delay={0.1}>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--primary)]">
            How I can help
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            One-off audits, ongoing retainers and the jobs in between. Every
            price is on the{" "}
            <Link href="/packages" className="text-[var(--accent)] hover:underline">
              packages page
            </Link>
            .
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View all services →
            </Link>
          </div>
        </div>
      </section>
      </AnimateSection>

      {testimonials.length > 0 && (
      <AnimateSection delay={0.1}>
      <section className="relative border-t border-[var(--border)] py-16 bg-mesh">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--primary)]">
            What clients say
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            Verified endorsements from past clients. Each one is checkable on my{" "}
            <a
              href={UPWORK_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              Upwork profile
            </a>
            .
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Testimonial
                key={i}
                quote={t.quote}
                name={t.name}
                company={t.company}
                sourceUrl={UPWORK_PROFILE}
                sourceLabel="Verified on Upwork"
              />
            ))}
          </div>
        </div>
      </section>
      </AnimateSection>
      )}

      {/* Local element */}
      <section className="border-t border-[var(--border)] py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[var(--muted-foreground)]">
            Based in Swansea, serving UK businesses
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative border-t border-[var(--border)] py-16 text-center bg-gradient-to-br from-[var(--accent)]/20 via-[var(--primary)] to-[var(--accent)]/10">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--primary)]">
            Ready to grow your organic traffic?
          </h2>
          <p className="mt-4 text-[var(--muted-foreground)]">
            Get a free audit or book a 30-minute consultation. No obligation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/audit"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Get Free Audit
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
