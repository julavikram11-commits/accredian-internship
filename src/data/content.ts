// ============================================================
// content.ts — Single source of truth for all static text/data
// Extracted so components never contain hardcoded strings
// ============================================================

// ---------- TYPES ----------
export interface NavLink {
  label: string;
  href: string;
}

export interface TrustedLogo {
  name: string;
  abbreviation: string;
  color: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  color: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

export interface FooterSection {
  title: string;
  links: { label: string; href: string }[];
}

export interface StatItem {
  value: string;
  label: string;
}

// ---------- NAVBAR ----------
export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = {
  label: "Schedule a Demo",
  href: "#contact",
};

export const brandName = "Accredian";
export const brandTagline = "Enterprise";

// ---------- HERO ----------
export const hero = {
  badge: "🚀 Trusted by 200+ Leading Enterprises",
  headline: "Transform Your Workforce with",
  headlineAccent: "World-Class Learning",
  subheadline:
    "Accredian Enterprise empowers organizations to upskill teams at scale — with curated programs from IIMs, IITs & top global institutions, seamlessly integrated into your L&D workflow.",
  primaryCTA: "Get a Free Demo",
  secondaryCTA: "Explore Programs",
  primaryHref: "#contact",
  secondaryHref: "#features",
  trustedText: "Trusted by teams at",
};

// ---------- STATS ----------
export const stats: StatItem[] = [
  { value: "200+", label: "Enterprise Clients" },
  { value: "50,000+", label: "Employees Trained" },
  { value: "95%", label: "Satisfaction Rate" },
  { value: "150+", label: "Expert-Led Programs" },
];

// ---------- TRUSTED BY ----------
export const trustedByHeading = "Trusted by Industry Leaders";
export const trustedBySubheading =
  "Join 200+ forward-thinking companies that trust Accredian to build future-ready teams.";

export const trustedLogos: TrustedLogo[] = [
  { name: "Google", abbreviation: "Google", color: "#4285F4" },
  { name: "Microsoft", abbreviation: "Microsoft", color: "#00A4EF" },
  { name: "Amazon", abbreviation: "Amazon", color: "#FF9900" },
  { name: "Infosys", abbreviation: "Infosys", color: "#007CC3" },
  { name: "Wipro", abbreviation: "Wipro", color: "#341C69" },
  { name: "TCS", abbreviation: "TCS", color: "#0052CC" },
  { name: "HDFC Bank", abbreviation: "HDFC", color: "#004C8F" },
  { name: "Deloitte", abbreviation: "Deloitte", color: "#86BC25" },
  { name: "Accenture", abbreviation: "Accenture", color: "#A100FF" },
  { name: "IBM", abbreviation: "IBM", color: "#1F70C1" },
];

// ---------- FEATURES ----------
export const featuresHeading = "Why Leading Enterprises Choose Accredian";
export const featuresSubheading =
  "A comprehensive enterprise learning platform built for scale, quality, and measurable outcomes.";

export const features: Feature[] = [
  {
    id: "f1",
    icon: "🎓",
    title: "World-Class Academic Partnerships",
    description:
      "Programs co-designed with IIM Calcutta, IIT Delhi, ISB, and 30+ premium institutions ensuring highest quality curriculum.",
    badge: "Exclusive",
  },
  {
    id: "f2",
    icon: "📊",
    title: "Real-Time Learning Analytics",
    description:
      "Track learner progress, engagement, and ROI with an advanced dashboard built for L&D and HR leaders.",
  },
  {
    id: "f3",
    icon: "🔧",
    title: "Seamless LMS Integration",
    description:
      "Plug into your existing tech stack — SAP SuccessFactors, Workday, or any SCORM/xAPI compliant LMS.",
  },
  {
    id: "f4",
    icon: "🏆",
    title: "Accredited Certifications",
    description:
      "Learners earn credentials recognized globally — from IIM certificates to PGCP programs that build career confidence.",
    badge: "Popular",
  },
  {
    id: "f5",
    icon: "🤖",
    title: "AI-Powered Personalization",
    description:
      "Our ML-driven recommendation engine curates personalized learning paths for each employee's role and skill gaps.",
  },
  {
    id: "f6",
    icon: "🌐",
    title: "Multilingual & Mobile-First",
    description:
      "Content in 10+ languages, fully optimized for mobile — enabling learning on-the-go across diverse global teams.",
  },
];

// ---------- HOW IT WORKS ----------
export const howItWorksHeading = "How It Works";
export const howItWorksSubheading =
  "Get your enterprise learning program live in days, not months.";

export const steps: Step[] = [
  {
    number: "01",
    title: "Discovery & Needs Assessment",
    description:
      "Our learning consultants conduct a deep-dive into your organization's skill gaps, goals, and L&D maturity through structured workshops.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Curated Program Design",
    description:
      "We co-create a customized learning roadmap — selecting the right programs, cohorts, and delivery modes for your teams.",
    icon: "🎯",
  },
  {
    number: "03",
    title: "Seamless Onboarding",
    description:
      "Your employees are enrolled in 48 hours. Platform access, LMS integration, and manager dashboards set up end-to-end.",
    icon: "⚡",
  },
  {
    number: "04",
    title: "Ongoing Support & Analytics",
    description:
      "Dedicated success managers track progress, flag risks, and deliver monthly impact reports to your leadership.",
    icon: "📈",
  },
];

// ---------- TESTIMONIALS ----------
export const testimonialsHeading = "What Our Enterprise Clients Say";
export const testimonialsSubheading =
  "Real stories from L&D leaders transforming their organizations with Accredian.";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Accredian has been a game-changer for our upskilling initiative. The quality of IIM-backed certifications gave our employees real credibility, and the analytics dashboard helped us track ROI like never before.",
    author: "Priya Sharma",
    role: "Head of L&D",
    company: "Infosys",
    initials: "PS",
    color: "#1a73e8",
  },
  {
    id: "t2",
    quote:
      "We enrolled 500+ employees across data science and product management programs. The dropout rate was just 4% compared to our previous vendor's 28%. The quality and support are unmatched.",
    author: "Rahul Mehta",
    role: "CHRO",
    company: "HDFC Bank",
    initials: "RM",
    color: "#7c3aed",
  },
  {
    id: "t3",
    quote:
      "The seamless Workday integration saved us months of IT effort. Accredian's team handled everything — from enrollment to reporting. Truly an enterprise-grade partner.",
    author: "Ananya Krishnan",
    role: "VP People Operations",
    company: "Wipro",
    initials: "AK",
    color: "#00bcd4",
  },
  {
    id: "t4",
    quote:
      "Our NPS scores for internal learning programs jumped from 32 to 78 after switching to Accredian. Employees actually look forward to their learning hours now.",
    author: "Vikram Nair",
    role: "Director, Talent Development",
    company: "Tata Consultancy Services",
    initials: "VN",
    color: "#ff6d00",
  },
];

