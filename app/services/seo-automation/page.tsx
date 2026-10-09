import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "SEO Automation & Tooling",
  description:
    "SEO automation for in-house teams and agencies: scripts, API reporting pipelines, dashboards and cloud crawling that take the repetitive work off your team.",
};

export default function SEOAutomationPage() {
  return (
    <ServiceLayout
      path="/services/seo-automation"
      title="SEO Automation"
      subtitle="Scripts, API pipelines and reporting that take the repetitive work off your team."
    >
      <h2>What it is</h2>
      <p>
        SEO automation is the scripts, dashboards and reporting pipelines
        that do the repetitive work for you. I pull data straight from
        Search Console, GA4 and crawl tools through their APIs, so reports
        build themselves. A failed pull shows up as an error, not as a quiet
        gap in a spreadsheet.
      </p>

      <h2>Who it&apos;s for</h2>
      <p>
        In-house teams and agencies who run the same audits, reports or data
        pulls by hand every month. It pays off fastest on large sites,
        multiple properties or a full book of retainer clients.
      </p>

      <h2>The process</h2>
      <ol>
        <li>Discovery: identify repetitive tasks and data gaps</li>
        <li>Design: scope automation or tool requirements</li>
        <li>Build: scripts, APIs, dashboards or custom tools</li>
        <li>Deploy and document</li>
        <li>Iterate based on use</li>
      </ol>

      <h2>Deliverables</h2>
      <ul>
        <li>Custom scripts or tools</li>
        <li>Documentation and handover</li>
        <li>Integration with existing workflows</li>
        <li>Ongoing support (optional retainer)</li>
      </ul>

      <h2>Typical timeline</h2>
      <p>Depends on the scope. Small automations take days. Full tooling takes weeks to months.</p>

      <h2>Related work</h2>
      <ul>
        <li>
          <Link href="/case-studies/reporting-automation" className="text-[var(--accent)] hover:underline">
          SEO reporting automation and cloud crawling
        </Link>
        </li>
      </ul>
    </ServiceLayout>
  );
}
