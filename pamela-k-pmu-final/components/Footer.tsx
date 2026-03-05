'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
  Heart,
} from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const services = [
    'Microblading',
    'Lip Blush',
    'Permanent Eyeliner',
    'Touch-ups',
    'Color Correction',
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2C3E50] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-serif font-bold">Pamela K</h3>
              <p className="text-[#D4AF37] text-sm tracking-widest mt-1">PMU ARTIST</p>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {t.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
              {t.footer.services}
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#D4AF37]">
              {t.footer.contact}
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+34XXXXXXXXX"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  <span>{t.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@pamelak-pmu.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span>{t.contact.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="h-5 w-5" />
                  <span>{t.contact.address}</span>
                </div>
              </li>
            </ul>

            {/* Book Now Button */}
            <Button
              onClick={() => scrollToSection('#contact')}
              className="mt-6 w-full bg-[#D4AF37] hover:bg-[#B8941F] text-white font-medium"
            >
              {t.nav.bookNow}
            </Button>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            {t.footer.copyright}
          </p>
          
          {/* Payment Methods */}
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm">{t.footer.paymentMethods}:</span>
            <div className="flex gap-2">
              <div className="px-3 py-1 bg-white/10 rounded text-xs font-medium">VISA</div>
              <div className="px-3 py-1 bg-white/10 rounded text-xs font-medium">MC</div>
              <div className="px-3 py-1 bg-white/10 rounded text-xs font-medium">PayPal</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
