import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/src/data/services";
import { BRAND_NAME, BRAND_TITLE } from "@/src/lib/brand";
import { createPageMetadata } from "@/src/lib/metadata";
import { WHATSAPP_DISPLAY_NUMBER, getWhatsAppUrl, whatsappMessages } from "@/src/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: `Contact | ${BRAND_TITLE}`,
  description:
    `Discuss a restaurant QR menu, business website or another digital solution with ${BRAND_NAME} on WhatsApp.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-hero--contact">
        <div className="container-shell page-hero__inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> CONTACT · BILASPUR, CHHATTISGARH</p>
          <h1>Every good idea<br />starts with <span>a hello.</span></h1>
          <p className="page-hero__description">
            Share a little about your business and what you&apos;re looking to
            make. I&apos;ll get back to you on WhatsApp.
          </p>
        </div>
      </section>
      <section className="section section--white contact-section">
        <div className="container-shell contact-grid">
          <div className="contact-main">
            <div className="contact-card reveal-on-scroll">
              <span className="contact-card__icon"><MessageCircle size={22} aria-hidden="true" /></span>
              <p className="eyebrow">THE BEST WAY TO REACH ME</p>
              <h2>Let&apos;s talk on WhatsApp.</h2>
              <p>Choose a starting point or send a general message. There&apos;s no form to fill out—just a direct conversation.</p>
              <ButtonLink
                href={getWhatsAppUrl()}
                external
                icon={<ArrowUpRight size={17} aria-hidden="true" />}
              >
                Start a WhatsApp Conversation
              </ButtonLink>
              <span className="contact-card__number">{WHATSAPP_DISPLAY_NUMBER}</span>
            </div>
            <div className="contact-expectation">
              <span className="contact-expectation__dot" />
              <p><strong>What to include</strong><br />A sentence about your business, the service you&apos;re interested in and any timing or details that could help.</p>
            </div>
          </div>
          <div className="contact-options">
            <SectionHeading
              eyebrow="PICK A STARTING POINT"
              title="What are you looking for?"
              description="Each link opens WhatsApp with a short message ready to edit and send."
            />
            {services.map((service) => (
              <a
                className="contact-option"
                href={getWhatsAppUrl(whatsappMessages[service.inquiryKey])}
                key={service.id}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{service.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
            <a
              className="contact-option"
              href={getWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Something else</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <p className="contact-options__note">
              WhatsApp opens in a new tab or app. Your message is not sent until you choose to send it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
