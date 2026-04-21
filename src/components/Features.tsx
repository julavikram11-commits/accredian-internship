"use client";
// ============================================================
// Features.tsx — Feature cards with scroll-in animations
// Uses IntersectionObserver for staggered reveal effect
// ============================================================
import { useEffect, useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { featuresHeading, featuresSubheading, features } from "@/data/content";

export default function Features() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Staggered reveal — each card fades up as it enters viewport
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      // Set initial hidden state
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // Stagger delay based on card index
            setTimeout(() => {
              if (card) {
                card.style.transition =
                  "opacity 0.6s ease-out, transform 0.6s ease-out";
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
              }
            }, index * 100);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(card);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const badgeVariantMap: Record<
    string,
    "blue" | "purple" | "green" | "orange"
  > = {
    Exclusive: "purple",
    Popular: "orange",
  };

  return (
    <SectionWrapper id="features" background="white">
      {/* Section header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue-50 text-brand-blue text-sm font-semibold mb-4">
          ✨ Why Accredian Enterprise
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy mb-4 max-w-3xl mx-auto leading-tight">
          {featuresHeading}
        </h2>
        <p className="text-surface-gray-500 max-w-2xl mx-auto text-lg">
          {featuresSubheading}
        </p>
      </div>

      {/* Feature cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
          >
            <Card
              hover
              padding="lg"
              className="h-full group relative overflow-hidden"
              id={`feature-card-${feature.id}`}
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/0 to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              {/* Badge (if present) */}
              {feature.badge && (
                <div className="absolute top-4 right-4">
                  <Badge
                    variant={badgeVariantMap[feature.badge] || "blue"}
                  >
                    {feature.badge}
                  </Badge>
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-brand-blue-50 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-surface-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Learn more link */}
              <div className="mt-4 flex items-center gap-1 text-brand-blue text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-brand-blue-50 border border-brand-blue-100">
          <span className="text-2xl">🎯</span>
          <div className="text-left">
            <p className="font-bold text-brand-navy text-sm">
              Want a custom solution?
            </p>
            <p className="text-surface-gray-500 text-xs">
              Our enterprise team designs tailored programs for your needs.
            </p>
          </div>
          <a
            href="#contact"
            className="ml-4 px-4 py-2 bg-brand-blue text-white text-sm font-semibold rounded-lg hover:bg-brand-blue-dark transition-colors duration-200 whitespace-nowrap"
          >
            Talk to Us
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
