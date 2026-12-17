export type Project = {
  slug: string;
  title: string;
  label: string;
  description: string;
  url: string;
  caseStudyUrl: string;
  image: string | null;
  imageAlt: string;
  technologies: string[];
  features: string[];
};

export const projects: Project[] = [
  {
    slug: "restaurant-qr-menu",
    title: "Restaurant QR Menu",
    label: "Independent demo / prototype",
    description:
      "A standalone demonstration of a digital restaurant menu with category browsing, a cart and a WhatsApp order handoff.",
    url: "https://little-hyderabad-restaurant.netlify.app/",
    caseStudyUrl: "/work/restaurant-qr-menu",
    image: null,
    imageAlt: "Illustrative preview of a mobile restaurant menu",
    technologies: ["Responsive web", "QR menu flow", "WhatsApp Click-to-Chat"],
    features: [
      "Browse menu categories and products",
      "Review selected items in a cart",
      "Send order details through WhatsApp",
    ],
  },
];
