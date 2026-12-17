import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIconMark } from "@/components/ui/service-icon";
import { services } from "@/src/data/services";

export function ServicesOverview() {
  return (
    <section className="section section--white">
      <div className="container-shell">
        <div className="section-topline">
          <SectionHeading
            eyebrow="WHAT I CAN HELP WITH"
            title="Practical tools with a purpose."
            description="Thoughtful digital services to help customers discover your business, understand what you offer and take the next step."
          />
          <Link className="text-link section-topline__link" href="/services">
            All services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Link
              href={`/services#${service.id}`}
              className={`service-card reveal-on-scroll${service.id === "restaurant-qr-menu" ? " service-card--featured" : ""}`}
              key={service.id}
            >
              <div className="service-card__top">
                <ServiceIconMark icon={service.icon} />
                <span className="service-card__number">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.shortDescription}</p>
              <span className="service-card__link">
                Explore service <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
