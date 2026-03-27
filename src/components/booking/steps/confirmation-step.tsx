"use client";

import Link from "next/link";
import { useBusiness } from "@/components/business-provider";

interface ConfirmationStepProps {
  device: string | null;
  issue: string | null;
  date: string | null;
  time: string | null;
  email: string;
  confirmationCode: string;
}

export function ConfirmationStep({
  device,
  issue,
  date,
  time,
  email,
  confirmationCode,
}: ConfirmationStepProps) {
  const business = useBusiness();
  const friendlyDate = date
    ? new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <section className="mx-auto flex max-w-[800px] flex-col items-center px-10 py-32 text-center animate-[fadeIn_0.6s_ease-out]">
      <div className="mb-8 flex size-16 items-center justify-center rounded-full border border-border-subtle bg-elevated">
        <div className="h-3 w-6 -translate-y-0.5 -rotate-45 border-b-[3px] border-l-[3px] border-success" />
      </div>

      <h1 className="mb-4 text-[40px] font-medium tracking-[-1px]">
        Booking Confirmed
      </h1>
      <p className="mb-12 text-[17px] text-text-secondary">
        We&apos;ve sent a confirmation email with all the details to your inbox.
      </p>

      <div className="mb-12 w-full max-w-[560px] rounded-xl border border-border-subtle bg-panel p-10 text-left">
        <div className="mb-10 grid grid-cols-2 gap-8">
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-widest text-text-tertiary">
              Device &amp; Repair
            </label>
            <p className="text-base font-medium capitalize">
              {device} &bull; {issue?.replace("-", " ")}
            </p>
          </div>
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-widest text-text-tertiary">
              Date &amp; Time
            </label>
            <p className="text-base font-medium">
              {friendlyDate} at {time}
            </p>
          </div>
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-widest text-text-tertiary">
              Location
            </label>
            <p className="text-base font-medium">{business.location.name}</p>
          </div>
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-widest text-text-tertiary">
              Contact
            </label>
            <p className="text-base font-medium">{email}</p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-dashed border-border-subtle bg-base px-5 py-5">
          <span className="text-[13px] text-text-secondary">
            Confirmation Code
          </span>
          <span className="font-mono text-xl font-semibold tracking-widest tabular-nums">
            {confirmationCode}
          </span>
        </div>
      </div>

      <div className="flex gap-4">
        <Link
          href="#"
          className="rounded-lg bg-text-primary px-8 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-90"
        >
          Add to Calendar
        </Link>
        <Link
          href="#"
          className="rounded-lg border border-border-subtle px-8 py-3 text-[15px] font-semibold text-text-primary transition-colors hover:bg-panel-hover"
        >
          Manage Booking
        </Link>
      </div>
    </section>
  );
}
