'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={`https://wa.me/34XXXXXXXXX?text=${encodeURIComponent(t.whatsapp.message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Contact via WhatsApp"
    >
      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-25" />
      
      {/* Button */}
      <div className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:bg-[#20BD5A] transition-colors hover:scale-110 transform duration-200">
        <MessageCircle className="h-7 w-7 text-white" />
      </div>

      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        <p className="text-sm font-medium text-[#2C3E50]">Chat with us</p>
        <p className="text-xs text-gray-500">Usually reply in 1 hour</p>
        {/* Arrow */}
        <div className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-white" />
      </div>
    </a>
  );
}
