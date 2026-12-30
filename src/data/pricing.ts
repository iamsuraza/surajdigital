export interface PricingPackage {
  id: "basic" | "premium";
  name: string;
  price: string;
  currency: string;
  description: string;
  highlighted?: boolean;
  label?: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: "basic",
    name: "Basic Website Package",
    currency: "NPR",
    price: "3,999",
    description:
      "An affordable option for establishing a basic professional online presence.",
    highlighted: false,
    ctaLabel: "Inquire via WhatsApp",
    whatsappMessage:
      "Hello Suraj Digital, I would like to inquire about the Basic Website Package (NPR 3,999). Please let me know the next steps to discuss my requirements.",
  },
  {
    id: "premium",
    name: "Premium Website Package",
    currency: "NPR",
    price: "12,999",
    description:
      "A more comprehensive website solution for clients who need a fuller online presence and additional features.",
    highlighted: true,
    label: "Comprehensive Option",
    ctaLabel: "Inquire via WhatsApp",
    whatsappMessage:
      "Hello Suraj Digital, I would like to inquire about the Premium Website Package (NPR 12,999). Please let me know the next steps to discuss my requirements.",
  },
];

export const pricingNote =
  "Final website features, deliverables, and project requirements are discussed and confirmed before work begins. Domain registration, hosting, premium tools, and ongoing maintenance are not automatically included unless explicitly agreed. Additional requirements may involve additional costs.";

export const otherServicesNote =
  "Services outside these two website packages—such as Google Business Profile Services, Website Maintenance and Support, custom requirements, or standalone landing page requests—are quoted separately based on your specific needs.";
