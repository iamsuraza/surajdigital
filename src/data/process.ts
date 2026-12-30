export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "message" | "clipboard" | "compass" | "code" | "rocket";
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Inquiry",
    description:
      "Reach out via WhatsApp or email to share the type of website or digital service you are looking for.",
    icon: "message",
  },
  {
    number: "02",
    title: "Requirement Discussion",
    description:
      "We discuss your goals, content, preferred direction, and budget so expectations are clear from the start.",
    icon: "clipboard",
  },
  {
    number: "03",
    title: "Planning",
    description:
      "Structure, sections, deliverables, and scope are outlined and confirmed before development begins.",
    icon: "compass",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Your website is designed and built with responsiveness, clarity, and practical usability in mind.",
    icon: "code",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "The completed website is reviewed against agreed requirements and prepared for launch.",
    icon: "rocket",
  },
];

export interface ValuePillar {
  title: string;
  description: string;
  icon: "wallet" | "smartphone" | "sliders" | "wrench" | "users" | "globe";
}

export const whyChoosePillars: ValuePillar[] = [
  {
    title: "Affordable Web Solutions",
    description:
      "Clear, approachable starting packages designed to help individuals and small businesses get online without excessive cost.",
    icon: "wallet",
  },
  {
    title: "Modern & Mobile-Friendly Websites",
    description:
      "Clean, responsive layouts crafted to look professional and stay readable across phones, tablets, and desktops.",
    icon: "smartphone",
  },
  {
    title: "Tailored to Your Requirements",
    description:
      "Every project is scoped around what you actually need—final deliverables are discussed and agreed before work starts.",
    icon: "sliders",
  },
  {
    title: "Practical Digital Services",
    description:
      "From websites and landing pages to Google Business Profile and .com.np domain assistance, services focus on real needs.",
    icon: "wrench",
  },
  {
    title: "Customer-Focused Approach",
    description:
      "Direct communication via WhatsApp and email keeps the process straightforward, transparent, and easy to follow.",
    icon: "users",
  },
  {
    title: "Accessible for Nepal's Businesses",
    description:
      "Built specifically for students, freelancers, startups, and small businesses in Nepal seeking a stronger online presence.",
    icon: "globe",
  },
];
