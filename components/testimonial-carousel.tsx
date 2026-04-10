"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    text: "Where do I even begin!!! I am totally in love with this place. The service is outstanding. Meena is such a wonderful host. The food is great. We are regulars here and it never fails to disappoint. The steaks and molten lava cake are absolutely gorgeous.",
    author: "Anoushka Mendes",
    rating: 5,
    date: "2 months ago",
  },
  {
    id: 2,
    text: "Great food and even better service. Meena & Altaf are always present and ensuring their guests are well taken care of. It feels like family serving family. The ice cream is a must-try!",
    author: "Rahul Sharma",
    rating: 5,
    date: "1 month ago",
  },
  {
    id: 3,
    text: "Best pizza in Dar es Salaam, hands down! The heart-shaped Chipolata pizza is perfect for date nights. Cozy atmosphere and the staff remembers your name. Will keep coming back!",
    author: "Sarah M.",
    rating: 5,
    date: "3 weeks ago",
  },
  {
    id: 4,
    text: "The grilled fish here is absolutely divine. Fresh, perfectly seasoned, and the spicy garlic sauce is addictive. Friendly staff and great ambiance. Highly recommend for seafood lovers!",
    author: "James K.",
    rating: 5,
    date: "1 month ago",
  },
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main Card */}
      <div className="relative bg-card rounded-3xl border border-border p-8 md:p-12 overflow-hidden">
        {/* Quote Icon */}
        <Quote
          size={80}
          className="absolute top-6 right-6 text-gold/10"
          strokeWidth={1}
        />

        {/* Testimonial Content */}
        <div className="relative space-y-6">
          {/* Stars */}
          <div className="flex gap-1">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-gold"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          {/* Quote */}
          <p className="text-lg md:text-xl text-foreground leading-relaxed font-serif italic">
            &ldquo;{testimonials[currentIndex].text}&rdquo;
          </p>

          {/* Author */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="text-gold font-semibold text-lg">
                {testimonials[currentIndex].author.charAt(0)}
              </span>
            </div>
            <div>
              <p className="font-semibold text-foreground">
                {testimonials[currentIndex].author}
              </p>
              <p className="text-sm text-muted-foreground">
                {testimonials[currentIndex].date}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={goToPrevious}
          className="p-2 rounded-full border border-border hover:border-gold hover:text-gold transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrentIndex(index);
              }}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentIndex === index ? "bg-gold w-8" : "bg-border"
              )}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={goToNext}
          className="p-2 rounded-full border border-border hover:border-gold hover:text-gold transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
