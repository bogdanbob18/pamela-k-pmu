'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Instagram,
  Facebook,
} from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    const whatsappMessage = `Hi! I'm ${formData.name}. ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/34XXXXXXXXX?text=${encodedMessage}`, '_blank');
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t.contact.phone,
      href: 'tel:+34XXXXXXXXX',
    },
    {
      icon: Mail,
      label: t.contact.email,
      href: 'mailto:info@pamelak-pmu.com',
    },
    {
      icon: MapPin,
      label: t.contact.address,
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#D4AF37] text-[#D4AF37] mb-4 px-4 py-1"
          >
            Contact
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C3E50] mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info & WhatsApp */}
          <div className="space-y-8">
            {/* Description */}
            <div>
              <p className="text-lg text-gray-600 mb-6">
                {t.contact.description}
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-[#D4AF37]/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors">
                    <info.icon className="h-5 w-5 text-[#D4AF37] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[#2C3E50] font-medium">{info.label}</span>
                </a>
              ))}
            </div>

            {/* Working Hours */}
            <div className="flex items-center gap-4 p-4 bg-[#2C3E50] rounded-lg text-white">
              <Clock className="h-6 w-6 text-[#D4AF37]" />
              <div>
                <p className="font-medium">{t.contact.workingHours}</p>
                <p className="text-gray-300">{t.contact.workingHoursSat}</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-r from-[#27AE60] to-[#2ECC71] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-lg">{t.contact.quickResponse}</p>
                  <p className="text-white/80 text-sm">{t.contact.quickResponseTime}</p>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full bg-white text-[#27AE60] hover:bg-gray-100 font-semibold"
                onClick={() =>
                  window.open(
                    `https://wa.me/34XXXXXXXXX?text=${encodeURIComponent(t.whatsapp.message)}`,
                    '_blank'
                  )
                }
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                {t.contact.whatsapp}
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-gray-600">{t.contact.followUs}</span>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-gray-600 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-gray-600 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-gray-600 transition-colors"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif font-bold text-[#2C3E50] mb-6">
                {t.contact.sendMessage}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t.contact.formName}</Label>
                    <Input
                      id="name"
                      placeholder={t.contact.formNamePlaceholder}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t.contact.formPhone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={t.contact.formPhonePlaceholder}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.contact.formEmail}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t.contact.formEmailPlaceholder}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">{t.contact.formMessage}</Label>
                  <Textarea
                    id="message"
                    placeholder={t.contact.formMessagePlaceholder}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="min-h-[120px] border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-white font-semibold"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {t.contact.formSubmit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