// ---------- PRICING ----------
export const pricingHeading = "Flexible Plans for Every Enterprise";
export const pricingSubheading =
  "Scale your learning investment — pay per learner, per cohort, or as an enterprise subscription.";

export const pricingPlans: PricingPlan[] = [
  {
    id: "p1",
    name: "Starter",
    price: "₹499",
    period: "per learner/month",
    description: "Perfect for teams of 10–50 getting started with structured L&D.",
    features: [
      "Up to 50 learners",
      "20+ certificate programs",
      "Basic analytics dashboard",
      "Email support",
      "Mobile app access",
      "1 LMS integration",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    id: "p2",
    name: "Growth",
    price: "₹349",
    period: "per learner/month",
    description: "For scaling teams of 50–500 that need deep customization and integrations.",
    features: [
      "Up to 500 learners",
      "150+ programs including IIM/IIT",
      "Advanced analytics & reporting",
      "Priority support + CSM",
      "All LMS integrations",
      "Custom branding",
      "API access",
      "Bulk enrollment tools",
    ],
    cta: "Get a Demo",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    id: "p3",
    name: "Enterprise",
    price: "Custom",
    period: "tailored to your scale",
    description: "Custom solutions for 500+ learners with dedicated success management.",
    features: [
      "Unlimited learners",
      "Fully custom program design",
      "White-label platform option",
      "Dedicated success team",
      "AI-powered skill gap analysis",
      "Executive leadership programs",
      "SLA-backed support",
      "On-site workshops",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

// ---------- LEAD FORM ----------
export const leadFormHeading = "Ready to Transform Your Workforce?";
export const leadFormSubheading =
  "Tell us a bit about your organization and our enterprise team will reach out within 24 hours.";

export const leadFormFields = {
  name: "Full Name",
  email: "Work Email",
  company: "Company Name",
  phone: "Phone Number",
  employees: "Team Size",
  message: "What are your learning goals?",
};

export const employeeSizeOptions = [
  "10–50 employees",
  "51–200 employees",
  "201–500 employees",
  "501–1000 employees",
  "1000+ employees",
];

// ---------- FOOTER ----------
export const footerBrand = {
  tagline:
    "Empowering enterprises to build future-ready teams through world-class learning partnerships.",
  copyright: `© ${new Date().getFullYear()} Accredian. All rights reserved.`,
};

export const footerSections: FooterSection[] = [
  {
    title: "Programs",
    links: [
      { label: "Data Science & AI", href: "#" },
      { label: "Product Management", href: "#" },
      { label: "Digital Marketing", href: "#" },
      { label: "Business Analytics", href: "#" },
      { label: "Leadership & Strategy", href: "#" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "Corporate Training", href: "#" },
      { label: "LMS Integration", href: "#" },
      { label: "Learning Analytics", href: "#" },
      { label: "Custom Programs", href: "#" },
      { label: "Case Studies", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
];
