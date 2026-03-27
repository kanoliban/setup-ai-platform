"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useBusiness } from "@/components/business-provider";

const CATEGORIES = ["All Topics", "Warranty", "Pricing", "Turnaround"];

export function FaqAccordion() {
  const business = useBusiness();
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaq =
    activeCategory === "All Topics"
      ? business.faq
      : business.faq.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="mb-10 flex gap-2 border-b border-border-subtle pb-px">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setOpenIndex(0);
            }}
            className={cn(
              "border-b-2 px-5 py-3 text-sm font-medium transition-all",
              activeCategory === cat
                ? "border-text-primary text-text-primary"
                : "border-transparent text-text-secondary hover:text-text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-12 flex flex-col gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle">
        {filteredFaq.map((item, i) => (
          <div
            key={item.question}
            className="cursor-pointer bg-base px-8 py-6 transition-colors hover:bg-panel"
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium">{item.question}</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={cn(
                  "shrink-0 transition-transform",
                  openIndex === i ? "rotate-180" : ""
                )}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            {openIndex === i && (
              <p className="mt-4 max-w-[80%] text-base text-text-secondary">
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
