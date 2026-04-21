"use client";
// ============================================================
// Button.tsx — Reusable button primitive
// Supports multiple variants, sizes, link mode, and loading state
// ============================================================
import Link from "next/link";
import { ButtonProps } from "@/types";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  disabled = false,
  loading = false,
  className = "",
  type = "button",
  id,
}: ButtonProps) {
  // Variant base classes — each variant owns its own complete color set.
  // IMPORTANT: Never override color classes via the className prop;
  // add a new variant instead. This prevents Tailwind class conflicts.
  const variantClasses: Record<string, string> = {
    // Blue bg + white text — standard primary on light backgrounds
    primary:
      "bg-[#1a73e8] text-white hover:bg-[#1557b0] shadow-md",
    // White bg + blue text — use on dark/gradient backgrounds
    white:
      "bg-white text-[#1a73e8] hover:bg-blue-50 shadow-lg",
    // White bg + blue border — secondary action on light backgrounds
    secondary:
      "bg-white text-[#1a73e8] border-2 border-[#1a73e8] hover:bg-blue-50",
    // Transparent + white border/text — use on dark/gradient backgrounds
    outline:
      "bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#0d2137]",
    // Transparent + blue text — minimal ghost button
    ghost:
      "bg-transparent text-[#1a73e8] hover:bg-[#e8f0fe]",
    // Transparent + blue border — outline on light backgrounds
    "outline-blue":
      "bg-transparent text-[#1a73e8] border-2 border-[#1a73e8] hover:bg-[#1a73e8] hover:text-white",
  };

  // Size classes
  const sizeClasses: Record<string, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

  // className prop is only for layout/spacing overrides (w-full, mt-4, etc.)
  // — NOT for color overrides
  const combinedClasses = `${baseClasses} ${variantClasses[variant] ?? variantClasses.primary} ${sizeClasses[size] ?? sizeClasses.md} ${className}`;

  // Loading spinner SVG
  const Spinner = () => (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8z"
      />
    </svg>
  );

  // Render as <a> (via Next.js Link) when href is provided
  if (href) {
    return (
      <Link href={href} id={id} className={combinedClasses}>
        {loading && <Spinner />}
        {children}
      </Link>
    );
  }

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={combinedClasses}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
