import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Custom SEO Projects & Builds",
  description:
    "Website builds, one-off tools and SEO consultancy for UK businesses, scoped per project. Day rates £350–400.",
};

export default function CustomProjectsPage() {
  return (
    <ServiceLayout
      path="/services/custom-projects"
      title="Custom Projects"
      subtitle="Website builds, one-off tools and consultancy for anything that doesn't fit a package."
    >
      <h2>What it is</h2>
      <p>
        Anything that doesn&apos;t fit an audit or a retainer: a website
        build, migration support, a custom dashboard, a content project or a
        few days of advice. I quote it by the day or as a fixed scope,
        whichever suits the job.
      </p>

      <h2>Who it&apos;s for</h2>
      <p>
        Businesses with a specific job in mind: a new site, a migration, a
        reporting tool, or strategic advice without signing up to a
        retainer. Agencies needing white-label delivery can see the{" "}
        <Link href="/agency-partners" className="text-[var(--accent)] hover:underline">
          agency partners
        </Link>{" "}
        page.
      </p>

      <h2>The process</h2>
      <ol>
        <li>Scoping call to define requirements</li>
        <li>Proposal with timeline and cost</li>
        <li>Agreed milestones and deliverables</li>
        <li>Delivery with regular check-ins</li>
        <li>Handover and documentation</li>
      </ol>

      <h2>Deliverables</h2>
      <p>
        Agreed per project. That could be a new website, migration support,
        a custom tool, a consultancy report or a strategy document.
      </p>

      <h2>Typical timeline</h2>
      <p>Agreed per project. Day rates: £350–400/day.</p>

      <p className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--primary)]/5 p-4">
        <strong>Need something specific?</strong> Get in touch and I&apos;ll
        quote for it. No obligation.
      </p>
    </ServiceLayout>
  );
}
