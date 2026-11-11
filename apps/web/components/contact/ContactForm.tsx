"use client";

import { FormEvent, useState } from "react";

const SUPPORT_EMAIL = "support@jumpytools.com";

const inputClass =
  "h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/80 transition-all";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  // There is no backend: the form composes an email in the visitor's own mail client.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "");
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-bold text-muted-foreground">
            Your Name
          </label>
          <input type="text" id="name" name="name" placeholder="e.g. Alex Smith" required className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-bold text-muted-foreground">
            Email Address
          </label>
          <input type="email" id="email" name="email" placeholder="e.g. alex@example.com" required className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-xs font-bold text-muted-foreground">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="e.g. Feature Suggestion / Bug Report"
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs font-bold text-muted-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="How can we help you?"
          required
          className="p-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/80 transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        className="h-11 bg-primary hover:bg-primary/95 text-primary-foreground font-bold text-sm rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs mt-2"
      >
        Send Message
      </button>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {opened
          ? `Your email app should now be open with the message filled in. If nothing happened, email us directly at ${SUPPORT_EMAIL}.`
          : "Submitting opens your email app with the message pre-filled, addressed to " + SUPPORT_EMAIL + "."}
      </p>
    </form>
  );
}
