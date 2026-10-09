import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Content Strategy for SEO",
  description:
    "Content strategy for UK businesses, planned from search data: keyword clusters, hub-and-spoke architecture, E-E-A-T and a roadmap your team can follow.",
};

export default function ContentStrategyPage() {
  return (
    <ServiceLayout
      path="/services/content-strategy"
      title="Content Strategy"
      subtitle="Content plans built around what your customers search for, with each page supporting the others."
    >
      <h2>What it is</h2>
      <p>
        Content strategy matches what you publish to what people actually
        search for. I group keywords by intent, plan hub pages and the pages
        that support them, and make sure each piece shows who wrote it and
        why they know. The aim is enquiries, not just traffic.
      </p>

      <h2>Who it&apos;s for</h2>
      <p>
        B2B, SaaS and professional services businesses, especially where the
        blog has grown without a plan. It suits teams who are ready to put
        time into content and want to know what to write first, and what to
        stop writing.
      </p>

      <h2>The process</h2>
      <ol>
        <li>Keyword research and search intent mapping</li>
        <li>Competitor content gap analysis</li>
        <li>Hub-and-spoke architecture design</li>
        <li>Topical authority mapping</li>
        <li>Prioritisation (RICE or similar)</li>
        <li>Content briefs and implementation guidance</li>
      </ol>

      <h2>Deliverables</h2>
      <ul>
        <li>Content architecture document</li>
        <li>3–6 month content roadmap</li>
        <li>Keyword clusters and briefs</li>
        <li>E-E-A-T and UX recommendations</li>
      </ul>

      <h2>Typical timeline</h2>
      <p>Strategy phase: 3–4 weeks. The roadmap can run 6 months or more.</p>

      <h2>Related work</h2>
      <ul>
        <li>
          <Link href="/case-studies/large-archive-audit" className="text-[var(--accent)] hover:underline">
          Auditing a 2,244-URL content archive
        </Link>
        </li>
        <li>
          <Link href="/case-studies/saas-topical-authority" className="text-[var(--accent)] hover:underline">
          SaaS topical authority building
        </Link>
        </li>
      </ul>
    </ServiceLayout>
  );
}
