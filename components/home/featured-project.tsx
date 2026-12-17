import { ArrowUpRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { MenuPreview } from "@/components/work/menu-preview";
import { projects } from "@/src/data/projects";
import { getWhatsAppUrl, whatsappMessages } from "@/src/lib/whatsapp";

const project = projects[0];

const benefits = [
  {
    title: "Easy Menu Access",
    description: "Customers scan a QR code to explore the complete menu.",
  },
  {
    title: "No Reprinting Costs",
    description: "Update food items and prices without printing menus again.",
  },
  {
    title: "Better Customer Experience",
    description: "Customers can browse categories, food images and prices easily.",
  },
  {
    title: "Faster Ordering",
    description: "Customers can select items and send orders through WhatsApp.",
  },
  {
    title: "Modern Restaurant Image",
    description: "Give your restaurant a professional and modern digital experience.",
  },
];

export function FeaturedProject() {
  return (
    <section className="section section--paper">
      <div className="container-shell">
        <div className="section-topline">
          <SectionHeading
            eyebrow="A CLOSER LOOK"
            title="A menu that meets customers where they are."
            description="A working demonstration of how a QR menu can take a guest from scan to a WhatsApp order."
          />
          <span className="project-index">SELECTED WORK&nbsp; / &nbsp;01</span>
        </div>
        <article className="featured-project reveal-on-scroll">
          <div className="featured-project__visual">
            <div className="featured-project__visual-label">
              <span>INDEPENDENT DEMO / PROTOTYPE</span>
              <span className="featured-project__visual-dot" />
            </div>
            <MenuPreview compact />
          </div>
          <div className="featured-project__content">
            <p className="eyebrow">RESTAURANT DIGITAL QR MENU</p>
            <h3>Your Restaurant Deserves a Smarter Menu.</h3>
            <p className="featured-project__description">
              A digital QR menu makes it easier for restaurants, hotels and
              cafes to present their menu and help customers explore food items
              directly from their smartphones.
            </p>
            <ul className="featured-benefits">
              {benefits.map((benefit) => (
                <li key={benefit.title}>
                  <CircleCheck size={17} aria-hidden="true" />
                  <span className="featured-benefits__copy">
                    <strong>{benefit.title}</strong>
                    <span>{benefit.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="featured-project__actions">
              <ButtonLink
                href={project.url}
                external
                icon={<ArrowUpRight size={17} aria-hidden="true" />}
              >
                Explore Live Demo
              </ButtonLink>
              <ButtonLink
                href={getWhatsAppUrl(whatsappMessages.restaurantQrMenu)}
                external
                variant="secondary"
                icon={<ArrowUpRight size={16} aria-hidden="true" />}
              >
                Get Your QR Menu
              </ButtonLink>
            </div>
            <p className="honesty-note">
              This is an independent demo, not a claim of client approval or
              restaurant affiliation.{" "}
              <Link href={project.caseStudyUrl}>Read the case study.</Link>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
