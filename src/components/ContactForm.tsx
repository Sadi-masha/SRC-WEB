"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { clubRepository } from "@/lib/repository";
import type { ContactInquiryPayload } from "@/types/club";

const enquiryTypes: ContactInquiryPayload["enquiryType"][] = [
  "General Enquiry",
  "Olympiad Collaboration",
  "Seminar / Workshop",
  "Media & Press",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<ContactInquiryPayload["enquiryType"]>("General Enquiry");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await clubRepository.submitContactInquiry({
        name,
        email,
        enquiryType,
        message,
      });
      setSuccessMsg(res.message);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send message. Please email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-[6px] border border-hairline bg-surface-lowest p-6 sm:p-7">
      <h2 className="font-display text-[22px] font-semibold text-ink">
        Send a Message
      </h2>

      {successMsg && (
        <div className="mt-4 flex items-start gap-2.5 rounded-[4px] border border-success/30 bg-success/10 p-3.5 text-[13.5px] text-success">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-[4px] border border-error/30 bg-error/10 p-3.5 text-[13.5px] text-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[12.5px] font-medium text-ink"
            >
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Karim Uddin"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[12.5px] font-medium text-ink"
            >
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organization.org"
              className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="block text-[12.5px] font-medium text-ink"
          >
            Enquiry type
          </label>
          <select
            id="contact-type"
            value={enquiryType}
            onChange={(e) =>
              setEnquiryType(
                e.target.value as ContactInquiryPayload["enquiryType"]
              )
            }
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink focus:border-ink focus:outline-none"
          >
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-msg"
            className="block text-[12.5px] font-medium text-ink"
          >
            Message
          </label>
          <textarea
            id="contact-msg"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we collaborate?"
            className="mt-1.5 w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2f3133] disabled:opacity-60"
        >
          <span>{submitting ? "Sending..." : "Send Message"}</span>
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
