import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, TELEPHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "What happens to your details when you contact Crispin Boden-Tebbutt through this website: what's collected, why, who handles it and how long it's kept.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-[var(--primary)]">Privacy notice</h1>
      <p className="mt-3 text-sm text-[var(--muted-foreground)]">Last updated: 22 December 2026</p>
      <div className="case-study-body mt-10">
        <p>
          If you contact me, I use your details to reply and to do any work we
          agree. I don&apos;t sell them, and this website has no analytics,
          adverts or tracking cookies.
        </p>

        <h2>Who I am</h2>
        <p>
          I&apos;m Crispin Boden-Tebbutt, and I trade through CBT Consulting Ltd
          (company number 15359662). The company is responsible for your
          details, which makes it the &ldquo;data controller&rdquo; in law. The
          registered office is 29 Lon Ger Y Coed, Cockett, Swansea SA2 0YH. For
          anything about your data, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call {TELEPHONE_DISPLAY}.
        </p>

        <h2>What I collect, and why</h2>
        <ul>
          <li>
            <strong>Free audit form:</strong> your name, email address, website
            and the problems you tick. I use them to look at your site and
            reply.
          </li>
          <li>
            <strong>Contact form:</strong> your name, email address, the service
            you&apos;re interested in and your project details, plus your phone
            number and budget if you give them. I use them to reply and to
            quote.
          </li>
          <li>
            <strong>Emails and calls:</strong> what you send me and any notes I
            make. I may record or transcribe a call so that my notes are
            accurate, and I&apos;ll tell you first if I do.
          </li>
          <li>
            <strong>Work and payments:</strong> if you become a client or buy an
            audit, I keep the contact, billing and payment records I need to do
            the work and run my accounts. I don&apos;t see your full card
            details.
          </li>
          <li>
            <strong>Technical records:</strong> the company that hosts this
            website records details such as your IP address and browser, to keep
            the site running and secure.
          </li>
        </ul>
        <p>
          You don&apos;t have to give me any of this, but I can&apos;t reply
          without a name and a way to reach you.
        </p>

        <h2>My legal reasons for using it</h2>
        <ul>
          <li>
            <strong>Contract:</strong> to quote for work you&apos;ve asked about,
            and to do it.
          </li>
          <li>
            <strong>Legitimate interests:</strong> to answer general enquiries,
            keep notes of what we discussed, and keep the website secure.
          </li>
          <li>
            <strong>Legal obligation:</strong> to keep company and tax records.
          </li>
        </ul>

        <h2>Who else handles it</h2>
        <p>I use other companies&apos; services to run the business. The main ones
          are:</p>
        <ul>
          <li><strong>Netlify</strong> hosts this website and receives the forms.</li>
          <li><strong>Google</strong> provides my email, calendar, files and backups.</li>
          <li>
            <strong>Anthropic</strong> provides Claude, the AI assistant I use to
            help me manage enquiries and prepare work.
          </li>
          <li><strong>Monzo</strong> provides my business bank account and payment links.</li>
        </ul>
        <p>
          I may also share records with my accountant, or with HMRC or another
          authority where the law requires it. No decision about you is made by
          a computer alone.
        </p>

        <h2>Where it&apos;s stored</h2>
        <p>
          Some of these companies store or handle data outside the UK, including
          in the United States. When they do, it&apos;s protected by safeguards
          that UK law recognises, such as the UK&apos;s data transfer agreement
          terms or the UK extension to the EU-US Data Privacy Framework. Email
          me if you&apos;d like more detail.
        </p>

        <h2>How long I keep it</h2>
        <ul>
          <li>
            <strong>Enquiries that don&apos;t lead to work:</strong> 12 months
            after we last spoke.
          </li>
          <li>
            <strong>Client and payment records:</strong> six years after the end
            of the financial year they relate to.
          </li>
        </ul>

        <h2>Cookies and your browser</h2>
        <p>
          This website doesn&apos;t set cookies. If you use the light and dark
          button, your choice is saved in your own browser so the next page
          looks the same. It isn&apos;t sent to me. If you&apos;d rather it
          wasn&apos;t saved, don&apos;t use the button, or clear this
          site&apos;s data in your browser settings.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask me for a copy of your details, or ask me to correct them,
          delete them, limit how I use them or pass them to someone else. You can
          also <strong>object to anything I do under legitimate interests</strong>.
          Some of these rights depend on the situation. It&apos;s free, and
          I&apos;ll reply within one month.
        </p>

        <h2>If you&apos;re unhappy</h2>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with
          &ldquo;Data complaint&rdquo; in the subject, or use the{" "}
          <Link href="/contact">contact form</Link>. I&apos;ll confirm I&apos;ve
          received it within 30 days, look into it without undue delay and tell
          you the outcome.
        </p>
        <p>
          You can also complain to the ICO, the UK&apos;s data protection
          regulator, at{" "}
          <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>,
          or by post: 4th Floor, No.3 Circle Square, 5 Hawkshaw Street,
          Manchester M1 7BL.
        </p>

        <h2>Changes</h2>
        <p>
          If this notice changes, I&apos;ll update this page and the date at the
          top.
        </p>
      </div>
    </div>
  );
}
