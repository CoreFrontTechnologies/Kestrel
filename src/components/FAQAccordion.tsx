import React, { useState } from 'react';
import { ChevronDown, Plus, Minus, HelpCircle } from 'lucide-react';
import { faqsData } from '../data/faqsData';

interface FAQAccordionProps {
  category?: string;
  limit?: number;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ category, limit }) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    if (openIndices.includes(idx)) {
      setOpenIndices(openIndices.filter(i => i !== idx));
    } else {
      setOpenIndices([...openIndices, idx]);
    }
  };

  let displayedFaqs = faqsData;
  if (category) {
    displayedFaqs = displayedFaqs.filter(f => f.category === category);
  }
  if (limit) {
    displayedFaqs = displayedFaqs.slice(0, limit);
  }

  return (
    <div className="space-y-4">
      {displayedFaqs.map((faq, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div 
            key={idx}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen ? 'bg-white border-terracotta-300 shadow-sm' : 'bg-white/80 border-ink-200 hover:border-ink-300'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleIndex(idx)}
              className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-lg sm:text-xl font-semibold text-ink-900">
                  {faq.question}
                </span>
              </div>
              <span className={`p-2 rounded-full transition-colors shrink-0 ${
                isOpen ? 'bg-terracotta-50 text-terracotta-600' : 'bg-parchment-200 text-ink-600'
              }`}>
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="px-6 pb-7 sm:px-7 text-sm text-ink-700 leading-relaxed border-t border-ink-100 pt-5 space-y-3">
                {faq.answer.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
