// ============================================================
// Card.tsx — Reusable card primitive with hover effects
// ============================================================
import { CardProps } from "@/types";

export default function Card({
  children,
  className = "",
  hover = true,
  padding = "md",
  id,
}: CardProps) {
  const paddingClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      id={id}
      className={`
        bg-white rounded-2xl shadow-card border border-surface-gray-100
        ${hover ? "hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300" : ""}
        ${paddingClasses[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
