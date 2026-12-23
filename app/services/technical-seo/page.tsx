import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { FixOrLeave } from "@/components/FixOrLeave";
import { BreadcrumbSchema, ServiceSchema } from "@/components/JsonLd";
import { TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Technical SEO Audit, from £1,200",
  description:
    "A technical SEO audit by a UK consultant: what's holding your site back, what to fix first and what to leave alone. £1,200 to £1,800, in two to three weeks.",
};

const CONTACT = "/contact?service=technical-seo";
const PATH = "/services/technical-seo";

const checks = [
  {
    name: "Can Google find your pages?",
    detail:
      "I crawl the whole site for broken links, redirect problems, blocked pages and pages nothing links to.",
  },
  {
    name: "Are the right ones indexed?",
    detail:
      "I compare what's on your site with what Google has kept, and find out why anything important is missing.",
  },
  {
    name: "Are they quick enough?",
    detail:
      "I measure your main page types against Google's Core Web Vitals and find what's slowing them down.",
  },
  {
    name: "Does Google understand them?",
    detail:
      "Titles, headings, internal links, duplicate pages and structured data, on the pages that bring in business.",
  },
  {
    name: "What are you missing out on?",
    detail:
      "Keyword research and a comparison with your competitors, so you can see which searches they appear for and you don't.",
  },
];

const starts = [
  {
    when: "Your traffic has dropped",
    what: "I'll check that the drop is real first, then work out which pages it came from and why.",
    href: "/case-studies/tracking-break-vs-decline",
    link: "Case study: a tracking fault behind a traffic drop",
  },
  {
    when: "Google isn't indexing your pages",
    what: "Some pages are meant to be left out. I'll separate those from the ones that are costing you visitors.",
    href: "/case-studies/indexation-diagnosis",
    link: "Case study: 30,000 pages not indexed",
  },
  {
    when: "Your site has got too big to manage",
    what: "I can go through every page and tell you what to keep, merge, rewrite or remove. I'd quote for that separately.",
    href: "/case-studies/large-archive-audit",
    link: "Case study: auditing 2,244 blog pages",
  },
  {
    when: "You're about to redesign or move",
    what: "That's a different job, because the redirects need testing before you launch.",
    href: "/services/site-migration",
    link: "Site migrations",
  },
];

const faqs = [
  {
    q: "What decides the price?",
    a: "Mostly how big the site is and how many different types of page it has. I'll give you a fixed price between £1,200 and £1,800 before I start.",
  },
  {
    q: "What do I get at the end?",
    a: "A written report with the evidence behind each problem, a list of fixes in priority order that your developer can work from, and a call to go through it.",
  },
  {
    q: "How is it different from the free audit?",
    a: "The free one is a quick look and a short summary. This one covers the whole site, with the evidence and instructions to fix what I find.",
  },
  {
    q: "Can you make the fixes as well?",
    a: "Yes. It's £400 a day for one-off work or £350 a day if you want me every month. I can also brief your developer and check the work afterwards.",
  },
  {
    q: "What do you need from me?",
    a: "Read-only access to Search Console and analytics, and the name of whoever looks after the website.",
  },
  {
    q: "Will it get me to number one?",
    a: "I can't promise that, and nobody can. It'll tell you what's in the way and what's worth doing about it.",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

export default function TechnicalSEOPage() {
  return (
    <>
      <ServiceSchema
        name="Technical SEO audit"
        description="A full technical SEO audit with keyword research, competitor analysis and fixes in priority order."
        path={PATH}
      />
      <BreadcrumbSchema
        trail={[
          { name: "Services", path: "/services" },
          { name: "Technical SEO", path: PATH },
        ]}
      />

      <section className="bg-mesh">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-start gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
              A technical SEO audit that shows what to fix and what to leave alone
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              SEO tools will give you hundreds of warnings. I work out which
              ones are costing you visitors, show you the evidence and put the
              fixes in order.
            </p>
            <p className="mt-6 text-lg text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--primary)]">£1,200 to £1,800</strong>,
              and it takes two to three weeks.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
                Ask for an audit
              </CTA>
              <p className="text-[var(--muted-foreground)]">
                Or call{" "}
                <a href={`tel:${TELEPHONE_E164}`} className={textLink}>{TELEPHONE_DISPLAY}</a>
              </p>
            </div>
          </div>
          <FixOrLeave />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>What the audit covers</h2>
          <ul className="mt-12 border-t border-[var(--border)]">
            {checks.map((c) => (
              <li
                key={c.name}
                className="grid gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 lg:grid-cols-[1fr_1.7fr] lg:items-baseline"
              >
                <h3 className="text-xl font-semibold text-[var(--primary)]">{c.name}</h3>
                <p className="max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={h2}>What&apos;s brought you here?</h2>
        <ul className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {starts.map((s) => (
            <li key={s.when} className="border-t-2 border-[var(--accent)] pt-5">
              <h3 className="text-xl font-semibold text-[var(--primary)]">{s.when}</h3>
              <p className="mt-2 leading-relaxed text-[var(--muted-foreground)]">{s.what}</p>
              <p className="mt-3">
                <Link href={s.href} className={textLink}>{s.link}</Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Verbatim from the Upwork profile. Do not edit the wording. */}
      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} py-16 sm:py-24`}>
          <blockquote className="max-w-5xl">
            <p className="text-pretty text-2xl font-medium leading-snug sm:text-3xl">
              &ldquo;I&apos;ve worked with Crispin on a number of technical SEO
              projects and he&apos;s solid. He&apos;s easy to work with,
              communicates well, and just gets on with it. Genuine specialist,
              no nonsense. Would happily recommend him to anyone needing strong
              technical SEO support.&rdquo;
            </p>
            <footer className="mt-5">
              <span className="font-semibold">Thomas J.</span>, Freelance SEO
              Consultant.{" "}
              <a
                href="https://www.upwork.com/freelancers/~0184beec6ba4ae1adf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 focus-visible:outline-white"
              >
                Verified on Upwork
              </a>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className={`${wrap} grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <h2 className={h2}>Common questions</h2>
        <dl className="border-t border-[var(--border)]">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-[var(--border)] py-6">
              <dt className="text-lg font-semibold text-[var(--primary)]">{f.q}</dt>
              <dd className="mt-2 max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-[var(--border)] bg-mesh">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={`${h2} max-w-3xl`}>Not sure you need a full audit?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Start with the free one. I&apos;ll take a quick look and tell you
            whether there&apos;s enough wrong to be worth paying for.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTA href="/audit" variant="primary" className="min-h-12 px-6 text-base">
              Get a free audit
            </CTA>
            <CTA href={CONTACT} variant="secondary" className="min-h-12 px-6 text-base">
              Ask about the full audit
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
