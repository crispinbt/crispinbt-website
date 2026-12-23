import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { BreadcrumbSchema, ServiceSchema } from "@/components/JsonLd";
import { RedirectListCheck } from "@/components/RedirectListCheck";
import { TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Site Migration SEO",
  description:
    "SEO for site migrations from a UK consultant. Every redirect mapped, tested before launch and checked again once you're live. £400 a day.",
};

const CONTACT = "/contact?service=site-migration";
const PATH = "/services/site-migration";
const GOOGLE_MOVES =
  "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes";

const stages = [
  {
    name: "Before launch",
    items: [
      "Crawl the current site, so the list covers every page that's really there.",
      "Match each old page to the closest new one, and test every redirect against the new site.",
      "Check page titles, internal links and tracking have come across.",
      "Give you a short list of anything that needs your decision.",
    ],
  },
  {
    name: "Launch day",
    items: [
      "Test the full redirect list again on the live site.",
      "Make sure the settings that hid the new site from Google have been switched off.",
      "Send Google the new sitemap, and tell it about the new address if you've changed domain.",
    ],
  },
  {
    name: "After launch",
    items: [
      "Watch Search Console for missing pages and drops.",
      "Compare search traffic with the same pages on the old site.",
      "Send your developer anything that needs fixing, most urgent first.",
    ],
  },
];

const timing = [
  {
    when: "You're still planning",
    what: "This is the best time to bring me in. I can say which pages need to survive before anyone designs them out.",
  },
  {
    when: "Launch is close",
    what: "I'll test the redirect list and the new site, then tell you what has to be fixed first and what can wait.",
  },
  {
    when: "You've launched and traffic has dropped",
    what: "I'll work out whether it's missing redirects, blocked pages, tracking or the normal dip that comes with a move.",
  },
];

const faqs = [
  {
    q: "Will we lose traffic?",
    a: "Expect some ups and downs. Google says they're normal during a move, and that a small or medium-sized site can take a few weeks for most pages to switch over. I can't promise there won't be a dip, but I can deal with the avoidable causes.",
  },
  {
    q: "How long should we keep the redirects?",
    a: "Google says at least a year, and longer if you can. If you've changed domain, keep paying for the old one too.",
  },
  {
    q: "Can we change the domain, design and platform at once?",
    a: "You can, but Google advises changing one thing at a time. If the date's fixed and it all has to go together, the testing matters more.",
  },
  {
    q: "What will it cost?",
    a: "It's £400 a day. The number of days depends on how many pages you have and how much is changing, and I'll tell you before you commit.",
  },
  {
    q: "Who sets up the redirects?",
    a: "Usually your developer. I'll give them a tested list in the format they need, and check it once it's in place.",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

export default function SiteMigrationPage() {
  return (
    <>
      <ServiceSchema
        name="Site migration SEO"
        description="Redirect mapping, pre-launch testing and post-launch checks for websites changing domain, platform or design."
        path={PATH}
      />
      <BreadcrumbSchema
        trail={[
          { name: "Services", path: "/services" },
          { name: "Site migrations", path: PATH },
        ]}
      />

      <section className="bg-mesh">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-start gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
              Site migration SEO, with every redirect tested before launch
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              If you&apos;re changing domain, platform or design, Google has to
              find all your pages again. I make sure the old addresses lead to
              the right new ones, and that nothing important gets left behind.
            </p>
            <p className="mt-6 text-lg text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--primary)]">£400 a day</strong>,
              with the number of days agreed before I start.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
                Tell me about your move
              </CTA>
              <p className="text-[var(--muted-foreground)]">
                Or call{" "}
                <a href={`tel:${TELEPHONE_E164}`} className={textLink}>{TELEPHONE_DISPLAY}</a>
              </p>
            </div>
          </div>
          <RedirectListCheck />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>What I do, and when</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-3">
            {stages.map((s) => (
              <div key={s.name}>
                <h3 className="text-xl font-semibold text-[var(--primary)]">{s.name}</h3>
                <ul className="mt-4 border-t border-[var(--border)]">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[var(--border)] py-4 leading-relaxed text-[var(--muted-foreground)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Figures are from the published migration case study. */}
      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} grid gap-8 py-16 sm:py-24 lg:grid-cols-[1.6fr_1fr] lg:items-end`}>
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Days from launch, 278 of 300 redirects led to a missing page
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              A software company was changing its name, domain and platform on a
              fixed date. The list looked fine in a spreadsheet, but it was
              written for pages that didn&apos;t exist on the new site. Another
              165 live pages weren&apos;t on it at all. The final list had 478
              redirects, and every one had been tested.
            </p>
          </div>
          <p className="lg:text-right">
            <Link
              href="/case-studies/migration-redirect-integrity"
              className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-medium text-[#0f172a] transition-colors hover:bg-[#ccfbf1] focus-visible:outline-white"
            >
              Read the case study
            </Link>
          </p>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={h2}>Where are you up to?</h2>
        <ul className="mt-12 border-t border-[var(--border)]">
          {timing.map((t) => (
            <li
              key={t.when}
              className="grid gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 lg:grid-cols-[1fr_1.7fr] lg:items-baseline"
            >
              <h3 className="text-xl font-semibold text-[var(--primary)]">{t.when}</h3>
              <p className="max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{t.what}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
          <div>
            <h2 className={h2}>Common questions</h2>
            <p className="mt-4 text-[var(--muted-foreground)]">
              Google&apos;s advice here comes from its{" "}
              <a href={GOOGLE_MOVES} target="_blank" rel="noopener noreferrer" className={textLink}>
                guide to moving a site
              </a>
              .
            </p>
          </div>
          <dl className="border-t border-[var(--border)]">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-[var(--border)] py-6">
                <dt className="text-lg font-semibold text-[var(--primary)]">{f.q}</dt>
                <dd className="mt-2 max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-mesh">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={`${h2} max-w-3xl`}>Got a launch date?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Send me the website, the date and what&apos;s changing. I&apos;ll
            tell you what I&apos;d check first and how many days it needs. If
            you&apos;re an agency, see{" "}
            <Link href="/agency-partners" className={textLink}>
              how I work with agencies
            </Link>
            .
          </p>
          <div className="mt-8">
            <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
              Tell me about your move
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
