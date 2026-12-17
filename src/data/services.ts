export type ServiceIcon = "qr" | "website" | "maps" | "nfc";

export type Service = {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  problem: string;
  deliverables: string[];
  suitableFor: string;
  icon: ServiceIcon;
  inquiryKey: "restaurantQrMenu" | "businessWebsite" | "googleBusinessProfile" | "nfcReviewCards";
};

export const services: Service[] = [
  {
    id: "restaurant-qr-menu",
    number: "01",
    title: "Restaurant Digital QR Menu",
    shortDescription:
      "Give guests a quick, easy-to-browse menu on their own phone, with an optional WhatsApp order handoff.",
    problem:
      "Printed menus can be cumbersome to update and difficult to share. A digital menu gives guests a quick way to browse on their own phone.",
    deliverables: [
      "Responsive digital menu with clear categories",
      "Menu items, descriptions and prices arranged for mobile",
      "QR code linking directly to the menu",
      "Optional cart and WhatsApp order handoff",
    ],
    suitableFor: "Restaurants, cafes, bakeries and food counters that want an easy-to-open digital menu.",
    icon: "qr",
    inquiryKey: "restaurantQrMenu",
  },
  {
    id: "business-website",
    number: "02",
    title: "Business Website Development",
    shortDescription:
      "Make your offering, essential business details and next step easy for customers to find in one place.",
    problem:
      "When business information is scattered across social profiles, potential customers may not find the details they need.",
    deliverables: [
      "A custom mobile-first page structure",
      "Service, business and contact information",
      "Clear calls to action and contact links",
      "Basic on-page metadata and search-friendly structure",
    ],
    suitableFor: "Local businesses and independent professionals who need a clear home on the web.",
    icon: "website",
    inquiryKey: "businessWebsite",
  },
  {
    id: "google-business-profile",
    number: "03",
    title: "Google Business Profile",
    shortDescription:
      "Keep your hours, contact and location details organized for people checking your business on Google.",
    problem:
      "Incomplete or inconsistent details can make it harder for people to confirm your location, hours and contact information.",
    deliverables: [
      "Profile setup guidance or an information review",
      "Business details and category checklist",
      "Hours, contact and website information review",
      "Practical suggestions for keeping details current",
    ],
    suitableFor: "Local shops, restaurants and service providers who meet Google's eligibility requirements.",
    icon: "maps",
    inquiryKey: "googleBusinessProfile",
  },
  {
    id: "nfc-qr-review-cards",
    number: "04",
    title: "NFC & QR Review Cards",
    shortDescription:
      "Make it easier for in-person customers to reach a review page or another destination you choose.",
    problem:
      "Customers may be willing to leave feedback but not know where to go or how to find the right page.",
    deliverables: [
      "A QR destination link configured for your chosen page",
      "NFC card link setup where compatible cards are supplied",
      "A clear tap-and-scan instruction layout",
      "A simple handoff and usage walkthrough",
    ],
    suitableFor: "Businesses that want to make a chosen online destination easier to reach in person.",
    icon: "nfc",
    inquiryKey: "nfcReviewCards",
  },
];
