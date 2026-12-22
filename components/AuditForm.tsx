"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { EMAIL, TELEPHONE_DISPLAY, TELEPHONE_E164 } from "@/lib/contact";

type AuditFormData = {
  websiteUrl: string;
  challenges: string[];
  email: string;
  name: string;
  honeypot?: string;
};

const challengeOptions = [
  "Traffic plateau or decline",
  "Indexing issues",
  "Low rankings",
  "Technical problems",
  "Content strategy",
  "Local visibility",
  "Migration or redesign",
  "Other",
];

/**
 * People type "mysite.co.uk", not "https://mysite.co.uk". Accept either and
 * return the full address, or null if it can't be a public website.
 */
function normaliseWebsite(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || /[\s@]/.test(trimmed)) return null;
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (!/^https?:$/.test(url.protocol)) return null;
    if (!/^[^.]+(\.[^.]+)+$/.test(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function AuditForm() {
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<AuditFormData>();

  const onSubmit = async (data: AuditFormData) => {
    if (data.honeypot) return;
    const params: Record<string, string> = {
      "form-name": "free-audit",
      websiteUrl: normaliseWebsite(data.websiteUrl) ?? data.websiteUrl,
      challenges: Array.isArray(data.challenges) ? data.challenges.join(", ") : "",
      email: data.email,
      name: data.name,
    };
    setSending(true);
    setFailed(false);
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(params).toString(),
      });
      if (response.ok) setSubmitted(true);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[var(--accent)] bg-[var(--accent)]/10 p-8 text-center">
        <p className="font-semibold text-[var(--primary)]">Request received.</p>
        <p className="mt-2 text-[var(--muted-foreground)]">
          I&apos;ll review your site and get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      name="free-audit"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value="free-audit" />
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="audit-honeypot">Leave blank</label>
        <input id="audit-honeypot" type="text" {...register("honeypot")} tabIndex={-1} />
      </div>

      <div>
        <label htmlFor="websiteUrl" className="block text-sm font-medium text-[var(--primary)]">
          Website URL *
        </label>
        <input
          id="websiteUrl"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="yoursite.co.uk"
          aria-invalid={errors.websiteUrl ? true : undefined}
          aria-describedby={errors.websiteUrl ? "websiteUrl-error" : undefined}
          {...register("websiteUrl", {
            required: "Website URL is required",
            validate: (value) =>
              normaliseWebsite(value) !== null ||
              "Enter a website address, like yoursite.co.uk",
          })}
          className="mt-1 w-full rounded-lg border border-[var(--border)] px-4 py-2 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
        />
        {errors.websiteUrl && (
          <p id="websiteUrl-error" className="mt-1 text-sm text-[var(--error)]">{errors.websiteUrl.message}</p>
        )}
      </div>

      <div>
        <span className="block text-sm font-medium text-[var(--primary)]">
          Current challenges (select all that apply)
        </span>
        <div className="mt-2 space-y-2">
          {challengeOptions.map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="checkbox"
                value={opt}
                {...register("challenges")}
                className="rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
              />
              <span className="text-sm text-[var(--muted-foreground)]">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="audit-name" className="block text-sm font-medium text-[var(--primary)]">
          Name *
        </label>
        <input
          id="audit-name"
          type="text"
          {...register("name", { required: "Name is required" })}
          className="mt-1 w-full rounded-lg border border-[var(--border)] px-4 py-2 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-[var(--error)]">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="audit-email" className="block text-sm font-medium text-[var(--primary)]">
          Email *
        </label>
        <input
          id="audit-email"
          type="email"
          {...register("email", { required: "Email is required" })}
          className="mt-1 w-full rounded-lg border border-[var(--border)] px-4 py-2 focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-[var(--error)]">{errors.email.message}</p>
        )}
      </div>

      {failed && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm"
        >
          <p className="font-semibold text-[var(--primary)]">
            That didn&apos;t send.
          </p>
          <p className="mt-1 text-[var(--muted-foreground)]">
            Something went wrong at my end, not yours. Please email me at{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-[var(--accent)] hover:underline"
            >
              {EMAIL}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${TELEPHONE_E164}`}
              className="text-[var(--accent)] hover:underline"
            >
              {TELEPHONE_DISPLAY}
            </a>
            , and I&apos;ll pick it up straight away.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 disabled:opacity-60"
      >
        {sending ? "Sending..." : "Get My Audit"}
      </button>
      <p className="text-sm text-[var(--muted-foreground)]">
        I&apos;ll use your details to reply to you. The{" "}
        <Link href="/privacy" className="text-[var(--accent)] underline underline-offset-4">
          privacy notice
        </Link>{" "}
        explains how they&apos;re handled.
      </p>
    </form>
  );
}
