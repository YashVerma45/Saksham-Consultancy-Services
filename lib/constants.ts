export const SERVICES = [
  {
    id: "management",
    shortLabel: "Management",
    label: "Management Consulting",
    icon: "📊",
    description:
      "Strategic guidance to streamline operations, accelerate growth, and build resilient organisations.",
    tagline: "Strategy that scales with your ambition",
    features: [
      "Strategy development",
      "Operations optimisation",
      "Organisational restructuring",
      "Market entry planning",
      "Performance management",
    ],
  },
  {
    id: "financial",
    shortLabel: "Financial",
    label: "Financial Advisory",
    icon: "💰",
    description:
      "Expert financial planning, tax optimisation, and investment strategies tailored to your goals.",
    tagline: "Clarity in every financial decision",
    features: [
      "Investment planning",
      "Tax & GST advisory",
      "Financial modelling",
      "Loan advisory",
      "Retirement planning",
    ],
  },
  {
    id: "it",
    shortLabel: "IT Services",
    label: "IT Services",
    icon: "💻",
    description:
      "End-to-end technology solutions from custom software to cloud infrastructure and cybersecurity.",
    tagline: "Technology built for tomorrow",
    features: [
      "Custom software development",
      "Cloud infrastructure",
      "Cybersecurity solutions",
      "Digital transformation",
      "IT support & maintenance",
    ],
  },
  {
    id: "biz-reg",
    shortLabel: "Biz Reg.",
    label: "Business Registration",
    icon: "🏢",
    description:
      "Hassle-free company incorporation, GST registration, and compliance for startups and SMEs.",
    tagline: "Launch your business with confidence",
    features: [
      "Pvt Ltd / LLP / OPC registration",
      "GST registration",
      "MSME & FSSAI licences",
      "Trademark registration",
      "ROC filings & compliance",
    ],
  },
  {
    id: "resume",
    shortLabel: "Resume",
    label: "Resume Building",
    icon: "📄",
    description:
      "Professional resume crafting, ATS optimisation, and career coaching to land your dream role.",
    tagline: "Stand out in every application",
    features: [
      "Professional resume writing",
      "ATS optimisation",
      "LinkedIn profile enhancement",
      "Cover letter drafting",
      "Interview coaching",
    ],
  },
  {
    id: "hr",
    shortLabel: "HR & Recruit",
    label: "HR & Recruitment",
    icon: "👥",
    description:
      "Talent acquisition, HR policy design, payroll management, and workforce development programmes.",
    tagline: "People power your business",
    features: [
      "Talent acquisition",
      "HR policy design",
      "Payroll management",
      "Performance management",
      "Training programmes",
    ],
  },
  {
    id: "real-estate",
    shortLabel: "Real Estate",
    label: "Real Estate",
    icon: "🏠",
    description:
      "Property advisory, investment analysis, documentation support, and RERA compliance guidance.",
    tagline: "Invest smart, live better",
    features: [
      "Property advisory",
      "Investment analysis",
      "Documentation support",
      "Rental yield analysis",
      "RERA compliance",
    ],
  },
  {
    id: "insurance",
    shortLabel: "Insurance",
    label: "Insurance & Banking",
    icon: "🏦",
    description:
      "Comprehensive insurance solutions, business loans, claims assistance, and NRI banking services.",
    tagline: "Protect what matters most",
    features: [
      "Life, health & general insurance",
      "Corporate insurance",
      "Business loans",
      "Claims assistance",
      "NRI banking services",
    ],
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const CONTACT = {
  phone: "+91 XXXXX XXXXX",
  email: "info@sakshamconsultancy.in",
  whatsapp: "91XXXXXXXXXX",
} as const;

export const SERVICE_OPTIONS = SERVICES.map((s) => s.label);
