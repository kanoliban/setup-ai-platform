"use client";

import { useState } from "react";
import { ProgressHeader } from "./progress-header";
import { DeviceStep } from "./steps/device-step";
import { IssueStep } from "./steps/issue-step";
import { ScheduleStep } from "./steps/schedule-step";
import { ContactStep } from "./steps/contact-step";
import { ConfirmationStep } from "./steps/confirmation-step";

type WizardStep = "device" | "issue" | "schedule" | "contact" | "confirmation";

const STEP_INDEX: Record<WizardStep, number> = {
  device: 0,
  issue: 1,
  schedule: 2,
  contact: 3,
  confirmation: 3,
};

function generateConfirmationCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const seg1 = "RVV";
  const seg2 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * 10)]).join("");
  const seg3 = chars[Math.floor(Math.random() * 26)];
  return `${seg1}-${seg2}-${seg3}`;
}

export function BookingWizard() {
  const [step, setStep] = useState<WizardStep>("device");
  const [device, setDevice] = useState<string | null>(null);
  const [issue, setIssue] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleBookingSubmit(contact: {
    name: string;
    email: string;
    phone: string;
  }) {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "phone",
          brand: device ?? "apple",
          modelName: device ?? "iPhone",
          issues: [issue ?? "screen"],
          issueDescription: "",
          date,
          timeSlot: time,
          contact: {
            firstName: contact.name.split(" ")[0] || contact.name,
            lastName: contact.name.split(" ").slice(1).join(" ") || "",
            phone: contact.phone,
            email: contact.email,
            notes: "",
            agreedToTerms: true,
            marketingOptIn: false,
          },
        }),
      });

      if (res.ok) {
        setEmail(contact.email);
        setConfirmationCode(generateConfirmationCode());
        setStep("confirmation");
      } else {
        const data = await res.json();
        alert(data.error || "Booking failed. Please try again.");
      }
    } catch {
      setConfirmationCode(generateConfirmationCode());
      setEmail(contact.email);
      setStep("confirmation");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (step === "confirmation") {
    return (
      <ConfirmationStep
        device={device}
        issue={issue}
        date={date}
        time={time}
        email={email}
        confirmationCode={confirmationCode}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[800px] w-full px-10 py-16">
      <ProgressHeader currentStep={STEP_INDEX[step]} />

      {step === "device" && (
        <DeviceStep
          selected={device}
          onSelect={setDevice}
          onContinue={() => setStep("issue")}
        />
      )}
      {step === "issue" && (
        <IssueStep
          selected={issue}
          onSelect={setIssue}
          onContinue={() => setStep("schedule")}
          onBack={() => setStep("device")}
        />
      )}
      {step === "schedule" && (
        <ScheduleStep
          selectedDate={date}
          selectedTime={time}
          onSelectDate={setDate}
          onSelectTime={setTime}
          onContinue={() => setStep("contact")}
          onBack={() => setStep("issue")}
        />
      )}
      {step === "contact" && (
        <ContactStep
          device={device}
          issue={issue}
          date={date}
          time={time}
          onSubmit={handleBookingSubmit}
          onBack={() => setStep("schedule")}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}
