import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  MessageCircle,
  QrCode,
  ShoppingBag,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { MenuPreview } from "@/components/work/menu-preview";
import { BRAND_TITLE } from "@/src/lib/brand";
import { projects } from "@/src/data/projects";
import { createPageMetadata } from "@/src/lib/metadata";
import { getWhatsAppUrl, whatsappMessages } from "@/src/lib/whatsapp";

const project = projects[0];

export const metadata: Metadata = createPageMetadata({
  title: `Restaurant QR Menu Demo | ${BRAND_TITLE}`,
  description:
    "See how a restaurant QR menu can help customers browse a menu and send an order through WhatsApp.",
  path: "/work/restaurant-qr-menu",
});

const flow = [
  {
    number: "01",
    title: "Scan the QR code",
    description: "A guest scans the code with their phone camera to begin.",
    icon: QrCode,
  },
  {
    number: "02",
    title: "Open the digital menu",
    description: "The menu loads in the guest's mobile browser without a separate app.",
    icon: ArrowDown,
  },
  {
    number: "03",
    title: "Browse categories",
    description: "They explore categories and products, with descriptions and prices in one place.",
    icon: ArrowDown,
  },
  {
    number: "04",
    title: "Add products to a cart",
    description: "Guests select the items they would like and add them to a cart.",
    icon: ShoppingBag,
  },
  {
    number: "05",
    title: "Review the order",
    description: "They check their selected items before choosing to share the order.",
    icon: Check,
  },
  {
    number: "06",
    title: "Send order details on WhatsApp",
    description: "The order details are prepared for WhatsApp Click-to-Chat so the guest can send them to the business.",
    icon: MessageCircle,
  },
];

export default function RestaurantQrMenuCaseStudyPage() {
  return (
    <>
      <section className="case-hero">
        <div className="container-shell">
          <div className="case-hero__top">
            <p className="eyebrow"><span className="eyebrow-dot" /> CASE STUDY · INDEPENDENT DEMO</p>
            <span className="case-hero__id">PROJECT 01 / 01</span>
          </div>
          <h1>A menu experience<br />built for <span>the phone in your hand.</span></h1>
          <p className="case-hero__description">
            A practical demonstration of how scanning a QR code can lead from
            browsing a menu to sharing an order through WhatsApp.
          </p>
          <div className="case-hero__actions">
            <ButtonLink
              href={project.url}
              external
              icon={<ArrowUpRight size={17} aria-hidden="true" />}
            >
              Open Live Demo
            </ButtonLink>
            <span>Independent demo / prototype</span>
          </div>
          <div className="case-hero__visual">
            <MenuPreview />
            <div className="case-hero__visual-note">
              <span>THE CUSTOMER JOURNEY</span>
              <span>SCAN TO WHATSAPP</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="container-shell case-overview">
          <div>
            <p className="eyebrow">THE IDEA</p>
            <h2>Make browsing feel natural.</h2>
          </div>
          <div className="case-overview__copy">
            <p>
              The menu flow is designed around the way guests already use their
              phones: scan a code, look through the choices and decide what
              they would like. A simple cart keeps their selections together
              before handing the order details to WhatsApp.
            </p>
            <p>
              The live experience is an independent demonstration. It is not a
              client endorsement or an online payment service.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container-shell">
          <div className="section-topline">
            <div>
              <p className="eyebrow">HOW THE FLOW WORKS</p>
              <h2 className="simple-section-title">A few steps from scan to message.</h2>
            </div>
            <p className="flow-aside">A familiar flow, with the menu at its centre.</p>
          </div>
          <ol className="case-flow">
            {flow.map((step) => {
              const Icon = step.icon;

              return (
                <li className="reveal-on-scroll" key={step.number}>
                  <div className="case-flow__top">
                    <span>{step.number}</span>
                    <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="section section--white">
        <div className="container-shell case-honesty">
          <div className="case-honesty__icon"><Check size={20} aria-hidden="true" /></div>
          <div>
            <p className="eyebrow">A NOTE ON THIS DEMO</p>
            <h2>Clear about what it does—and what it doesn&apos;t.</h2>
            <p>
              This is an independent demo / prototype. Orders are handed off
              through WhatsApp Click-to-Chat; the demo is not an online payment
              gateway, and online payment processing is not included.
            </p>
          </div>
        </div>
      </section>
      <section className="case-bottom-cta">
        <div className="container-shell case-bottom-cta__inner">
          <div>
            <p className="eyebrow">HAVE A RESTAURANT?</p>
            <h2>Let&apos;s shape a menu experience for your business.</h2>
          </div>
          <div className="case-bottom-cta__actions">
            <ButtonLink
              href={getWhatsAppUrl(whatsappMessages.restaurantQrMenu)}
              external
              icon={<ArrowUpRight size={17} aria-hidden="true" />}
            >
              Discuss a QR Menu
            </ButtonLink>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="case-demo-link">
              Visit the independent demo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
