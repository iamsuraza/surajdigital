export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Suraj Digital",
  businessType: "Website Development & Digital Solutions",
  country: "Nepal",
  tagline: "Affordable Web Solutions. Stronger Online Presence.",
  url: "https://surajdigital-ten.vercel.app",
  email: "surazdigital@gmail.com",
  whatsappDisplay: "+977 9703022143",
  whatsappNumber: "9779703022143",
  social: {
    facebook: "https://www.facebook.com/surajdigital0/",
    facebookHandle: "/surajdigital0",
    tiktok: "https://www.tiktok.com/@suraj.digital",
    tiktokHandle: "@suraj.digital",
  },
  description:
    "Suraj Digital is a Nepal-based website development and digital solutions business helping individuals, startups, and small businesses establish a professional online presence through affordable and practical digital services.",
  secondaryDescription:
    "We provide modern, mobile-friendly websites and digital solutions tailored to each client's requirements and budget.",
  mission:
    "To make professional website development and digital solutions accessible and affordable for individuals and small businesses in Nepal.",
  vision:
    "To become a trusted website development and digital solutions brand in Nepal.",
  defaultWhatsappMessage:
    "Hello Suraj Digital, I would like to inquire about your website development and digital solutions.",
  logoPath: "/images/logo.png",
  logoLightPath: "/images/logo-light.png",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const targetAudiences = [
  {
    title: "Small Businesses",
    description:
      "Local shops, service providers, and growing enterprises in Nepal looking to establish a credible online presence.",
  },
  {
    title: "Startups",
    description:
      "New ventures seeking affordable, practical websites and focused landing pages to introduce their offerings.",
  },
  {
    title: "Individuals & Professionals",
    description:
      "Freelancers and professionals who want a clean digital space to present their expertise and services.",
  },
  {
    title: "Students",
    description:
      "Students building personal portfolio websites to showcase academic projects, skills, and achievements.",
  },
] as const;
