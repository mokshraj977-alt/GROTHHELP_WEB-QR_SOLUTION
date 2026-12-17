import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND_DESCRIPTOR, BRAND_NAME, BRAND_TAGLINE } from "@/src/lib/brand";
import { services } from "@/src/data/services";
import { WHATSAPP_DISPLAY_NUMBER, getWhatsAppUrl } from "@/src/lib/whatsapp";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label={`${BRAND_NAME} home`}>
              <span className="brand__mark">GH</span>
              <span className="brand__copy">
                <strong>{BRAND_NAME}</strong>
                <small>{BRAND_DESCRIPTOR.toUpperCase()}</small>
              </span>
            </Link>
            <p>{BRAND_TAGLINE}</p>
            <a
              href={getWhatsAppUrl()}
              className="footer-contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              {WHATSAPP_DISPLAY_NUMBER}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            {footerLinks.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </div>
          <div className="footer-column">
            <h2>What I do</h2>
            {services.map((service) => (
              <Link href={`/services#${service.id}`} key={service.id}>{service.title}</Link>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</span>
          <span>Independent web &amp; QR solutions · Bilaspur, CG</span>
        </div>
      </div>
    </footer>
  );
}
