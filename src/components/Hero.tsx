"use client";
// ============================================================
// Hero.tsx — Full-screen hero with gradient background,
// animated headline, CTA buttons, and floating stats bar
// ============================================================
import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import { hero, stats, trustedLogos } from "@/data/content";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Subtle parallax-ish effect on hero background
  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      heroRef.current.style.backgroundPositionY = `${scrollY * 0.3}px`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0d2137 0%, #1a3a5c 50%, #1a73e8 100%)" }}
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-40 w-80 h-80 bg-brand-teal/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue-dark/10 rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col items-center text-center">
        {/* Announcement badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-8 animate-fade-in backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          {hero.badge}
        </div>

        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 max-w-4xl">
          <span className="animate-fade-up inline-block">{hero.headline}</span>
          <br />
          <span className="bg-gradient-to-r from-blue-200 via-cyan-200 to-teal-200 bg-clip-text text-transparent animate-fade-up inline-block">
            {hero.headlineAccent}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-blue-100/90 max-w-2xl mb-10 leading-relaxed animate-fade-up">
          {hero.subheadline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up">
          <Button
            href={hero.primaryHref}
            variant="white"
            size="lg"
            id="hero-primary-cta"
            className="shadow-glow font-bold"
          >
            🚀 {hero.primaryCTA}
          </Button>
          <Button
            href={hero.secondaryHref}
            variant="outline"
            size="lg"
            id="hero-secondary-cta"
          >
            {hero.secondaryCTA} →
          </Button>
        </div>

        {/* Trusted by mini-strip */}
        <div className="text-blue-200/70 text-sm mb-4 font-medium">
          {hero.trustedText}
        </div>
        <div className="flex flex-wrap justify-center gap-4 items-center max-w-2xl">
          {trustedLogos.slice(0, 6).map((logo) => (
            <div
              key={logo.name}
              className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold tracking-wide"
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 w-full bg-white/10 backdrop-blur-md border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center lg:px-8"
              >
                <span className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="text-sm text-blue-200/80 font-medium mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs font-medium tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-0.5 h-8 bg-white/30 rounded-full">
          <div className="w-full h-1/2 bg-white/70 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
