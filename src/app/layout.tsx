import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load Inter font — closest to Accredian's typography
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a73e8",
};

export const metadata: Metadata = {
  title: "Accredian Enterprise | Upskill Your Workforce at Scale",
  description:
    "Accredian Enterprise empowers organizations to build future-ready teams through world-class learning programs from IIMs, IITs & top global institutions. Used by 200+ enterprises.",
  keywords: [
    "enterprise learning",
    "corporate training",
    "upskilling",
    "L&D",
    "IIM certification",
    "employee training platform",
    "accredian enterprise",
  ],
  openGraph: {
    title: "Accredian Enterprise | Upskill Your Workforce at Scale",
    description:
      "Empower your teams with world-class learning programs from IIMs, IITs and global institutions.",
    type: "website",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise",
    description: "Build future-ready teams at scale.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased bg-white text-surface-gray-800">
        {children}
      </body>
    </html>
  );
}
