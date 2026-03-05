'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { XCircle, Sparkles } from 'lucide-react';

export default function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Problem Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C3E50] mb-4">
            {t.problem.title}
          </h2>
          <p className="text-lg text-gray-600">{t.problem.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Pain Points */}
          <div className="space-y-4">
            {t.problem.painPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-lg">{point}</p>
              </div>
            ))}
          </div>

          {/* Solution Teaser */}
          <div className="bg-gradient-to-br from-[#2C3E50] to-[#34495E] rounded-2xl p-8 lg:p-12 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold">
                {t.problem.solution.title}
              </h3>
            </div>
            <p className="text-lg text-gray-200 leading-relaxed">
              {t.problem.solution.description}
            </p>
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-[#D4AF37] font-semibold text-lg">
                ✓ Natural-looking results
              </p>
              <p className="text-[#D4AF37] font-semibold text-lg mt-2">
                ✓ Save hours every week
              </p>
              <p className="text-[#D4AF37] font-semibold text-lg mt-2">
                ✓ Wake up ready to go
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
