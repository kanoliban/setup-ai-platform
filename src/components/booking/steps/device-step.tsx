"use client";

import { cn } from "@/lib/utils";

const DEVICES = [
  {
    id: "iphone",
    label: "iPhone",
    icon: (
      <svg width="24" height="40" viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="1" width="22" height="38" rx="4" />
        <path d="M10 34H14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "ipad",
    label: "iPad",
    icon: (
      <svg width="34" height="42" viewBox="0 0 34 42" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="1" width="32" height="40" rx="3" />
        <circle cx="17" cy="35" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "macbook",
    label: "MacBook",
    icon: (
      <svg width="44" height="32" viewBox="0 0 44 32" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="36" height="24" rx="2" />
        <path d="M1 28C1 28.5523 1.44772 29 2 29H42C42.5523 29 43 28.5523 43 28C43 26.8954 42.1046 26 41 26H3C1.89543 26 1 26.8954 1 28Z" />
      </svg>
    ),
  },
  {
    id: "watch",
    label: "Apple Watch",
    icon: (
      <svg width="28" height="34" viewBox="0 0 28 34" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="6" width="18" height="22" rx="4" />
        <path d="M7 6V2C7 1.44772 7.44772 1 8 1H20C20.5523 1 21 1.44772 21 2V6" />
        <path d="M7 28V32C7 32.5523 7.44772 33 8 33H20C20.5523 33 21 32.5523 21 32V28" />
      </svg>
    ),
  },
  {
    id: "airpods",
    label: "AirPods",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="24" height="24" rx="6" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: "other",
    label: "Other",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="18" cy="18" r="14" />
        <path d="M18 10V26M10 18H26" strokeLinecap="round" />
      </svg>
    ),
  },
];

interface DeviceStepProps {
  selected: string | null;
  onSelect: (deviceId: string) => void;
  onContinue: () => void;
}

export function DeviceStep({ selected, onSelect, onContinue }: DeviceStepProps) {
  return (
    <section className="animate-[fadeIn_0.4s_ease-out]">
      <h1 className="mb-10 text-[40px] font-medium tracking-[-1px]">
        Select your <br />device
      </h1>

      <div className="mb-12 grid grid-cols-3 gap-4">
        {DEVICES.map((device) => (
          <button
            key={device.id}
            onClick={() => onSelect(device.id)}
            className={cn(
              "flex flex-col items-center gap-5 rounded-xl border bg-panel px-6 py-8 text-center transition-all",
              selected === device.id
                ? "border-text-primary bg-elevated"
                : "border-border-subtle hover:border-border-focus hover:bg-panel-hover"
            )}
          >
            <div className={cn(
              "flex size-12 items-center justify-center",
              selected === device.id ? "text-text-primary" : "text-text-secondary"
            )}>
              {device.icon}
            </div>
            <h4 className={cn(
              "text-[16px] font-medium",
              selected === device.id ? "text-text-primary" : "text-text-secondary"
            )}>
              {device.label}
            </h4>
          </button>
        ))}
      </div>

      <div className="flex justify-end border-t border-border-subtle pt-8">
        <button
          onClick={onContinue}
          disabled={!selected}
          className="rounded-lg bg-text-primary px-8 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </section>
  );
}
