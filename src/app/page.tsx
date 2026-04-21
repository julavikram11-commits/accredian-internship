// ============================================================
// page.tsx — Main landing page assembling all sections
// Components are lazily imported for code splitting
// ============================================================
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import AIAgent from "@/components/AIAgent";

export default function Home() {
  return (
    <>
      {/* Sticky navigation — rendered server-side for SEO, hydrated client-side */}
      <Navbar />

      <main>
        {/* 1. Hero — full viewport height gradient section */}
        <Hero />

        {/* 2. Trusted By — auto-scrolling logo marquee */}
        <TrustedBy />

        {/* 3. Features — card grid with scroll animations */}
        <Features />

        {/* 4. How It Works — alternating numbered steps timeline */}
        <HowItWorks />

        {/* 5. Testimonials — rotating card carousel */}
        <Testimonials />

        {/* 6. Pricing — three-tier plan comparison */}
        <Pricing />

        {/* 7. Lead Capture Form — wired to /api/leads */}
        <LeadForm />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Chatbot Agent */}
      <AIAgent />
    </>
  );
}
