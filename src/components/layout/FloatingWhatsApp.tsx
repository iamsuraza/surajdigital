import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Suraj Digital on WhatsApp"
      className="group fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-lg shadow-whatsapp/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-xl sm:right-6 sm:bottom-6 sm:px-4 sm:py-3"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-5 sm:w-5" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
