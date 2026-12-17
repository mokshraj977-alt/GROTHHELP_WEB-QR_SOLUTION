import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ServiceIconMark } from "@/components/ui/service-icon";
import { BRAND_TITLE } from "@/src/lib/brand";
import { services } from "@/src/data/services";
import { createPageMetadata } from "@/src/lib/metadata";
import { getWhatsAppUrl, whatsappMessages } from "@/src/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: `Services | ${BRAND_TITLE}`,
  description:
    "Explore restaurant QR menus, business websites, Google Business Profile support, and NFC or QR review cards.",
  path: "/services",
});

const processSteps = ["Discuss what you need", "Agree on the scope", "Build and review", "Launch and hand over"];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container-shell page-hero__inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> SERVICES · PRACTICAL DIGITAL TOOLS</p>
          <h1>Digital solutions,<br /><span>thoughtfully made.</span></h1>
          <p className="page-hero__description">
            Start with the problem you want to solve. We&apos;ll find a clear,
            useful way to make it work for your business.
          </p>
          <a className="page-hero__scroll" href="#service-list">
            EXPLORE SERVICES <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="section section--white" id="service-list">
        <div className="container-shell service-detail-list">
          {services.map((service) => (
            <article className="service-detail" id={service.id} key={service.id}>
              <div className="service-detail__aside">
                <span className="service-detail__number">{service.number} / 04</span>
                <ServiceIconMark icon={service.icon} />
              </div>
              <div className="service-detail__main">
                <p className="eyebrow">{service.id === "restaurant-qr-menu" ? "PRIMARY SERVICE" : "SERVICE"}</p>
                <h2>{service.title}</h2>
                <p className="service-detail__lead">{service.shortDescription}</p>
                <p className="service-detail__problem">{service.problem}</p>
                <div className="service-detail__columns">
                  <div>
                    <h3>What it can include</h3>
                    <ul className="check-list">
                      {service.deliverables.map((item) => (
                        <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Suitable for</h3>
                    <p>{service.suitableFor}</p>
                  </div>
                </div>
                <div className="service-detail__process">
                  <h3>How we&apos;ll work</h3>
                  <ol>
                    {processSteps.map((step, index) => (
                      <li key={step}><span>0{index + 1}</span>{step}</li>
                    ))}
                  </ol>
                </div>
                <ButtonLink
                  href={getWhatsAppUrl(whatsappMessages[service.inquiryKey])}
                  external
                  icon={<ArrowUpRight size={16} aria-hidden="true" />}
                >
                  Request a Quote
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
