import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Accredian primary brand palette
        brand: {
          blue: "#1a73e8",
          "blue-dark": "#1557b0",
          "blue-light": "#4a90e2",
          "blue-50": "#e8f0fe",
          "blue-100": "#d2e3fc",
          navy: "#0d2137",
          "navy-light": "#1a3a5c",
          teal: "#00bcd4",
          purple: "#7c3aed",
          orange: "#ff6d00",
        },
        // Neutral grays
        surface: {
          white: "#ffffff",
          "gray-50": "#f8fafc",
          "gray-100": "#f1f5f9",
          "gray-200": "#e2e8f0",
          "gray-300": "#cbd5e1",
          "gray-400": "#94a3b8",
          "gray-500": "#64748b",
          "gray-600": "#475569",
          "gray-700": "#334155",
          "gray-800": "#1e293b",
          "gray-900": "#0f172a",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 40px rgba(26,115,232,0.15)",
        nav: "0 2px 20px rgba(0,0,0,0.08)",
        glow: "0 0 40px rgba(26,115,232,0.3)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0d2137 0%, #1a3a5c 50%, #1a73e8 100%)",
        "card-gradient":
          "linear-gradient(135deg, #f8fafc 0%, #e8f0fe 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #1a73e8 0%, #7c3aed 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
