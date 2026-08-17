'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-white border-[#24483F]/30 shadow-sm'
                : 'bg-[#FAF8F3]/60 border-[#24483F]/10 hover:border-[#24483F]/20 hover:bg-white'
            }`}
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center space-x-4 focus:outline-none"
            >
              <span className="font-serif-title text-base sm:text-lg text-[#202522] font-medium">
                {item.question}
              </span>
              <div
                className={`p-1.5 rounded-full transition-transform duration-300 ${
                  isOpen ? 'rotate-180 bg-[#24483F] text-white' : 'bg-[#24483F]/10 text-[#24483F]'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div className="px-6 pb-5 pt-0 text-xs sm:text-sm text-[#66706B] leading-relaxed border-t border-[#24483F]/5 mt-1 pt-3">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
