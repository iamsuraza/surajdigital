import {
  Globe,
  UserRound,
  Rocket,
  MapPin,
  Wrench,
  AtSign,
} from "lucide-react";
import type { ServiceId } from "@/data/services";

interface ServiceIconProps {
  id: ServiceId;
  className?: string;
}

export function ServiceIcon({ id, className = "h-5 w-5" }: ServiceIconProps) {
  switch (id) {
    case "business-website":
      return <Globe className={className} aria-hidden="true" />;
    case "portfolio-website":
      return <UserRound className={className} aria-hidden="true" />;
    case "landing-page":
      return <Rocket className={className} aria-hidden="true" />;
    case "google-business-profile":
      return <MapPin className={className} aria-hidden="true" />;
    case "website-maintenance":
      return <Wrench className={className} aria-hidden="true" />;
    case "com-np-domain":
      return <AtSign className={className} aria-hidden="true" />;
  }
}
