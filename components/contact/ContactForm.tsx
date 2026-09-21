"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/content/site";

const TOPICS = ["General", "Partnership", "Press & media", "Support"] as const;

const fieldClasses =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-ink-faint focus:border-accent/50 focus:bg-white/[0.05]";

const labelClasses =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/70";

/**
 * Credential-free contact form: submitting composes an email via the
 * visitor's own mail client (mailto fallback). No backend, no stored data.
 */
export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? TOPICS[0]);
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    const subject = `[Esporta] ${topic} — ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className={labelClasses}>
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          defaultValue={TOPICS[0]}
          className={`${fieldClasses} appearance-none`}
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic} className="bg-surface text-white">
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell us what this is about…"
          className={`${fieldClasses} resize-y`}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-400">
          {error}
        </p>
      )}
      {opened && !error && (
        <p role="status" className="text-sm font-medium text-accent">
          Your email client should now be open with your message ready to send.
        </p>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-[15px] font-semibold tracking-wide text-black transition-all duration-200 hover:bg-accent/85 active:scale-[0.98]"
      >
        <Send className="h-4 w-4" aria-hidden />
        Send message
      </button>

      <p className="text-xs leading-relaxed text-ink-faint">
        Submitting opens your own email app with the message pre-filled —
        nothing is sent through this website, and no form data is stored.
      </p>
    </form>
  );
}
