import { siteConfig } from "@/data/site";

export interface ContactInquiryPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  const text = message?.trim();
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function formatContactInquiryMessage(
  payload: ContactInquiryPayload
): string {
  return [
    "Hello Suraj Digital,",
    "",
    "I would like to inquire about your services.",
    "",
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Service: ${payload.service.trim()}`,
    "",
    "Project Details:",
    payload.message.trim(),
    "",
    "Please contact me regarding my requirements.",
    "Thank you.",
  ].join("\n");
}
