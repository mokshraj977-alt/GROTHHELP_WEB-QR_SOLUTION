import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { ServiceIconMark } from "@/components/ui/service-icon";
import type { ServiceIcon } from "@/src/data/services";
import { getWhatsAppUrl } from "@/src/lib/whatsapp";

const heroServices: {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}[] = [
  {
    id: "business-website",
    title: "Business Website",
    description:
      "Build a professional online identity and help customers discover your services, products and contact information.",
    icon: "website",
  },
  {
    id: "restaurant-qr-menu",
    title: "Digital QR Menu",
    description:
      "Let restaurant customers explore menus on their smartphones, reduce printing expenses and simplify updates.",
    icon: "qr",
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile",
    description:
      "Improve visibility on Google Search and Maps, making it easier for customers to find business information.",
    icon: "maps",
  },
  {
    id: "nfc-qr-review-cards",
    title: "NFC & QR Review Solutions",
    description:
      "Make it easier for customers to leave Google reviews with simple tap-and-scan technology.",
    icon: "nfc",
  },
];

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" />
            WEB &amp; QR SOLUTIONS · BILASPUR, INDIA
          </p>
          <h1>Websites and QR solutions <span>made for business.</span></h1>
          <p className="hero-description">
            GrowthHelp creates modern business websites, digital QR menus and
            practical online tools that help customers find, browse and connect.
          </p>
          <div className="hero-actions">
            <ButtonLink
              href={getWhatsAppUrl()}
              external
              icon={<ArrowUpRight size={17} aria-hidden="true" />}
            >
              Get Started on WhatsApp
            </ButtonLink>
            <ButtonLink
              href="/work"
              variant="secondary"
              icon={<ArrowRight size={16} aria-hidden="true" />}
            >
              Explore Our Work
            </ButtonLink>
          </div>
          <div className="hero-note">
            <Sparkles size={15} aria-hidden="true" />
            <span>Thoughtful digital tools, made for real-world use.</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual__label">
            <h2>Our Services</h2>
            <ArrowUpRight size={15} aria-hidden="true" />
          </div>
          <div className="hero-services__grid">
            {heroServices.map((service) => (
              <Link
                className="hero-service-card"
                href={`/services#${service.id}`}
                key={service.id}
              >
                <ServiceIconMark icon={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            ))}
          </div>
          <span className="hero-visual__note">THOUGHTFUL TOOLS FOR BUSINESS</span>
        </div>
      </div>
      <div className="container-shell hero-bottom">
        <span>BUILT AROUND YOUR BUSINESS</span>
        <span className="hero-bottom__line" />
        <span>WEBSITES · QR MENUS · LOCAL DISCOVERY</span>
      </div>
    </section>
  );
}
