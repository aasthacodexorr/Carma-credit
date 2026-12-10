"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  q?: string;
  question?: string;
  a?: ReactNode;
  answer?: ReactNode;
}

interface FaqAccordionProps {
  faqs: FAQItem[];
  /** Index open on first render. Pass null to start fully collapsed. */
  defaultOpen?: number | null;
  variant?: "cards" | "minimal";
  className?: string;
}

export default function FaqAccordion({
  faqs,
  defaultOpen = 0,
  variant = "cards",
  className = "",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const reactId = useId();
  const isMinimal = variant === "minimal";

  return (
    <div
      className={`${
        isMinimal
          ? "divide-y divide-slate-200 border-b border-slate-200"
          : "space-y-3"
      } ${className}`.trim()}
    >
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const questionText = faq.q || faq.question || "";
        const answerText = faq.a ?? faq.answer;
        const panelId = `${reactId}-panel-${index}`;
        const buttonId = `${reactId}-button-${index}`;

        if (isMinimal) {
          return (
            <div key={`${questionText}-${index}`}>
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left sm:py-6"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="min-w-0 flex-1 text-[16px] font-semibold leading-snug text-[#002D42] transition-colors duration-200 group-hover:text-[#FF6B35] sm:text-[17px]">
                  {questionText}
                </span>

                <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#002D42] transition-colors duration-200 group-hover:text-[#FF6B35]">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="3" y1="8" x2="13" y2="8" />
                    {!isOpen && <line x1="8" y1="3" x2="8" y2="13" />}
                  </svg>
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#555555] sm:text-[16px] md:leading-[1.7]">
                    {answerText}
                  </div>
                </div>
              </div>
            </div>
          );
        }

        return (
          <div
            key={`${questionText}-${index}`}
            className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-[#FF6B35]/40 bg-[#FFF0E8]/40 shadow-[0_8px_28px_rgba(0,45,66,0.06)]"
                : "border-zinc-200/90 bg-[#F3F3F3] hover:border-zinc-300 hover:bg-white"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-start gap-3 px-4 py-4 text-left sm:items-center sm:gap-4 sm:px-5 sm:py-5 md:px-6"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span
                className={`min-w-0 flex-1 text-[16px] font-semibold leading-snug transition-colors duration-300 sm:text-[17px] md:text-[19px] ${
                  isOpen ? "text-[#002D42]" : "text-[#002D42]/80 group-hover:text-[#002D42]"
                }`}
              >
                {questionText}
              </span>

              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 sm:mt-0 sm:h-9 sm:w-9 ${
                  isOpen
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-[#555555] ring-1 ring-zinc-200 group-hover:text-[#FF6B35] group-hover:ring-[#FF6B35]/40"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-out ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={2.25}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#FF6B35]/20 px-4 pb-5 pt-0 sm:px-5 md:px-6">
                  <div className="pt-4 text-[15px] leading-relaxed text-[#555555] sm:text-[16px] md:leading-[1.7]">
                    {answerText}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
