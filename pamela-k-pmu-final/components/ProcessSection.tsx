'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Calendar, Sparkles, Heart } from 'lucide-react';

const icons = [MessageCircle, Calendar, Sparkles, Heart];

export default function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#D4AF37] text-[#D4AF37] mb-4 px-4 py-1"
          >
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C3E50] mb-4">
            {t.process.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.process.subtitle}
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37] to-[#D4AF37]/20" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.process.steps.map((step, index) => {
              const IconComponent = icons[index];
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 h-full hover:shadow-lg transition-shadow relative z-10">
                    {/* Number Badge */}
                    <div className="absolute -top-4 left-6">
                      <div className="bg-[#D4AF37] text-white text-sm font-bold px-3 py-1 rounded-full">
                        {step.number}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6 mt-4">
                      <IconComponent className="h-8 w-8 text-[#D4AF37]" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-serif font-bold text-[#2C3E50] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Mobile/Tablet */}
                  {index < 3 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <div className="w-0.5 h-8 bg-[#D4AF37]/30" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
