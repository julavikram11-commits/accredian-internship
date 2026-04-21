// ============================================================
// SectionWrapper.tsx — Consistent section layout wrapper
// Handles section IDs, padding, and background variants
// ============================================================
import React from "react";
import { SectionWrapperProps } from "@/types";

export default function SectionWrapper({
  children,
  id,
  className = "",
  background = "white",
}: SectionWrapperProps) {
  const backgroundClasses: Record<string, string> = {
    white: "bg-white",
    gray: "bg-slate-50",
    navy: "",
    gradient: "",
  };

  const backgroundStyles: Record<string, React.CSSProperties> = {
    white: {},
    gray: {},
    navy: { background: "#0d2137", color: "white" },
    gradient: {
      background:
        "linear-gradient(135deg, #0d2137 0%, #1a3a5c 50%, #1a73e8 100%)",
      color: "white",
    },
  };

  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${backgroundClasses[background]} ${className}`}
      style={backgroundStyles[background]}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
