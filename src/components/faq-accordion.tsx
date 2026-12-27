"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/site";

export function FaqAccordion({ limit }: { limit?: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={`faq-trigger-${index}`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-base font-medium text-white transition hover:text-cyan-100 md:py-6 md:text-lg"
              >
                {item.question}
                <ChevronDown
                  className={`shrink-0 text-cyan-200 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  size={19}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              hidden={!isOpen}
              className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-slate-400"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
