'use client';

import { useState, useEffect } from 'react';
import { useLanguage, languageNames, languageFlags } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Globe, ChevronDown, X } from 'lucide-react';
import { Language } from '@/lib/translations';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'home', href: '#home' },
  { key: 'services', href: '#services' },
  { key: 'testimonials', href: '#testimonials' },
  { key: 'process', href: '#process' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
];

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center space-x-2"
          >
            <span
              className={cn(
                'text-xl md:text-2xl font-serif font-bold transition-colors',
                isScrolled ? 'text-[#2C3E50]' : 'text-white'
              )}
            >
              Pamela K
            </span>
            <span
              className={cn(
                'text-sm md:text-base font-light hidden sm:block transition-colors',
                isScrolled ? 'text-[#D4AF37]' : 'text-[#D4AF37]'
              )}
            >
              PMU Artist
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-[#D4AF37] cursor-pointer',
                  isScrolled ? 'text-[#2C3E50]' : 'text-white'
                )}
              >
                {t.nav[item.key as keyof typeof t.nav]}
              </a>
            ))}
          </div>

          {/* Right side: Language switcher + CTA */}
          <div className="flex items-center space-x-3">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'gap-1 px-2 h-9',
                    isScrolled ? 'text-[#2C3E50] hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'
                  )}
                >
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{languageNames[language]}</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {(['en', 'es', 'fr'] as Language[]).map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={cn(
                      'cursor-pointer',
                      language === lang && 'bg-[#D4AF37]/10 text-[#D4AF37]'
                    )}
                  >
                    <span className="mr-2">{languageFlags[lang]}</span>
                    {languageNames[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Book Now Button */}
            <Button
              onClick={() => scrollToSection('#contact')}
              className="hidden md:flex bg-[#D4AF37] hover:bg-[#B8941F] text-white font-medium"
            >
              {t.nav.bookNow}
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'lg:hidden',
                    isScrolled ? 'text-[#2C3E50]' : 'text-white'
                  )}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xl font-serif font-bold text-[#2C3E50]">
                      Pamela K
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Mobile Navigation Links */}
                  <div className="flex flex-col space-y-4">
                    {navItems.map((item) => (
                      <a
                        key={item.key}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.href);
                        }}
                        className="text-lg font-medium text-[#2C3E50] hover:text-[#D4AF37] transition-colors py-2"
                      >
                        {t.nav[item.key as keyof typeof t.nav]}
                      </a>
                    ))}
                  </div>

                  {/* Mobile Language Switcher */}
                  <div className="mt-8 pt-8 border-t">
                    <p className="text-sm text-gray-500 mb-3">Language</p>
                    <div className="flex gap-2">
                      {(['en', 'es', 'fr'] as Language[]).map((lang) => (
                        <Button
                          key={lang}
                          variant={language === lang ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setLanguage(lang)}
                          className={cn(
                            'flex-1',
                            language === lang
                              ? 'bg-[#D4AF37] hover:bg-[#B8941F] text-white'
                              : 'border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10'
                          )}
                        >
                          {languageFlags[lang]} {lang.toUpperCase()}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile CTA */}
                  <div className="mt-auto pt-8">
                    <Button
                      onClick={() => scrollToSection('#contact')}
                      className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-white font-medium py-6 text-lg"
                    >
                      {t.nav.bookNow}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
