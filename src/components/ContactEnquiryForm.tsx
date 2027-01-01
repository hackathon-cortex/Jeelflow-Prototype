"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function ContactEnquiryForm() {
  const [type, setType] = useState("DEALERSHIP");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          company,
          email,
          phone,
          city,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        enquiry?: { id: string };
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to submit enquiry.");
        return;
      }
      setSubmittedId(data.enquiry?.id ?? "saved");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setCity("");
      setMessage("");
    } catch {
      setError("Network error submitting enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="border border-[#E4DDD3] bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-[#B08D57]" />
        <h3 className="mt-4 font-display text-2xl font-medium text-[#111111]">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-[#525252]">
          Reference ID:{" "}
          <span className="font-mono font-semibold text-[#111111]">
            {submittedId}
          </span>
          . Saved directly to the JeelFlow SQLite Enquiry ledger.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="mt-6 bg-[#111111] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-[#2A2A2A]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const underlineField =
    "mt-1.5 w-full border-b border-[#CFC7BA] bg-transparent py-2.5 text-sm text-[#111111] placeholder:text-[#525252]/55 transition focus:border-[#111111] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E4DDD3] bg-white p-7 sm:p-10"
    >
      <div className="border-b border-[#E4DDD3] pb-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
          Direct Submission
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-medium text-[#111111]">
          Send a Commercial or Trade Enquiry
        </h3>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800"
        >
          {error}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-type"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={underlineField}
          >
            <option value="DEALERSHIP">Authorized Dealership / Distributorship</option>
            <option value="BULK_ORDER">Bulk Project / Contractor Order</option>
            <option value="TECHNICAL">Technical Datasheet / Quality Query</option>
            <option value="GENERAL">General Enquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Bharatbhai Jadeja"
            className={underlineField}
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Firm / Company Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Jadeja Hardware & Pumps"
            className={underlineField}
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Email *
          </label>
          <input
            id="enquiry-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.in"
            className={underlineField}
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9825012345"
            className={underlineField}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-city"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            City / District &amp; State
          </label>
          <input
            id="enquiry-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Morbi, Gujarat"
            className={underlineField}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-message"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]"
          >
            Message / Specification *
          </label>
          <textarea
            id="enquiry-message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share product lines, pipe sizes, or dealership territory..."
            className={underlineField}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F4EFE8] transition hover:bg-[#2A2A2A] disabled:opacity-50"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Enquiry →"
        )}
      </button>
    </form>
  );
}
