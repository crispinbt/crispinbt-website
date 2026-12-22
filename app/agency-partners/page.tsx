import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { ServiceSchema } from "@/components/JsonLd";
import { WhiteLabelSample } from "@/components/WhiteLabelSample";
import { TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

export const metadata: Metadata = {
  title: "White-Label SEO for Agencies",
  description:
    "White-label technical SEO for UK agencies: audits, migrations, content strategy and reporting in your branding, from a freelance specialist at £350 a day.",
};

const CONTACT = "/contact?service=agency-partnership";

const work = [
  {
    name: "White-label SEO audits",
    detail:
      "A full technical audit in your template, with the evidence behind each problem and the fixes in priority order.",
    proof: "Auditing 2,244 blog pages",
    href: "/case-studies/large-archive-audit",
  },
  {
    name: "Site migrations",
    detail:
      "Redirects planned and tested before a redesign, rebrand or domain move, so your build team knows what's safe to launch.",
    proof: "Fixing 278 broken redirects",
    href: "/case-studies/migration-redirect-integrity",
  },
  {
    name: "Traffic drops",
    detail:
      "When a client's numbers fall, I work out whether it's rankings, tracking or something else, so you can answer them with evidence.",
    proof: "A tracking fault behind a traffic drop",
    href: "/case-studies/tracking-break-vs-decline",
  },
  {
    name: "Content strategy",
    detail:
      "Keyword research, content audits and page-by-page plans your writers can work from.",
    proof: null,
    href: "/services/content-strategy",
  },
  {
    name: "Reporting",
    detail:
      "Monthly reports in your format, or an automated setup that builds them for every client you have.",
    proof: "Reports cut from hours to minutes",
    href: "/case-studies/reporting-automation",
  },
];

const steps = [
  {
    title: "You send the brief",
    body: "The website, what your client is worried about and when you need it.",
  },
  {
    title: "I send a scope",
    body: "What I'll cover, how many days it'll take and the date you'll have it.",
  },
  {
    title: "I do the work",
    body: "If I find something that changes the scope, I'll check with you before I spend time on it.",
  },
  {
    title: "You present it",
    body: "It arrives in your branding, and I'll go through it with you first so you can answer questions on it.",
  },
];

const faqs = [
  {
    q: "Will you speak to our clients?",
    a: "Only if you want me to. I can stay in the background, or join calls and emails as part of your team.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. I won't name your agency or your clients anywhere without your permission either.",
  },
  {
    q: "What do you need from us?",
    a: "Usually read-only access to Search Console and analytics, your report template and the name of whoever looks after the website. I can start with less if access takes a while.",
  },
  {
    q: "Do you do one-off jobs?",
    a: "Yes. It can be a single audit, cover for a busy month or a set number of days every month.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, for repetitive work like sorting large sets of data. I check the findings against the source myself, and I decide what goes in the report.",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

export default function AgencyPartnersPage() {
  return (
    <>
      <ServiceSchema
        name="White-label SEO for agencies"
        description="Technical SEO audits, migrations, content strategy and reporting, delivered in an agency's own branding."
        path="/agency-partners"
      />
      <section className="bg-mesh">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-start gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
              White-label SEO for agencies, in your branding
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              I&apos;m a technical SEO specialist you can bring in when a job
              needs more depth or more hands than your team has. I do the work,
              you present it, and your clients stay yours.
            </p>
            <p className="mt-6 text-lg text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--primary)]">£350 a day</strong>,
              so you can price your margin before you quote.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
                Send me a brief
              </CTA>
              <p className="text-[var(--muted-foreground)]">
                Or call{" "}
                <a href={`tel:${TELEPHONE_E164}`} className={textLink}>{TELEPHONE_DISPLAY}</a>
              </p>
            </div>
          </div>
          <WhiteLabelSample />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>What agencies hand over to me</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Some of the case studies here were agency work, so the clients
            aren&apos;t named.
          </p>
          <ul className="mt-12 border-t border-[var(--border)]">
            {work.map((w) => (
              <li
                key={w.name}
                className="grid gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 lg:grid-cols-[1fr_1.7fr_1.1fr] lg:items-baseline"
              >
                <h3 className="text-xl font-semibold text-[var(--primary)]">{w.name}</h3>
                <p className="leading-relaxed text-[var(--muted-foreground)]">{w.detail}</p>
                <p>
                  <Link href={w.href} className={textLink}>
                    {w.proof ? `Case study: ${w.proof}` : "How I plan content"}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={h2}>How a job runs</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-[var(--accent)] pt-5">
              <h3 className="text-xl font-semibold text-[var(--primary)]">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-[var(--muted-foreground)]">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Verbatim from the Upwork profile. Do not edit the wording. */}
      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} py-16 sm:py-24`}>
          <blockquote className="max-w-5xl">
            <p className="text-pretty text-2xl font-medium leading-snug sm:text-3xl">
              &ldquo;We&apos;ve worked with Crispin on a number of technical SEO
              projects. He&apos;s an extremely skilled practitioner as well as
              being an excellent communicator. We would highly recommend him to
              anyone looking for top end SEO consultancy.&rdquo;
            </p>
            <footer className="mt-5">
              <span className="font-semibold">James G.</span>, Director of
              Digital &amp; Strategy.{" "}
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
        <h2 className={h2}>Questions agencies ask</h2>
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
          <h2 className={`${h2} max-w-3xl`}>Got a client job you could use a hand with?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Send me the website and the problem. I&apos;ll tell you whether I
            can help, how many days it needs and when you&apos;d have it.
          </p>
          <div className="mt-8">
            <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
              Send me a brief
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
