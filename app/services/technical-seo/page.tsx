import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Technical SEO Audits",
  description:
    "Technical SEO audits, site health checks and Core Web Vitals optimisation. Fix crawlability, indexing and technical foundations.",
};

export default function TechnicalSEOPage() {
  return (
    <ServiceLayout
      path="/services/technical-seo"
      title="Technical SEO"
      subtitle="Site audits, indexing and Core Web Vitals. I fix the foundations first, because everything else sits on them."
    >
      <h2>What it is</h2>
      <p>
        Technical SEO is whether Google can crawl your site, index the pages
        that matter and understand what each one is about. It covers site
        structure, redirects, speed, schema and the on-page basics. If those
        are broken, good content won&apos;t rank, however much work went
        into it.
      </p>

      <h2>Who it&apos;s for</h2>
      <p>
        Sites where traffic has flattened or dropped, pages aren&apos;t
        getting indexed, or a migration is coming up. It matters most on
        e-commerce, SaaS and large content sites, where one template problem
        repeats across thousands of URLs. If you&apos;re about to move or
        rebuild, see{" "}
        <Link href="/services/site-migration" className="text-[var(--accent)] hover:underline">
          site migrations
        </Link>
        .
      </p>
      <p>
        Not sure it&apos;s technical? The{" "}
        <Link href="/audit" className="text-[var(--accent)] hover:underline">
          free audit
        </Link>{" "}
        is a quick first look.
      </p>

      <h2>The process</h2>
      <ol>
        <li>Full crawl and technical audit</li>
        <li>Indexation and crawlability analysis</li>
        <li>Core Web Vitals and performance review</li>
        <li>Structured data and schema audit</li>
        <li>Prioritised recommendations your developers can work from</li>
        <li>Implementation support (optional)</li>
      </ol>

      <h2>Deliverables</h2>
      <ul>
        <li>Technical audit report with findings</li>
        <li>Prioritised action list (RICE-weighted)</li>
        <li>Keyword research and gap analysis</li>
        <li>Competitor benchmark (optional)</li>
      </ul>

      <h2>Typical timeline</h2>
      <p>2–3 weeks for a full audit. Implementation depends on the scope.</p>

      <h2>Related work</h2>
      <ul>
        <li>
          <Link href="/case-studies/indexation-diagnosis" className="text-[var(--accent)] hover:underline">
          Diagnosing 30,000 not indexed pages
        </Link>
        </li>
        <li>
          <Link href="/case-studies/migration-redirect-integrity" className="text-[var(--accent)] hover:underline">
          Domain migration and redirect integrity
        </Link>
        </li>
        <li>
          <Link href="/case-studies/core-web-vitals-wordpress" className="text-[var(--accent)] hover:underline">
          Core Web Vitals on a WordPress build
        </Link>
        </li>
      </ul>
    </ServiceLayout>
  );
}
