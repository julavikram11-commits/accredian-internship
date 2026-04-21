"use client";
// ============================================================
// Navbar.tsx — Sticky navigation with scroll-aware active links
// Uses IntersectionObserver to highlight the active section
// ============================================================
import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, navCTA, brandName, brandTagline } from "@/data/content";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track scroll position to add shadow and bg to navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          // Trigger when section is 40% in view
          threshold: 0.4,
          rootMargin: "-80px 0px -40% 0px",
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-nav"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="#hero"
            className="flex items-center gap-2 group"
            aria-label="Accredian Enterprise Home"
          >
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-glow transition-shadow duration-300">
              A
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
                  isScrolled ? "text-brand-navy" : "text-white"
                }`}
              >
                {brandName}
              </span>
              <span
                className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
                  isScrolled ? "text-brand-blue" : "text-blue-200"
                }`}
              >
                {brandTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-brand-blue bg-brand-blue-50"
                      : isScrolled
                      ? "text-surface-gray-600 hover:text-brand-blue hover:bg-brand-blue-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button (desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href={navCTA.href}
              variant="primary"
              size="sm"
              id="nav-cta-button"
              className="shadow-md"
            >
              {navCTA.label}
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${
              isScrolled
                ? "text-brand-navy hover:bg-surface-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
            id="mobile-menu-toggle"
          >
            {/* Hamburger icon */}
            <div className="flex flex-col gap-1.5 w-6">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-surface-gray-100 shadow-nav">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-brand-blue bg-brand-blue-50"
                      : "text-surface-gray-700 hover:text-brand-blue hover:bg-brand-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-surface-gray-100">
              <Button
                href={navCTA.href}
                variant="primary"
                size="md"
                className="w-full justify-center"
                onClick={handleNavClick}
                id="mobile-nav-cta"
              >
                {navCTA.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
