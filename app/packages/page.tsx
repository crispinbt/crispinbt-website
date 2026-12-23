import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { DayRate } from "@/components/DayRate";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

export const metadata: Metadata = {
  title: "SEO Pricing: Audits, Strategy and Day Rates",
  description:
    "What SEO costs with a UK freelance consultant: technical audits from £1,200, AI search audits at £450, strategy from £2,500 and work from £350 a day.",
};

const fixed = [
  {
    name: "Technical SEO audit",
    what: "What's holding your site back and what to fix first, with keyword research and a competitor comparison. Takes two to three weeks.",
    price: "£1,200 to £1,800",
    href: "/services/technical-seo",
    link: "What it covers",
  },
  {
    name: "SEO strategy",
    what: "Everything in the technical audit, plus a content plan, a three-month roadmap and help putting it into practice.",
    price: "£2,500 to £4,000",
    href: "/services/content-strategy",
    link: "How I plan content",
  },
  {
    name: "AI search visibility audit",
    what: "Whether ChatGPT, Perplexity and Google's AI Mode name you or a competitor, and what to do about it.",
    price: "£450",
    href: "/services/ai-search-audit",
    link: "What it covers",
  },
  {
    name: "Local visibility audit",
    what: "How a local business shows up on Google and what to fix. It's £195 for the first ten businesses, then £295.",
    price: "£195",
    href: "/local-audit",
    link: "What it covers",
  },
];

const daily = [
  { name: "Site migrations", price: "£400 a day", href: "/services/site-migration" },
  { name: "Fixes after an audit", price: "£400 a day", href: "/services/technical-seo" },
  { name: "Local SEO for several locations", price: "£350 a day", href: "/services/local-seo" },
  { name: "SEO automation and reporting", price: "£350 a day", href: "/services/seo-automation" },
  { name: "Work for agencies, one-off or monthly", price: "£350 a day", href: "/agency-partners" },
];

const faqs = [
  {
    q: "Is there VAT on top?",
    a: "No. I'm not VAT registered, so the price you see is the price you pay.",
  },
  {
    q: "Why do some prices have a range?",
    a: "It depends mostly on how big your website is. I'll look at it first and give you one fixed price before I start.",
  },
  {
    q: "What if you find more work along the way?",
    a: "I'll check with you before I spend time on it. You won't get a bigger bill than you agreed to.",
  },
  {
    q: "Do I have to sign up every month?",
    a: "No. You can have an audit and stop there.",
  },
  {
    q: "What about websites and social media?",
    a: "I'll quote for those, because no two are the same. Tell me what you need and I'll send you a price.",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Pricing", path: "/packages" }]} />

      <section className="bg-mesh">
        <div className={`${wrap} pt-14 pb-20 sm:pt-20 sm:pb-28`}>
          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
            SEO pricing, without having to ask
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted-foreground)]">
            Audits and strategy have a fixed price. Most other work is by the
            day, and we agree how many days before I start.
          </p>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-[var(--primary)]">
            Fixed price
          </h2>
          <ul className="mt-6 border-t border-[var(--border)]">
            {fixed.map((f) => (
              <li
                key={f.name}
                className="grid gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 lg:grid-cols-[1fr_1.5fr_13rem_9rem] lg:items-baseline"
              >
                <h3 className="text-xl font-semibold text-[var(--primary)]">{f.name}</h3>
                <p className="max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{f.what}</p>
                <p className="text-xl font-bold tabular-nums text-[var(--primary)]">{f.price}</p>
                <p>
                  <Link href={f.href} className={textLink} aria-label={`${f.link}: ${f.name}`}>
                    {f.link}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-20`}>
          <div>
            <h2 className={h2}>By the day</h2>
            <p className="mt-4 max-w-xl text-lg text-[var(--muted-foreground)]">
              One-off work is £400 a day. If you want me every month, it&apos;s
              £350.
            </p>
            <ul className="mt-10 border-t border-[var(--border)]">
              {daily.map((d) => (
                <li
                  key={d.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[var(--border)] py-4"
                >
                  <Link href={d.href} className={textLink}>{d.name}</Link>
                  <span className="font-semibold tabular-nums text-[var(--primary)]">{d.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <CTA href="/contact?service=monthly-seo" variant="secondary" className="min-h-12 px-6 text-base">
                Ask about monthly work
              </CTA>
            </p>
          </div>
          <DayRate />
        </div>
      </section>

      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.6fr_1fr] lg:items-end`}>
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Not sure what you need?
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              Start with the free audit. I&apos;ll take a quick look at your
              website and tell you what I&apos;d fix first. If there isn&apos;t
              enough wrong to be worth paying for, I&apos;ll say so.
            </p>
          </div>
          <p className="lg:text-right">
            <Link
              href="/audit"
              className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-medium text-[#0f172a] transition-colors hover:bg-[#ccfbf1] focus-visible:outline-white"
            >
              Get a free audit
            </Link>
          </p>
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
          <h2 className={`${h2} max-w-3xl`}>Want an exact price?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Send me your website and what you need done, and I&apos;ll come
            back to you within one working day.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CTA href="/contact" variant="primary" className="min-h-12 px-6 text-base">
              Ask for a price
            </CTA>
            <p className="text-[var(--muted-foreground)]">
              Or call{" "}
              <a href={`tel:${TELEPHONE_E164}`} className={textLink}>{TELEPHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
