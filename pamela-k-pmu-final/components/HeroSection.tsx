'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Award, Sparkles, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const trustBadges = [
    { icon: Users, text: t.hero.trust.clients },
    { icon: Award, text: t.hero.trust.certified },
    { icon: Sparkles, text: t.hero.trust.products },
    { icon: ShieldCheck, text: t.hero.trust.sterilized },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-image.png)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/90 via-[#2C3E50]/70 to-[#2C3E50]/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <Badge
              variant="outline"
              className="border-[#D4AF37] text-[#D4AF37] mb-6 px-4 py-2 text-sm font-medium bg-[#D4AF37]/10"
            >
              ✨ {t.hero.badge}
            </Badge>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-[#D4AF37] font-medium mb-4">
              {t.hero.subtitle}
            </p>

            {/* Description */}
            <p className="text-lg text-gray-200 mb-8 max-w-xl mx-auto lg:mx-0">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button
                size="lg"
                onClick={() => scrollToSection('#contact')}
                className="bg-[#D4AF37] hover:bg-[#B8941F] text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                {t.hero.cta.primary}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('#services')}
                className="border-white text-white hover:bg-white hover:text-[#2C3E50] font-semibold px-8 py-6 text-lg"
              >
                {t.hero.cta.secondary}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all"
                >
                  <badge.icon className="h-6 w-6 text-[#D4AF37] mb-2" />
                  <span className="text-xs sm:text-sm text-white text-center font-medium">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative Element - Hidden on mobile */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute -inset-4 rounded-full border-2 border-[#D4AF37]/30 animate-pulse" />
              <div className="absolute -inset-8 rounded-full border border-[#D4AF37]/20" />
              <div className="absolute -inset-12 rounded-full border border-[#D4AF37]/10" />
              
              {/* Center element */}
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[#D4AF37]/40 to-[#D4AF37]/10 backdrop-blur-sm flex items-center justify-center border border-[#D4AF37]/30">
                <div className="text-center">
                  <p className="text-6xl font-serif font-bold text-white">PK</p>
                  <p className="text-[#D4AF37] text-sm tracking-widest mt-2">PMU ARTIST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/70 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
