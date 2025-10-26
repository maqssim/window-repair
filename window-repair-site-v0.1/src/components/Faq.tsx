"use client";

import { useState } from "react";
import { faqData } from "@/app/faq/faq-data";
import { ChevronDown } from "lucide-react";

interface FaqItemProps {
  item: {
    question: string;
    answer: string;
  };
  isOpen: boolean;
  onClick: () => void;
}

function FaqItem({ item, isOpen, onClick }: FaqItemProps) {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-5 text-left"
      >
        <span className="text-lg font-semibold text-gray-800">{item.question}</span>
        <ChevronDown
          className={`h-6 w-6 text-blue-600 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-10 text-gray-600">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenIndexes(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="w-full">
      {faqData.map((item, index) => (
        <FaqItem
          key={index}
          item={item}
          isOpen={openIndexes.includes(index)}
          onClick={() => toggleItem(index)}
        />
      ))}
    </div>
  );
}
