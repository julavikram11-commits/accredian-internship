// ============================================================
// Badge.tsx — Small label badge component
// ============================================================
import { BadgeProps } from "@/types";

export default function Badge({
  children,
  variant = "blue",
  className = "",
}: BadgeProps) {
  const variantClasses = {
    blue: "bg-brand-blue-50 text-brand-blue border border-brand-blue-100",
    purple: "bg-purple-50 text-purple-700 border border-purple-100",
    green: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    orange: "bg-orange-50 text-orange-700 border border-orange-100",
    gray: "bg-surface-gray-100 text-surface-gray-600 border border-surface-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
