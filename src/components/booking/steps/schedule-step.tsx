"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ScheduleStepProps {
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

const DAY_LABELS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function generateCalendarDays(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const days: (number | null)[] = [];

  for (let i = startOffset - 1; i >= 0; i--) {
    days.push(-(daysInPrevMonth - i));
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }
  return days;
}

const STATIC_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
];

export function ScheduleStep({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onContinue,
  onBack,
}: ScheduleStepProps) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [slots, setSlots] = useState<string[]>(STATIC_SLOTS);

  const calendarDays = generateCalendarDays(viewYear, viewMonth);
  const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (!selectedDate) return;

    async function fetchSlots() {
      try {
        const res = await fetch(
          `/api/bookings/availability?date=${selectedDate}`
        );
        if (res.ok) {
          const data = await res.json();
          const available = data.slots
            ?.filter((s: { available: boolean }) => s.available)
            .map((s: { time: string }) => s.time);
          if (available?.length) setSlots(available);
        }
      } catch {
        setSlots(STATIC_SLOTS);
      }
    }

    fetchSlots();
  }, [selectedDate]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  }

  return (
    <section className="animate-[fadeIn_0.4s_ease-out]">
      <h1 className="mb-10 text-[40px] font-medium tracking-[-1px]">
        Choose a time for <br />your appointment.
      </h1>

      <div className="mb-12 grid grid-cols-[1fr_280px] gap-8">
        <div className="rounded-xl border border-border-subtle bg-panel p-6">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-base font-semibold">{monthLabel}</span>
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="flex size-6 items-center justify-center rounded border border-border-subtle"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={nextMonth}
                className="flex size-6 items-center justify-center rounded border border-border-subtle"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {DAY_LABELS.map((d) => (
              <div key={d} className="pb-3 text-[11px] uppercase text-text-tertiary">
                {d}
              </div>
            ))}
            {calendarDays.map((day, i) => {
              if (day === null || day < 0) {
                return (
                  <div key={`empty-${i}`} className="flex aspect-square items-center justify-center text-sm text-[#333]">
                    {day !== null ? Math.abs(day) : ""}
                  </div>
                );
              }

              const dateObj = new Date(viewYear, viewMonth, day);
              dateObj.setHours(0, 0, 0, 0);
              const isPast = dateObj < today;
              const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const isSelected = selectedDate === dateStr;

              return (
                <button
                  key={dateStr}
                  disabled={isPast}
                  onClick={() => onSelectDate(dateStr)}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-lg text-sm transition-all",
                    isPast && "cursor-default text-[#333]",
                    isSelected && "bg-text-primary font-semibold text-black",
                    !isPast && !isSelected && "hover:border hover:border-border-subtle hover:bg-panel-hover"
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {slots.map((time) => (
            <button
              key={time}
              onClick={() => onSelectTime(time)}
              className={cn(
                "rounded-lg border p-3.5 text-center text-sm transition-all",
                selectedTime === time
                  ? "border-text-primary bg-elevated text-text-primary"
                  : "border-border-subtle bg-panel text-text-secondary hover:border-border-focus hover:bg-panel-hover"
              )}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle pt-8">
        <button onClick={onBack} className="text-[15px] font-medium text-text-secondary">
          Back to Issue Type
        </button>
        <button
          onClick={onContinue}
          disabled={!selectedDate || !selectedTime}
          className="rounded-lg bg-text-primary px-8 py-3 text-[15px] font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </section>
  );
}
