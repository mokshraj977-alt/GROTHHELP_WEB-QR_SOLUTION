import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND_NAME } from "@/src/lib/brand";
import { getWhatsAppUrl } from "@/src/lib/whatsapp";

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="container-shell contact-cta__inner">
        <div>
          <p className="eyebrow">READY FOR A CLEARER DIGITAL PRESENCE?</p>
          <h2>Let&apos;s make the next step easier for your customers.</h2>
          <p>Tell {BRAND_NAME} what your business needs. We can start with a conversation.</p>
        </div>
        <a
          href={getWhatsAppUrl()}
          className="button button--light contact-cta__button"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>Get Started on WhatsApp</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <span className="contact-cta__ornament" aria-hidden="true">GH</span>
      </div>
    </section>
  );
}
