"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { INTENTS, type IntentValue } from "@/lib/contact-intents";

export { INTENTS };

const VISIT_PLACEHOLDER = "Tell us which days and times work for you, and your child's age.";
const DEFAULT_PLACEHOLDER = "How can we help?";

function parseIntent(value: string | null): IntentValue {
  return INTENTS.find((i) => i.value === value)?.value ?? "other";
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const prefill = searchParams.get("message");
  const [intent, setIntent] = useState<IntentValue>(() => parseIntent(searchParams.get("intent")));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(prefill ?? "");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, intent }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="rule py-6">
        <p className="text-[22px] font-extrabold">Message sent.</p>
        <p className="mt-1 text-[17px] text-ink-soft">We will get back to you soon.</p>
      </div>
    );
  }

  const placeholder = intent === "visit" && !prefill ? VISIT_PLACEHOLDER : DEFAULT_PLACEHOLDER;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-intent" className="label field-label">What can we help with?</label>
        <select
          id="contact-intent"
          name="intent"
          className="field"
          value={intent}
          onChange={(e) => setIntent(parseIntent(e.target.value))}
        >
          {INTENTS.map((i) => (
            <option key={i.value} value={i.value}>{i.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-name" className="label field-label">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="field"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="label field-label">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="label field-label">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className="field"
          placeholder={placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-[8px] bg-star/25 px-4 py-3 text-[16px] font-bold text-ink">
          {errorMsg}
        </p>
      )}
      <button type="submit" disabled={status === "loading"} className="btn btn-ink w-full disabled:opacity-70">
        {status === "loading" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}

/** Remounts the form when the link's intent or message changes while the page stays open. */
function ContactFormKeyed() {
  const searchParams = useSearchParams();
  const key = `${searchParams.get("intent") ?? ""}|${searchParams.get("message") ?? ""}`;
  return <ContactFormInner key={key} />;
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
      <ContactFormKeyed />
    </Suspense>
  );
}
