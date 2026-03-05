'use client';

import { useLanguage } from '@/hooks/useLanguage';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HelpCircle } from 'lucide-react';

export default function FAQSection() {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#D4AF37] text-[#D4AF37] mb-4 px-4 py-1"
          >
            FAQ
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C3E50] mb-4">
            {t.faq.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.faq.subtitle}
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {t.faq.items.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-lg shadow-sm border border-gray-100 px-6 data-[state=open]:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <div className="flex items-start gap-4">
                  <HelpCircle className="h-5 w-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span className="font-semibold text-[#2C3E50] text-lg">
                    {item.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pl-9">
                <p className="text-gray-600 leading-relaxed text-base">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Still Have Questions */}
        <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-serif font-bold text-[#2C3E50] mb-2">
            {t.faq.stillHaveQuestions}
          </h3>
          <p className="text-gray-600 mb-6">
            {t.faq.stillHaveQuestionsDesc}
          </p>
          <Button
            onClick={() => scrollToSection('#contact')}
            className="bg-[#D4AF37] hover:bg-[#B8941F] text-white font-medium"
          >
            {t.faq.stillHaveQuestionsCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
