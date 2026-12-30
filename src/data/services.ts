export type ServiceId =
  | "business-website"
  | "portfolio-website"
  | "landing-page"
  | "google-business-profile"
  | "website-maintenance"
  | "com-np-domain";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  extendedNote: string;
  benefits: string[];
  idealFor: string;
  whatsappMessage: string;
  disclaimer?: string;
}

export const services: ServiceItem[] = [
  {
    id: "business-website",
    title: "Business Website Development",
    shortTitle: "Business Website Development",
    shortDescription:
      "Professional, modern, responsive websites for businesses that want to establish or improve their online presence.",
    description:
      "Your website is often the first place potential customers learn about your business. Suraj Digital builds modern, mobile-friendly business websites in Nepal designed to clearly present your services, build trust, and make it simple for visitors to get in touch.",
    extendedNote:
      "Every business website is tailored to your goals, content, and budget so you receive a practical digital foundation without unnecessary complexity.",
    benefits: [
      "Responsive layout that adapts cleanly across mobile phones, tablets, and desktops",
      "Clear structure highlighting your business information, offerings, and contact options",
      "Clean, modern visual presentation aligned with your brand identity",
      "Foundational on-page SEO structure for discoverability",
      "Direct contact pathways such as WhatsApp and email links",
    ],
    idealFor: "Local businesses, startups, agencies, and service providers in Nepal",
    whatsappMessage:
      "Hello Suraj Digital, I am interested in Business Website Development. I would like to discuss my requirements.",
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio Websites",
    shortTitle: "Personal Portfolio Websites",
    shortDescription:
      "Professional portfolio websites for students, freelancers, professionals, and individuals who want to showcase their skills, experience, and projects.",
    description:
      "Stand out with a dedicated personal website that presents your background, skills, and work in one organized place. Whether you are applying for opportunities, connecting with freelance clients, or building a personal brand, a portfolio website makes sharing your profile effortless.",
    extendedNote:
      "Layouts are shaped around the materials you provide—such as project descriptions, resumes, links, and contact details—for a clean and readable reading experience.",
    benefits: [
      "Organized presentation of your skills, background, and featured projects",
      "Mobile-friendly design that looks sharp when shared from any device",
      "Dedicated links to your GitHub, LinkedIn, or relevant public profiles",
      "Easy contact section so recruiters or clients can reach you directly",
      "Clean, distraction-free typography focused on your work",
    ],
    idealFor: "Students, freelancers, developers, designers, and independent professionals",
    whatsappMessage:
      "Hello Suraj Digital, I am interested in a Personal Portfolio Website. I would like to discuss my requirements.",
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    shortTitle: "Landing Page Development",
    shortDescription:
      "Focused landing pages designed to communicate an offer, present a service, and encourage visitors to take action.",
    description:
      "When you want to promote a specific service, campaign, event, or product offer, a focused landing page removes distractions and guides visitors toward a clear next step. We design structured, persuasive pages that communicate value quickly and clearly.",
    extendedNote:
      "Each landing page is built around your core message and preferred call to action—such as starting a WhatsApp conversation or sending an inquiry.",
    benefits: [
      "Focused single-purpose layout built around your key message",
      "Clear visual hierarchy that helps visitors scan key information quickly",
      "Prominent calls to action directing visitors toward inquiries",
      "Fast, lightweight structure suitable for sharing across social media",
      "Mobile-first experience tailored for smartphone visitors",
    ],
    idealFor: "Promotional offers, new service launches, events, and focused campaigns",
    whatsappMessage:
      "Hello Suraj Digital, I am interested in Landing Page Development. I would like to discuss my requirements.",
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile Services",
    shortTitle: "Google Business Profile Services",
    shortDescription:
      "Assistance with Google Business Profile setup, business information improvement, profile optimization, and service presentation.",
    description:
      "An accurate and well-presented Google Business Profile helps local customers find essential details about your business more easily. Suraj Digital assists with setting up, organizing, and refining your profile so your business information and services are clearly presented.",
    extendedNote:
      "We help review profile fields, categories, service descriptions, and visual presentation to support improved local online visibility.",
    benefits: [
      "Guided Google Business Profile setup and initial configuration",
      "Review and improvement of core business details and descriptions",
      "Clear organization and presentation of your services",
      "Profile optimization focused on accurate, helpful customer information",
      "Practical guidance to help support your local online visibility",
    ],
    idealFor: "Businesses seeking clearer local presentation on Google Search and Maps",
    whatsappMessage:
      "Hello Suraj Digital, I am interested in Google Business Profile Services. I would like to discuss my requirements.",
    disclaimer:
      "Note: Search ranking positions and specific visibility outcomes depend on multiple external factors and cannot be guaranteed.",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance and Support",
    shortTitle: "Website Maintenance and Support",
    shortDescription:
      "Website assistance based on agreed requirements, including content updates, text and image changes, and technical improvements.",
    description:
      "Keeping your website accurate and up to date helps maintain trust with your visitors. Suraj Digital provides practical website maintenance and support in Nepal based on the scope agreed before work begins.",
    extendedNote:
      "Whether you need occasional text updates, refreshed imagery, or targeted technical refinements, support requirements are discussed and confirmed upfront.",
    benefits: [
      "Content updates to keep business information current",
      "Text and image replacements as your offerings evolve",
      "Targeted technical improvements and minor layout fixes",
      "General website maintenance based on agreed requirements",
      "Clear communication before changes are applied",
    ],
    idealFor: "Website owners needing reliable, scope-based updates and technical assistance",
    whatsappMessage:
      "Hello Suraj Digital, I am interested in Website Maintenance and Support. I would like to discuss my requirements.",
    disclaimer:
      "Note: Maintenance and support are provided strictly according to agreed requirements and scope. Ongoing or unlimited support is not included automatically.",
  },
  {
    id: "com-np-domain",
    title: "Free .com.np Domain Registration Assistance",
    shortTitle: ".com.np Domain Assistance",
    shortDescription:
      "Assistance with .com.np domain registration for eligible applicants, subject to applicable registration requirements and terms.",
    description:
      "Establishing a Nepal-focused online identity often starts with a .com.np domain name. Suraj Digital provides guidance and registration assistance for eligible applicants navigating the .com.np application process.",
    extendedNote:
      "We help explain the general requirements and assist with preparing your application details accurately so you can submit with confidence.",
    benefits: [
      "Guidance on understanding .com.np eligibility criteria",
      "Assistance preparing required application details and documentation",
      "Clear walkthrough of the general registration workflow",
      "Support focused on aligning your domain name with your business or personal identity",
    ],
    idealFor: "Eligible individuals and businesses in Nepal applying for a .com.np domain",
    whatsappMessage:
      "Hello Suraj Digital, I would like to inquire about Free .com.np Domain Registration Assistance.",
    disclaimer:
      "Important: Domain registration is strictly subject to applicant eligibility, official registry verification, applicable registration terms, and final approval. Approval and registration cannot be guaranteed.",
  },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Basic Website Package (NPR 3,999)",
  "Premium Website Package (NPR 12,999)",
  "General Inquiry / Custom Requirement",
] as const;
