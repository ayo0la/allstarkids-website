"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-[760px]">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="rule">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="min-w-0 text-[18px] font-extrabold leading-snug">{item.question}</span>
              <ChevronDown size={20} aria-hidden="true" className={`shrink-0 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && <p className="prose-measure pb-5 text-[17px] text-ink-soft">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
