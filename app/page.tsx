import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { RedirectMap } from "@/components/RedirectMap";
import { EMAIL, TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

const UPWORK_PROFILE = "https://www.upwork.com/freelancers/~0184beec6ba4ae1adf";

const clients = [
  "Penguin Random House",
  "Imagination Technologies",
  "GoCompare",
  "Amber Energy",
];

const moreStudies = [
  {
    href: "/case-studies/large-archive-audit",
    title: "A decision on every page of a 2,244-page blog",
    sector: "B2B software",
  },
  {
    href: "/case-studies/core-web-vitals-wordpress",
    title: "Finding what really slowed a WordPress site down",
    sector: "Local service business",
  },
  {
    href: "/case-studies/reporting-automation",
    title: "Client reports cut from hours to minutes",
    sector: "SEO agency",
  },
];

const situations = [
  {
    need: "Traffic has dropped, or never arrived",
    work: "A full technical audit, with the fixes in priority order.",
    price: "£1,200 to £1,800",
    href: "/services/technical-seo",
    link: "Technical SEO",
  },
  {
    need: "AI search names your competitors, not you",
    work: "I ask it your customers' questions, then find out why you're missing.",
    price: "£450",
    href: "/services/ai-search-audit",
    link: "AI search audit",
  },
  {
    need: "You're redesigning or moving domain",
    work: "Redirects planned and tested before launch, then checked after it.",
    price: "£400 a day",
    href: "/services/site-migration",
    link: "Site migrations",
  },
  {
    need: "You need to know what to publish",
    work: "Keyword research, a content plan and a three-month roadmap.",
    price: "£2,500 to £4,000",
    href: "/services/content-strategy",
    link: "Content strategy",
  },
  {
    need: "You have several locations",
    work: "Google Business Profiles, location pages and local links.",
    price: "£350 a day",
    href: "/services/local-seo",
    link: "Local SEO",
  },
  {
    need: "Reporting eats your week",
    work: "Scripts and data pipelines that do the repetitive part for you.",
    price: "£350 a day",
    href: "/services/seo-automation",
    link: "SEO automation",
  },
];

// Verbatim from the verified testimonials on the Upwork profile (all Feb 2026).
// Do not edit the wording: these are other people's words, and each is publicly
// checkable against the profile linked beneath them.
const leadTestimonial = {
  quote:
    "We've worked with Crispin on a number of technical SEO projects. He's an extremely skilled practitioner as well as being an excellent communicator. We would highly recommend him to anyone looking for top end SEO consultancy.",
  name: "James G.",
  company: "Director of Digital & Strategy",
};
const testimonials = [
  {
    quote:
      "We have been working with Crispin to improve our website user experience and SEO, increasing our inbound leads. We held introductory calls with various freelance SEO experts, but Crispin demonstrated the greatest knowledge by a long distance. He has since been easy to work with and very flexible. We've seen some great results since we started working with Crispin, with a noticeable increase in our inbound leads coming through the website as a result of the work and overall strategy developed.",
    name: "Jamie W.",
    company: "Senior Account Manager",
  },
  {
    quote:
      "I've worked with Crispin on a number of technical SEO projects and he's solid. He's easy to work with, communicates well, and just gets on with it. Genuine specialist, no nonsense. Would happily recommend him to anyone needing strong technical SEO support.",
    name: "Thomas J.",
    company: "Freelance SEO Consultant",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

/** A labelled bar whose length is a share of the full width. */
function Bar({ label, value, share, tone }: { label: string; value: string; share: number; tone: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-[var(--muted-foreground)]">{label}</span>
        <span className="font-semibold text-[var(--primary)]">{value}</span>
      </div>
      <div className="mt-2 h-7 bg-[var(--border)]">
        <div className="h-full" style={{ width: `${share}%`, background: tone }} />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="bg-mesh">
        <div className={`${wrap} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
              SEO consultant for migrations, traffic drops and technical problems
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              I&apos;m Crispin. I work out what&apos;s really holding a website
              back, then give your team fixes they can act on. I&apos;m based in
              Swansea and work with businesses and agencies across the UK.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CTA href="/audit" variant="primary" className="min-h-12 px-6 text-base">
                Get a free audit
              </CTA>
              <CTA href="/case-studies" variant="secondary" className="min-h-12 px-6 text-base">
                See the case studies
              </CTA>
            </div>
          </div>
          <RedirectMap />
        </div>
      </section>

      <section className="border-y border-[var(--border)]">
        <div className={`${wrap} flex flex-col gap-x-10 gap-y-4 py-8 lg:flex-row lg:items-center lg:justify-between`}>
          <h2 className="text-sm text-[var(--muted-foreground)]">Trusted by</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-3 text-lg font-semibold text-[var(--primary)]">
            {clients.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={`${h2} max-w-2xl`}>The obvious answer is often the wrong one</h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
          So I test it before anyone spends money on it. Two examples from
          software companies:
        </p>

        <article className="mt-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <Bar label="Visits from Google" value="down 19%" share={81} tone="var(--accent)" />
            <Bar label="Visits recorded in analytics" value="down 59%" share={41} tone="var(--error)" />
            <p className="text-sm text-[var(--muted-foreground)]">
              What was left of each, compared with the period before.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[var(--primary)]">
              Most of the lost traffic wasn&apos;t lost
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted-foreground)]">
              A new cookie banner had stopped analytics from counting most new
              visitors. Behind it was a separate, real decline that had started
              weeks earlier, and most of that came from the homepage.
            </p>
            <p className="mt-4">
              <Link href="/case-studies/tracking-break-vs-decline" className={textLink}>
                Read the tracking case study
              </Link>
            </p>
          </div>
        </article>

        <article className="mt-16 grid items-center gap-8 border-t border-[var(--border)] pt-16 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <Bar label="Page-number addresses, already blocked" value="7,127 of 9,200" share={(7127 / 9200) * 100} tone="var(--accent)" />
            <p className="mt-6 text-sm text-[var(--muted-foreground)]">
              Every address Google had shown in 16 months, sorted by type.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[var(--primary)]">
              The 30,000-page emergency that needed no fix
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted-foreground)]">
              Google was reporting close to 30,000 pages as not indexed. Every
              real content page I inspected was fine, so I told the client to
              leave it alone and showed them the evidence.
            </p>
            <p className="mt-4">
              <Link href="/case-studies/indexation-diagnosis" className={textLink}>
                Read the indexing case study
              </Link>
            </p>
          </div>
        </article>

        <ul className="mt-16 border-t border-[var(--border)]">
          {moreStudies.map((s) => (
            <li key={s.href} className="border-b border-[var(--border)]">
              <Link
                href={s.href}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <span className="text-lg font-semibold text-[var(--primary)] underline-offset-4 group-hover:underline">
                  {s.title}
                </span>
                <span className="text-sm text-[var(--muted-foreground)]">{s.sector}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>What do you need help with?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            My prices are published, so you can see roughly what it&apos;ll cost
            before we talk.
          </p>
          <ul className="mt-12 border-t border-[var(--border)]">
            {situations.map((s) => (
              <li
                key={s.need}
                className="grid gap-x-8 gap-y-2 border-b border-[var(--border)] py-6 lg:grid-cols-[1.1fr_1.3fr_10rem_9rem] lg:items-baseline"
              >
                <h3 className="text-lg font-semibold text-[var(--primary)]">{s.need}</h3>
                <p className="text-[var(--muted-foreground)]">{s.work}</p>
                <p className="font-semibold tabular-nums text-[var(--primary)]">{s.price}</p>
                <p>
                  <Link href={s.href} className={textLink}>{s.link}</Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[var(--muted-foreground)]">
            Want someone on it every month? That&apos;s £350 a day.{" "}
            <Link href="/packages" className={textLink}>See all pricing</Link>
          </p>
        </div>
      </section>

      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end`}>
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Run an agency? I&apos;ll work under your name
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              Technical audits, strategy and reporting in your templates, at a
              published £350 a day so you can price your margin. Your clients
              stay yours.
            </p>
          </div>
          <p className="lg:text-right">
            <Link
              href="/agency-partners"
              className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-medium text-[#0f172a] transition-colors hover:bg-[#ccfbf1] focus-visible:outline-white"
            >
              How agency work runs
            </Link>
          </p>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={h2}>What clients say</h2>
        <blockquote className="mt-10 max-w-5xl">
          <p className="text-pretty text-2xl font-medium leading-snug text-[var(--primary)] sm:text-3xl">
            &ldquo;{leadTestimonial.quote}&rdquo;
          </p>
          <footer className="mt-5 text-[var(--muted-foreground)]">
            <span className="font-semibold text-[var(--primary)]">{leadTestimonial.name}</span>, {leadTestimonial.company}
          </footer>
        </blockquote>
        <div className="mt-14 grid gap-12 border-t border-[var(--border)] pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {testimonials.map((t) => (
            <blockquote key={t.name}>
              <p className="leading-relaxed text-[var(--muted-foreground)]">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-sm text-[var(--muted-foreground)]">
                <span className="font-semibold text-[var(--primary)]">{t.name}</span>, {t.company}
              </footer>
            </blockquote>
          ))}
        </div>
        <p className="mt-10 text-sm text-[var(--muted-foreground)]">
          All three are verified on my{" "}
          <a href={UPWORK_PROFILE} target="_blank" rel="noopener noreferrer" className={textLink}>
            Upwork profile
          </a>
          .
        </p>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} grid gap-10 py-20 sm:py-28 md:grid-cols-[minmax(0,20rem)_1fr] md:items-center md:gap-16`}>
          <Image
            src="/images/headshot.jpg"
            alt="Crispin Boden-Tebbutt"
            width={640}
            height={640}
            sizes="(min-width: 768px) 320px, 100vw"
            className="aspect-square w-full max-w-xs rounded-lg object-cover"
          />
          <div>
            <h2 className={h2}>You&apos;ll deal with me, start to finish</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              I started out as a journalist at the BBC and ITV, and I&apos;ve
              now worked in search for over 10 years. I do the work myself,
              explain it in plain English, and I&apos;ll tell you if something
              isn&apos;t worth fixing.
            </p>
            <p className="mt-6">
              <Link href="/about" className={textLink}>More about me</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-mesh">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={`${h2} max-w-3xl`}>Send me your website and I&apos;ll take a look</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            You&apos;ll get a short written summary of what I&apos;d fix first
            and why. It&apos;s free, and there&apos;s no obligation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CTA href="/audit" variant="primary" className="min-h-12 px-6 text-base">
              Get a free audit
            </CTA>
            <p className="text-[var(--muted-foreground)]">
              Or call{" "}
              <a href={`tel:${TELEPHONE_E164}`} className={textLink}>{TELEPHONE_DISPLAY}</a>{" "}
              or{" "}
              <a href={`mailto:${EMAIL}`} className={textLink}>email me</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
