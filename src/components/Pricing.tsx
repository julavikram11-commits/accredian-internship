"use client";
// ============================================================
// Pricing.tsx — Three-tier pricing cards with highlighted plan
// Toggle for annual/monthly pricing (simulated discount)
// ============================================================
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { pricingHeading, pricingSubheading, pricingPlans } from "@/data/content";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  // Apply a 20% discount for annual billing (just cosmetic for this clone)
  const getDisplayPrice = (price: string) => {
    if (price === "Custom") return price;
    const numeric = parseInt(price.replace(/[^0-9]/g, ""));
    if (isNaN(numeric)) return price;
    return isAnnual
      ? `₹${Math.round(numeric * 0.8)}`
      : price;
  };

  return (
    <SectionWrapper id="pricing" background="white">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue-50 text-brand-blue text-sm font-semibold mb-4">
          💳 Transparent Pricing
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
          {pricingHeading}
        </h2>
        <p className="text-surface-gray-500 max-w-xl mx-auto text-lg">
          {pricingSubheading}
        </p>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span
            className={`text-sm font-medium ${
              !isAnnual ? "text-brand-navy" : "text-surface-gray-400"
            }`}
          >
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
              isAnnual ? "bg-brand-blue" : "bg-surface-gray-200"
            }`}
            role="switch"
            aria-checked={isAnnual}
            aria-label="Toggle annual billing"
            id="billing-toggle"
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${
                isAnnual ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium ${
              isAnnual ? "text-brand-navy" : "text-surface-gray-400"
            }`}
          >
            Annual
            <Badge variant="green" className="ml-2 !text-[10px] !py-0.5">
              Save 20%
            </Badge>
          </span>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            id={`pricing-plan-${plan.id}`}
            className={`relative flex flex-col rounded-3xl border-2 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover ${
              plan.highlighted
                ? "border-brand-blue shadow-glow bg-brand-navy"
                : "border-surface-gray-200 shadow-card bg-white"
            }`}
          >
            {/* Badge for popular plan */}
            {plan.badge && (
              <div className="absolute -top-px left-1/2 -translate-x-1/2">
                <div className="bg-brand-blue text-white text-xs font-bold px-6 py-1.5 rounded-b-xl">
                  {plan.badge}
                </div>
              </div>
            )}

            <div className="p-8 flex flex-col flex-1">
              {/* Plan name */}
              <h3
                className={`text-xl font-bold mb-2 ${
                  plan.highlighted ? "text-white" : "text-brand-navy"
                }`}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="flex items-end gap-1 mb-2">
                <span
                  className={`text-4xl font-black ${
                    plan.highlighted ? "text-white" : "text-brand-navy"
                  }`}
                >
                  {getDisplayPrice(plan.price)}
                </span>
                <span
                  className={`text-sm mb-1.5 ${
                    plan.highlighted ? "text-blue-200" : "text-surface-gray-500"
                  }`}
                >
                  {plan.price !== "Custom" ? `/${plan.period}` : plan.period}
                </span>
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-blue-200" : "text-surface-gray-500"
                }`}
              >
                {plan.description}
              </p>

              {/* Divider */}
              <div
                className={`h-px mb-6 ${
                  plan.highlighted ? "bg-white/20" : "bg-surface-gray-100"
                }`}
              />

              {/* Feature list */}
              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 text-sm ${
                      plan.highlighted ? "text-blue-100" : "text-surface-gray-600"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5 ${
                        plan.highlighted
                          ? "bg-brand-blue text-white"
                          : "bg-brand-blue-50 text-brand-blue"
                      }`}
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                href="#contact"
                variant={plan.highlighted ? "white" : "outline-blue"}
                size="md"
                className="w-full justify-center"
                id={`pricing-cta-${plan.id}`}
              >
                {plan.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-center text-surface-gray-400 text-sm mt-10">
        All plans include a 14-day free trial. No credit card required. Cancel
        anytime.
      </p>
    </SectionWrapper>
  );
}
