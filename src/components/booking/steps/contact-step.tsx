"use client";

import { useState } from "react";

interface ContactStepProps {
  device: string | null;
  issue: string | null;
  date: string | null;
  time: string | null;
  onSubmit: (contact: { name: string; email: string; phone: string }) => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export function ContactStep({
  device,
  issue,
  date,
  time,
  onSubmit,
  onBack,
  isSubmitting,
}: ContactStepProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    onSubmit({ name, email, phone });
  }

  const friendlyDate = date
    ? new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <section className="animate-[fadeIn_0.4s_ease-out]">
      <h1 className="mb-10 text-[40px] font-medium tracking-[-1px]">
        Ready to revive <br />your device?
      </h1>

      <div className="mb-12 flex max-w-[540px] flex-col gap-8">
        <div className="flex flex-col gap-3">
          <label className="text-[13px] font-medium uppercase tracking-wider text-text-secondary">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="rounded-lg border border-border-subtle bg-panel px-4 py-4 text-base text-text-primary placeholder:text-text-tertiary focus:border-text-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-3">
          <label className="text-[13px] font-medium uppercase tracking-wider text-text-secondary">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="rounded-lg border border-border-subtle bg-panel px-4 py-4 text-base text-text-primary placeholder:text-text-tertiary focus:border-text-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-3">
          <label className="text-[13px] font-medium uppercase tracking-wider text-text-secondary">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="rounded-lg border border-border-subtle bg-panel px-4 py-4 text-base text-text-primary placeholder:text-text-tertiary focus:border-text-primary focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="mb-6 text-sm text-error">{error}</p>
      )}

      <div className="mb-12 rounded-xl border border-border-subtle bg-panel p-6">
        <span className="mb-4 block text-xs uppercase tracking-widest text-text-tertiary">
          Repair Summary
        </span>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="text-text-secondary">Device</span>
            <span className="font-medium capitalize">{device}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Service</span>
            <span className="font-medium capitalize">{issue?.replace("-", " ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Appointment</span>
            <span className="font-medium">
              {friendlyDate} at {time}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle pt-8">
        <button onClick={onBack} className="text-[15px] font-medium text-text-secondary">
          Back to Schedule
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="rounded-lg bg-text-primary px-8 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {isSubmitting ? "Booking..." : "Confirm Booking"}
        </button>
      </div>
    </section>
  );
}
