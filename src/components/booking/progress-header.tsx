import { cn } from "@/lib/utils";

const STEPS = [
  { num: "01", label: "Device" },
  { num: "02", label: "Issue Type" },
  { num: "03", label: "Date & Time" },
  { num: "04", label: "Contact" },
];

interface ProgressHeaderProps {
  currentStep: number;
}

export function ProgressHeader({ currentStep }: ProgressHeaderProps) {
  return (
    <header className="relative mb-16 flex justify-between before:absolute before:left-0 before:right-0 before:top-[15px] before:z-[1] before:h-px before:bg-border-subtle before:content-['']">
      {STEPS.map((step, i) => {
        const isActive = i === currentStep;
        const isCompleted = i < currentStep;

        return (
          <div
            key={step.num}
            className="relative z-[2] flex w-20 flex-col items-center gap-3"
          >
            <div
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-all",
                isActive && "border border-text-primary bg-text-primary text-black",
                isCompleted && "border border-text-tertiary bg-panel text-text-secondary",
                !isActive && !isCompleted && "border border-border-subtle bg-base text-text-tertiary"
              )}
            >
              {isCompleted ? "✓" : step.num}
            </div>
            <span
              className={cn(
                "whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest",
                isActive ? "text-text-primary" : "text-text-tertiary"
              )}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </header>
  );
}
