"use client";
// ============================================================
// LeadForm.tsx — Lead capture form with client-side validation
// Submits to /api/leads Next.js API route
// Shows loading spinner and success/error states
// ============================================================
import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import {
  leadFormHeading,
  leadFormSubheading,
  leadFormFields,
  employeeSizeOptions,
} from "@/data/content";
import { FormState, FormErrors, ApiResponse } from "@/types";

// Initial empty form state
const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  employees: "",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitState, setSubmitState] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [apiMessage, setApiMessage] = useState("");

  // Handle input changes and clear field-level errors
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Client-side validation — returns true if valid
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Full name is required";
    else if (form.name.trim().length < 2)
      newErrors.name = "Name must be at least 2 characters";

    if (!form.email.trim()) newErrors.email = "Work email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email address";

    if (!form.company.trim()) newErrors.company = "Company name is required";

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[+]?[\d\s\-()]{8,15}$/.test(form.phone))
      newErrors.phone = "Please enter a valid phone number";

    if (!form.employees) newErrors.employees = "Please select your team size";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setSubmitState("idle");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok) throw new Error(data.message || "Submission failed");

      setSubmitState("success");
      setApiMessage(data.message);
      setForm(initialForm); // Reset form on success
    } catch (err) {
      setSubmitState("error");
      setApiMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Input field component (inline to avoid prop drilling)
  const inputClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3 rounded-xl border text-surface-gray-800 placeholder-surface-gray-400 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent ${
      errors[field]
        ? "border-red-400 bg-red-50"
        : "border-surface-gray-200 bg-white hover:border-brand-blue-light"
    }`;

  return (
    <SectionWrapper id="contact" background="gradient">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: content */}
        <div className="text-white">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-blue-200 text-sm font-semibold mb-6 border border-white/20">
            📞 Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {leadFormHeading}
          </h2>
          <p className="text-blue-100/80 text-lg mb-10 leading-relaxed">
            {leadFormSubheading}
          </p>

          {/* Benefits list */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: "⚡",
                text: "Response within 24 hours — guaranteed",
              },
              {
                icon: "🎯",
                text: "Tailored demo for your specific use case",
              },
              {
                icon: "🔒",
                text: "100% confidential — no spam, ever",
              },
              {
                icon: "🏆",
                text: "Free L&D maturity assessment included",
              },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm flex-shrink-0">
                  {item.icon}
                </div>
                <span className="text-blue-100 text-sm">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Social proof numbers */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { value: "200+", label: "Enterprises" },
              { value: "50K+", label: "Learners" },
              { value: "24hr", label: "Response" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center px-3 py-4 rounded-2xl bg-white/10 border border-white/20"
              >
                <div className="text-2xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-blue-200/70 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div className="bg-white rounded-3xl shadow-glow p-8 lg:p-10">
          {/* Success state */}
          {submitState === "success" ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-6">
                ✅
              </div>
              <h3 className="text-2xl font-bold text-brand-navy mb-3">
                We&apos;ll be in touch soon!
              </h3>
              <p className="text-surface-gray-500 mb-6">{apiMessage}</p>
              <Button
                onClick={() => setSubmitState("idle")}
                variant="primary"
                size="md"
                id="form-reset-button"
              >
                Submit Another Request
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Lead capture form"
            >
              <h3 className="text-2xl font-bold text-brand-navy mb-2">
                Schedule Your Free Demo
              </h3>
              <p className="text-surface-gray-500 text-sm mb-6">
                Fill in the details below and our team will personalize a demo
                for you.
              </p>

              {/* Error banner */}
              {submitState === "error" && (
                <div className="p-4 mb-5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                  ⚠️ {apiMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.name} *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={inputClass("name")}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Work Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.email} *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className={inputClass("email")}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.company} *
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className={inputClass("company")}
                    autoComplete="organization"
                  />
                  {errors.company && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.company}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.phone} *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputClass("phone")}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Team Size — full width */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="employees"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.employees} *
                  </label>
                  <select
                    id="employees"
                    name="employees"
                    value={form.employees}
                    onChange={handleChange}
                    className={`${inputClass("employees")} cursor-pointer`}
                  >
                    <option value="">Select team size...</option>
                    {employeeSizeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.employees && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.employees}
                    </p>
                  )}
                </div>

                {/* Message — full width */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-surface-gray-700 mb-1.5"
                  >
                    {leadFormFields.message}{" "}
                    <span className="text-surface-gray-400 font-normal">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your upskilling goals, specific programs you're interested in, or challenges you face..."
                    className={`${inputClass("message")} resize-none`}
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="mt-6">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={isLoading}
                  className="w-full justify-center text-base font-bold"
                  id="form-submit-button"
                >
                  {isLoading ? "Submitting..." : "🚀 Request Free Demo"}
                </Button>
                <p className="text-center text-surface-gray-400 text-xs mt-3">
                  By submitting, you agree to our Privacy Policy. No spam, ever.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
