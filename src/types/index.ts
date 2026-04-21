// ============================================================
// types/index.ts — Shared TypeScript interfaces
// ============================================================

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white" | "outline-blue";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  id?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
  id?: string;
}

export interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "gray" | "navy" | "gradient";
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "purple" | "green" | "orange" | "gray";
  className?: string;
}

export interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  employees: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  employees?: string;
  message?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  id?: string;
}
