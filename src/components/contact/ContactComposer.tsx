"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import type { PracticeTrack } from "@/types/portfolio";

const ENGAGEMENT_SCOPES = [
  "Brand & Marketing Strategy",
  "Finance & Fintech Analysis / Research",
  "Commercial Video & Campaign Direction",
  "Advisory / Full-Time Opportunity",
] as const;

const FINANCE_SCOPES = [
  "Finance / Analyst Role",
  "Investment or Banking Research",
  "Credit Assessment / Financial Operations",
  "Fintech Project Inquiry",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: string, maxLen: number): string {
  return value.replace(/[<>]/g, "").slice(0, maxLen);
}

interface ContactComposerProps {
  variant?: PracticeTrack;
}

export function ContactComposer({
  variant = "marketing",
}: ContactComposerProps) {
  const isFinance = variant === "finance-fintech";
  const scopeOptions = isFinance ? FINANCE_SCOPES : ENGAGEMENT_SCOPES;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string>(scopeOptions[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  function validateInputs(): {
    cleanName: string;
    cleanEmail: string;
    cleanMessage: string;
  } | null {
    const cleanName = sanitizeText(name.trim(), 120);
    const cleanEmail = sanitizeText(email.trim(), 160);
    const cleanMessage = sanitizeText(message.trim(), 2000);

    if (cleanName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return null;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setError("Please provide a valid email address.");
      return null;
    }
    if (cleanMessage.length < 15) {
      setError("Please include a brief summary of at least 15 characters.");
      return null;
    }

    setError(null);
    return { cleanName, cleanEmail, cleanMessage };
  }

  function handleComposeEmail(e: React.FormEvent) {
    e.preventDefault();
    const valid = validateInputs();
    if (!valid) return;

    const subject = encodeURIComponent(`[${scope}] Inquiry from ${valid.cleanName}`);
    const body = encodeURIComponent(
      `Name: ${valid.cleanName}\nReply Email: ${valid.cleanEmail}\nScope: ${scope}\n\n${valid.cleanMessage}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  }

  async function handleCopyFormatted() {
    const valid = validateInputs();
    if (!valid) return;

    const formatted = `To: ${CONTACT.email}\nSubject: [${scope}] Inquiry from ${valid.cleanName}\nFrom: ${valid.cleanName} <${valid.cleanEmail}>\n\n${valid.cleanMessage}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2600);
    } catch {
      setError("Clipboard permission denied — please use Open in Email Client.");
    }
  }

  return (
    <form
      onSubmit={handleComposeEmail}
      noValidate
      className={
        isFinance
          ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
          : "border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
      }
    >
      <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--ochre)] uppercase">
        {isFinance ? "Direct message" : "Structured Inquiry Composer"}
      </span>
      <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)]">
        {isFinance ? "Send a message" : "Draft a Direct Brief"}
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {isFinance
          ? "Opens your email client or copies a formatted message to your clipboard."
          : "Formats your message directly into your email client or clipboard with zero third-party tracking."}
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="font-mono-tech mb-1.5 block text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isFinance ? "e.g. Warren Buffett" : "e.g. Tariq Rahman"}
              className="w-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="font-mono-tech mb-1.5 block text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-scope"
            className="font-mono-tech mb-1.5 block text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
          >
            Focus Area
          </label>
          <select
            id="contact-scope"
            name="scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="w-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
          >
            {scopeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="font-mono-tech mb-1.5 block text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase"
          >
            Context &amp; Objectives
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              isFinance
                ? "Share details about the role, project or question..."
                : "Share relevant context, role scope, or campaign/research goals..."
            }
            className="w-full resize-y border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="border border-[#9b2c2c]/30 bg-[#9b2c2c]/10 px-3.5 py-2 text-xs font-medium text-[#7f1d1d]"
          >
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Open in Email Client</span>
          </button>

          <button
            type="button"
            onClick={handleCopyFormatted}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {copiedBrief ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Brief Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Copy Formatted Brief</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
