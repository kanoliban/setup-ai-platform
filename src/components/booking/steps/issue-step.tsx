"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const ISSUES = [
  { id: "screen", name: "Screen Repair", description: "Cracks, touch responsiveness, or display bleeding." },
  { id: "battery", name: "Battery Replacement", description: "Rapid drain, unexpected shutdowns, or swelling." },
  { id: "water", name: "Water Damage", description: "Liquid exposure or moisture detection errors." },
  { id: "port", name: "Port / Audio", description: "Charging issues, speaker crackle, or microphone failure." },
];

interface IssueStepProps {
  selected: string | null;
  onSelect: (issueId: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function IssueStep({ selected, onSelect, onContinue, onBack }: IssueStepProps) {
  const [showError, setShowError] = useState(false);

  function handleContinue() {
    if (!selected) {
      setShowError(true);
      return;
    }
    onContinue();
  }

  return (
    <section className="animate-[fadeIn_0.4s_ease-out]">
      <h1 className="mb-10 text-[40px] font-medium tracking-[-1px]">
        What seems to be <br />the problem?
      </h1>

      {showError && !selected && (
        <div className="mb-8 flex items-center gap-2 rounded-lg border border-error/20 bg-error-bg px-4 py-3 text-sm text-error animate-[shake_0.4s_cubic-bezier(.36,.07,.19,.97)_both]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33334 8 1.33334C4.3181 1.33334 1.33334 4.3181 1.33334 8C1.33334 11.6819 4.3181 14.6667 8 14.6667Z" />
            <path d="M8 5.33334V8" />
            <path d="M8 10.6667H8.00667" />
          </svg>
          Please select an issue type to continue.
        </div>
      )}

      <div className="mb-8 grid grid-cols-2 gap-4">
        {ISSUES.map((issue) => (
          <button
            key={issue.id}
            onClick={() => {
              onSelect(issue.id);
              setShowError(false);
            }}
            className={cn(
              "flex flex-col gap-2 rounded-xl border p-6 text-left transition-all",
              selected === issue.id
                ? "border-text-primary bg-elevated"
                : showError && !selected
                  ? "border-error/40 bg-error-bg"
                  : "border-border-subtle bg-panel hover:border-border-focus hover:bg-panel-hover"
            )}
          >
            <h4 className="text-lg font-medium">{issue.name}</h4>
            <p className="text-sm text-text-secondary">{issue.description}</p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle pt-8">
        <button onClick={onBack} className="text-[15px] font-medium text-text-secondary">
          Back to Device
        </button>
        <button
          onClick={handleContinue}
          className="rounded-lg bg-text-primary px-8 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-90"
        >
          Continue
        </button>
      </div>
    </section>
  );
}
