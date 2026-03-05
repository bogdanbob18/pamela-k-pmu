'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gift, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function OfferSection() {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#2C3E50] via-[#34495E] to-[#2C3E50] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #D4AF37 2%, transparent 2.5%),
                             radial-gradient(circle at 75% 75%, #D4AF37 2%, transparent 2.5%)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <Badge className="bg-[#D4AF37] text-white mb-6 px-4 py-2 text-sm font-semibold animate-pulse">
              <Gift className="h-4 w-4 mr-2" />
              {t.offer.badge}
            </Badge>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              {t.offer.title}
            </h2>

            {/* Subtitle */}
            <p className="text-xl text-[#D4AF37] font-medium mb-4">
              {t.offer.subtitle}
            </p>

            {/* Description */}
            <p className="text-lg text-gray-300 mb-8">
              {t.offer.description}
            </p>

            {/* Spots Warning */}
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-8 text-[#D4AF37]">
              <AlertCircle className="h-5 w-5" />
              <span className="font-semibold">{t.offer.spots}</span>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              onClick={() => scrollToSection('#contact')}
              className="bg-[#D4AF37] hover:bg-[#B8941F] text-white font-semibold px-10 py-6 text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              {t.offer.cta}
            </Button>
          </div>

          {/* Right Content - Benefits Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              {t.offer.includesTitle}
            </h3>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {t.offer.includes.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-lg"
                >
                  <CheckCircle className="h-6 w-6 text-[#27AE60] flex-shrink-0" />
                  <span className="text-white text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Value Badge */}
            <div className="text-center pt-6 border-t border-white/20">
              <p className="text-[#D4AF37] font-bold text-lg">
                {t.offer.value}
              </p>
            </div>

            {/* Timer/Warning */}
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-300">
              <Clock className="h-5 w-5" />
              <span className="text-sm">{t.offer.terms}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
