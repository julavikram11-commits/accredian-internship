"use client";
// ============================================================
// Testimonials.tsx — Testimonial card carousel
// Auto-cycles every 5s, supports manual dot navigation
// ============================================================
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  testimonialsHeading,
  testimonialsSubheading,
  testimonials,
} from "@/data/content";

// Star rating SVG component
function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.168c.969 0 1.371 1.24.588 1.81l-3.374 2.452a1 1 0 00-.364 1.118l1.286 3.967c.3.921-.755 1.688-1.54 1.118l-3.374-2.452a1 1 0 00-1.176 0l-3.374 2.452c-.784.57-1.838-.197-1.539-1.118l1.286-3.967a1 1 0 00-.364-1.118L2.055 9.394c-.783-.57-.38-1.81.588-1.81h4.168a1 1 0 00.95-.69l1.288-3.967z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <SectionWrapper id="testimonials" background="navy">
      {/* Section header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-4 border border-white/20">
          💬 Social Proof
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          {testimonialsHeading}
        </h2>
        <p className="text-blue-200/80 max-w-2xl mx-auto text-lg">
          {testimonialsSubheading}
        </p>
      </div>

      {/* Testimonial card — featured (active) */}
      <div
        className="max-w-3xl mx-auto mb-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`transition-all duration-500 ${
              index === activeIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95 hidden"
            }`}
            role="article"
            aria-label={`Testimonial from ${testimonial.author}`}
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-12">
              {/* Quote mark */}
              <div className="text-6xl text-brand-blue/50 font-serif leading-none mb-4">
                &ldquo;
              </div>

              {/* Stars */}
              <StarRating />

              {/* Quote text */}
              <blockquote className="mt-4 text-lg lg:text-xl text-white/90 leading-relaxed italic mb-8">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-blue-200/80 text-sm">
                    {testimonial.role} · {testimonial.company}
                  </div>
                </div>
                {/* Verified badge */}
                <div className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-green-300 text-xs font-medium">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation controls */}
      <div className="flex flex-col items-center gap-6">
        {/* Dot indicators */}
        <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`View testimonial ${index + 1}`}
              className={`transition-all duration-300 rounded-full ${
                index === activeIndex
                  ? "w-8 h-2 bg-brand-blue"
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Prev / Next arrows */}
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-200"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-brand-blue border border-brand-blue flex items-center justify-center text-white hover:bg-brand-blue-dark transition-colors duration-200"
          >
            →
          </button>
        </div>
      </div>

      {/* All testimonials mini grid below carousel */}
      <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {testimonials.map((t, index) => (
          <button
            key={t.id}
            onClick={() => setActiveIndex(index)}
            className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
              index === activeIndex
                ? "bg-white/15 border-white/30"
                : "bg-white/5 border-white/10 hover:bg-white/10"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: t.color }}
              >
                {t.initials}
              </div>
              <span className="text-white text-xs font-semibold truncate">
                {t.author}
              </span>
            </div>
            <p className="text-blue-200/60 text-xs line-clamp-2">{t.quote}</p>
          </button>
        ))}
      </div>
    </SectionWrapper>
  );
}
