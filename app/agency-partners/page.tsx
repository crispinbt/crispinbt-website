import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "White-Label SEO for Agencies",
  description:
    "White-label SEO for UK branding and digital agencies: technical audits, content strategy and client reporting, delivered under your name, at £350/day.",
};

export default function AgencyPartnersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-[var(--primary)]">
          Agency Partners
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
          Trusted by leading UK branding and digital agencies
        </p>
      </header>

      <div className="mt-16 space-y-12">
        <section>
          <h2 className="text-xl font-semibold text-[var(--primary)]">
            White-label SEO delivery
          </h2>
          <p className="mt-4 text-[var(--muted-foreground)]">
            I do white-label SEO for agencies who need extra hands, technical
            depth, or both. Your brand, your client relationship, my delivery.
            I already work this way with several agencies, so I&apos;m used to
            fitting into someone else&apos;s process.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--primary)]">
            Services for agencies
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[var(--muted-foreground)]">
            <li>White-label SEO delivery</li>
            <li>Technical audits</li>
            <li>Content strategy</li>
            <li>Client reporting (your templates)</li>
            <li>Reporting automation for your whole client book</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--primary)]">
            Why agencies use me
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[var(--muted-foreground)]">
            <li>Nearly a decade of SEO experience, without a hire</li>
            <li>Technical depth for the audits your team doesn&apos;t do often</li>
            <li>Capacity for busy months and one-off projects</li>
            <li>A published day rate (£350), so you can price your margin</li>
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--border)] bg-[var(--primary)]/5 p-8">
          <h2 className="text-xl font-semibold text-[var(--primary)]">
            Your clients stay yours
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            I work behind the scenes and never mention a third party unless
            you want me to. To see the kind of work first, have a look at the{" "}
            <Link href="/case-studies" className="text-[var(--accent)] hover:underline">
              case studies
            </Link>
            .
          </p>
        </section>
      </div>

      <div className="mt-16 text-center">
        <CTA href="/contact" variant="primary">
          Discuss Partnership
        </CTA>
      </div>
    </div>
  );
}
