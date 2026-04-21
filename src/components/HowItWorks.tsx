"use client";
// ============================================================
// HowItWorks.tsx — Numbered process steps with connecting line
// Alternates layout for visual interest
// ============================================================
import { useEffect, useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { howItWorksHeading, howItWorksSubheading, steps } from "@/data/content";

export default function HowItWorks() {
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Reveal each step as it scrolls into view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepsRef.current.forEach((step, index) => {
      if (!step) return;
      step.style.opacity = "0";
      step.style.transform = index % 2 === 0 ? "translateX(-30px)" : "translateX(30px)";

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (step) {
                step.style.transition =
                  "opacity 0.7s ease-out, transform 0.7s ease-out";
                step.style.opacity = "1";
                step.style.transform = "translateX(0)";
              }
            }, index * 150);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );

      observer.observe(step);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <SectionWrapper id="how-it-works" background="gray">
      {/* Section header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue-50 text-brand-blue text-sm font-semibold mb-4">
          ⚡ Rapid Deployment
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
          {howItWorksHeading}
        </h2>
        <p className="text-surface-gray-500 max-w-2xl mx-auto text-lg">
          {howItWorksSubheading}
        </p>
      </div>

      {/* Steps — Desktop: alternating left/right, Mobile: stacked */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical connecting line (desktop only) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue via-brand-blue-light to-brand-teal -translate-x-1/2" />

        <div className="flex flex-col gap-12 lg:gap-0">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  stepsRef.current[index] = el;
                }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } lg:mb-16`}
              >
                {/* Content card */}
                <div
                  className={`lg:w-5/12 ${
                    isEven ? "lg:pr-16 lg:text-right" : "lg:pl-16 lg:text-left"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-card border border-surface-gray-100 p-6 lg:p-8 hover:shadow-card-hover transition-shadow duration-300 group">
                    {/* Step number badge */}
                    <div
                      className={`inline-flex items-center gap-2 mb-4 ${
                        isEven ? "lg:flex-row-reverse" : ""
                      }`}
                    >
                      <span className="text-3xl">{step.icon}</span>
                      <span className="text-xs font-bold tracking-widest uppercase text-brand-blue bg-brand-blue-50 px-2.5 py-1 rounded-full">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-surface-gray-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center connector dot */}
                <div className="hidden lg:flex lg:w-2/12 justify-center items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-sm shadow-glow z-10">
                    {step.number}
                  </div>
                </div>

                {/* Spacer on alternate side (desktop) */}
                <div className="hidden lg:block lg:w-5/12" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom timeline callout */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 px-8 py-4 bg-brand-blue rounded-2xl text-white shadow-glow">
          <span className="text-2xl">⏱️</span>
          <span className="font-semibold">
            From kickoff to live enrollment in{" "}
            <strong className="text-cyan-200">just 48 hours</strong>
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
