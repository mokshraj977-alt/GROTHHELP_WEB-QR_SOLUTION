export const WHATSAPP_NUMBER = "916267163385";
export const WHATSAPP_DISPLAY_NUMBER = "+91 62671 63385";

export const whatsappMessages = {
  restaurantQrMenu:
    "Hi GrowthHelp, I'm interested in a Restaurant Digital QR Menu. Could you share how it could work for my business?",
  businessWebsite:
    "Hi GrowthHelp, I'm interested in a website for my business. Could we discuss what I need?",
  googleBusinessProfile:
    "Hi GrowthHelp, I'd like help with my Google Business Profile. Could we discuss the setup or improvements I need?",
  nfcReviewCards:
    "Hi GrowthHelp, I'm interested in NFC or QR review cards for my business. Could you share more details?",
  general:
    "Hi GrowthHelp, I'd like to discuss a digital solution for my business. Could we talk about my project?",
} as const;

export type InquiryKey = keyof typeof whatsappMessages;

export function getWhatsAppUrl(message: string = whatsappMessages.general): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
