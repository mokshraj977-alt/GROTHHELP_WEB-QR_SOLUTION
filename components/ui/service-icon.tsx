import {
  Globe2,
  MapPinned,
  Nfc,
  QrCode,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/src/data/services";

const icons: Record<ServiceIcon, LucideIcon> = {
  qr: QrCode,
  website: Globe2,
  maps: MapPinned,
  nfc: Nfc,
};

export function ServiceIconMark({
  icon,
  className = "",
}: {
  icon: ServiceIcon;
  className?: string;
}) {
  const Icon = icons[icon];

  return (
    <span className={`service-icon ${className}`.trim()} aria-hidden="true">
      <Icon size={20} strokeWidth={1.7} />
    </span>
  );
}
