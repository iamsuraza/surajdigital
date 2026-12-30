"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export function FaqAccordion({ items, defaultOpenId }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
              isOpen
                ? "border-gold/80 shadow-md shadow-navy/[0.04]"
                : "border-border hover:border-navy/25"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-navy transition-colors hover:bg-surface/60 sm:text-[17px] cursor-pointer"
              >
                <span>{item.question}</span>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                    isOpen
                      ? "bg-gold text-navy rotate-180"
                      : "bg-surface text-navy/70"
                  }`}
                  aria-hidden="true"
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="border-t border-border/70 px-6 py-5 text-sm leading-relaxed text-body sm:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
