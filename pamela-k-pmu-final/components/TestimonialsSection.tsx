'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, ExternalLink, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#D4AF37] text-[#D4AF37] mb-4 px-4 py-1"
          >
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C3E50] mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>

          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]"
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-[#2C3E50]">
              {t.testimonials.rating}
            </span>
            <span className="text-gray-500">• {t.testimonials.totalReviews}</span>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {t.testimonials.reviews.map((review, index) => (
              <CarouselItem
                key={index}
                className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Quote Icon */}
                    <Quote className="h-8 w-8 text-[#D4AF37]/30 mb-4" />

                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                        />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-600 flex-grow mb-4 leading-relaxed">
                      "{review.text}"
                    </p>

                    {/* Client Info */}
                    <div className="flex items-center gap-3 pt-4 border-t">
                      <Avatar className="h-10 w-10 bg-[#D4AF37]">
                        <AvatarFallback className="bg-[#D4AF37] text-white font-medium">
                          {review.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-[#2C3E50]">
                          {review.name}
                        </p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-gray-500">{review.location}</p>
                          <span className="text-gray-300">•</span>
                          <Badge
                            variant="secondary"
                            className="text-xs bg-[#D4AF37]/10 text-[#D4AF37]"
                          >
                            {review.treatment}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-[#D4AF37] text-white hover:bg-[#B8941F] border-0" />
          <CarouselNext className="hidden md:flex -right-12 bg-[#D4AF37] text-white hover:bg-[#B8941F] border-0" />
        </Carousel>

        {/* Google Reviews Link */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 gap-2"
            onClick={() => window.open('#', '_blank')}
          >
            {t.testimonials.googleReviews}
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
