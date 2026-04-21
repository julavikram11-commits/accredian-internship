"use client";
// ============================================================
// TrustedBy.tsx — Auto-scrolling logo marquee strip
// Uses CSS-only infinite animation for performance
// ============================================================
import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  trustedByHeading,
  trustedBySubheading,
  trustedLogos,
} from "@/data/content";

export default function TrustedBy() {
  // Duplicate logos for seamless infinite scroll effect
  const duplicatedLogos = [...trustedLogos, ...trustedLogos];

  return (
    <SectionWrapper id="trusted" background="gray" className="py-16 lg:py-20">
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-3">
          {trustedByHeading}
        </h2>
        <p className="text-surface-gray-500 max-w-xl mx-auto">
          {trustedBySubheading}
        </p>
      </div>

      {/* Marquee container — masks overflow, fades edges */}
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
        aria-label="Trusted company logos"
      >
        <div
          className="flex gap-6 items-center"
          style={{
            animation: "marquee 30s linear infinite",
            width: "max-content",
          }}
        >
          {duplicatedLogos.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex-shrink-0 flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-card border border-surface-gray-100 hover:shadow-card-hover transition-shadow duration-300 min-w-[140px]"
              role="img"
              aria-label={logo.name}
            >
              {/* Color accent dot */}
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: logo.color }}
              />
              <span className="text-surface-gray-700 font-semibold text-sm whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CSS for marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Trust indicators */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {[
          { label: "ISO 27001 Certified", icon: "🔒" },
          { label: "NASSCOM Member", icon: "🏛️" },
          { label: "GDPR Compliant", icon: "✅" },
          { label: "99.9% Uptime SLA", icon: "⚡" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 text-sm text-surface-gray-600 font-medium"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
