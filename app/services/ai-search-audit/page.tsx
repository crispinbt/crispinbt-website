import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { BreadcrumbSchema, ServiceSchema } from "@/components/JsonLd";
import { RobotsCheck } from "@/components/RobotsCheck";
import { TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

export const metadata: Metadata = {
  title: "AI Search Visibility Audit, £450",
  description:
    "Find out whether ChatGPT, Perplexity and Google's AI Mode name you or a competitor, why, and what to fix first. A £450 audit by a UK SEO consultant.",
};

const CONTACT = "/contact?service=ai-search-audit";
const PATH = "/services/ai-search-audit";

const covers = [
  {
    name: "Who gets named",
    detail:
      "We agree 10 questions your customers would ask. I put each one to ChatGPT, Perplexity and Google's AI Mode three times, so you get 90 answers and a count of how often you and your competitors come up.",
  },
  {
    name: "Where the answers come from",
    detail:
      "Which websites they link to, whether any are yours, and which ones you could realistically get onto.",
  },
  {
    name: "Whether they can read your site",
    detail:
      "Your robots.txt file, your firewall, and any text that only appears once a page's code has run, which some AI tools can't see.",
  },
  {
    name: "What Google already shows you",
    detail:
      "Search Console now reports clicks from Google's AI answers, once a site has had enough views in them. I'll go through yours, and check nobody has opted you out.",
  },
  {
    name: "What to fix first",
    detail:
      "A short written report with the fixes in order, and a call to go through it. If there's nothing worth fixing, I'll say so.",
  },
];

const extras = [
  {
    name: "Special files for AI",
    detail:
      "Google says you don't need to create any new AI files or markup to appear in its search results, and that includes its AI answers.",
    href: "https://developers.google.com/search/docs/appearance/ai-features",
    link: "Google's guidance",
  },
  {
    name: "Extra structured data",
    detail:
      "It still helps with some ordinary Google results, but Google says its AI search doesn't require it.",
    href: "https://developers.google.com/search/docs/appearance/ai-features",
    link: "Google's guidance",
  },
  {
    name: "Blocking everything to avoid AI training",
    detail:
      "You can keep your content out of OpenAI's training and still appear in ChatGPT search. They're separate settings, so check which one you're changing.",
    href: "https://developers.openai.com/api/docs/bots",
    link: "OpenAI's guidance",
  },
];

const steps = [
  {
    title: "You tell me who you sell to",
    body: "Your website, your main competitors and what customers usually ask before they buy.",
  },
  {
    title: "We agree the 10 questions",
    body: "I'll draft them and you change anything that doesn't sound like your customers.",
  },
  {
    title: "I run the audit",
    body: "It takes up to five working days from when you approve the questions.",
  },
  {
    title: "We go through it",
    body: "You'll get the report, all 90 answers and a call to talk through what to do next.",
  },
];

const faqs = [
  {
    q: "Can you get me into ChatGPT's answers?",
    a: "I can't guarantee it, and neither can anyone else. I can find what's working against you and tell you what's worth changing.",
  },
  {
    q: "Why ask each question three times?",
    a: "Because the answers change. You can be named once and missing the next time, so a single check doesn't tell you much.",
  },
  {
    q: "What do you need from me?",
    a: "Read-only access to Search Console, and someone who can answer a question about the website if I get stuck. I can do most of the audit without access.",
  },
  {
    q: "Do I need this or a full SEO audit?",
    a: "If your traffic from Google has dropped, start with a technical audit. This one is for when your search traffic is fine, but you want to know what AI tools say about you.",
  },
  {
    q: "Do you make the changes too?",
    a: "I can. The audit is a fixed £450, and anything after that is £400 a day for one-off work. Your own developer can also work from the report.",
  },
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 =
  "text-balance text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl";
const textLink =
  "font-medium text-[var(--accent)] underline decoration-1 underline-offset-4 hover:decoration-2";

export default function AiSearchAuditPage() {
  return (
    <>
      <ServiceSchema
        name="AI search visibility audit"
        description="A fixed-price audit of how often ChatGPT, Perplexity and Google's AI Mode name a business, which sources they use and what to fix first."
        path={PATH}
      />
      <BreadcrumbSchema
        trail={[
          { name: "Services", path: "/services" },
          { name: "AI search visibility audit", path: PATH },
        ]}
      />

      <section className="bg-mesh">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-start gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--primary)] sm:text-5xl xl:text-6xl">
              AI search visibility audit: does it name you or a competitor?
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
              I ask ChatGPT, Perplexity and Google&apos;s AI Mode the questions
              your customers would ask. You find out who they name, where the
              answers come from and what to fix first.
            </p>
            <p className="mt-6 text-lg text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--primary)]">£450, fixed</strong>,
              including a call to go through it.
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
          <RobotsCheck />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>What you get for £450</h2>
          <ul className="mt-12 border-t border-[var(--border)]">
            {covers.map((c) => (
              <li
                key={c.name}
                className="grid gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 lg:grid-cols-[1fr_1.9fr] lg:items-baseline"
              >
                <h3 className="text-xl font-semibold text-[var(--primary)]">{c.name}</h3>
                <p className="max-w-2xl leading-relaxed text-[var(--muted-foreground)]">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 sm:py-28`}>
        <h2 className={h2}>How it runs</h2>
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

      <section className="bg-[#0f766e] text-white">
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Before you pay anyone for AI search
          </h2>
          <ul className="mt-10 grid gap-10 lg:grid-cols-3">
            {extras.map((e) => (
              <li key={e.name}>
                <h3 className="text-xl font-semibold">{e.name}</h3>
                <p className="mt-2 leading-relaxed">{e.detail}</p>
                <p className="mt-3">
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline underline-offset-4 focus-visible:outline-white"
                  >
                    {e.link}
                  </a>
                </p>
              </li>
            ))}
          </ul>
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
          <h2 className={`${h2} max-w-3xl`}>Want to know what AI says about you?</h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted-foreground)]">
            Send me your website and who you compete with. If I don&apos;t think
            the audit is worth £450 to you, I&apos;ll say so. You can also see{" "}
            <Link href="/case-studies" className={textLink}>
              the kind of work I do
            </Link>{" "}
            first.
          </p>
          <div className="mt-8">
            <CTA href={CONTACT} variant="primary" className="min-h-12 px-6 text-base">
              Ask for an audit
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
