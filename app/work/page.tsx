import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MenuPreview } from "@/components/work/menu-preview";
import { SectionHeading } from "@/components/ui/section-heading";
import { BRAND_TITLE } from "@/src/lib/brand";
import { projects } from "@/src/data/projects";
import { createPageMetadata } from "@/src/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: `Selected Work | ${BRAND_TITLE}`,
  description:
    "Explore independent web and QR solution demonstrations, including a restaurant QR menu prototype.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container-shell page-hero__inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> WORK · DEMOS &amp; PROTOTYPES</p>
          <h1>Thoughts made<br /><span>tangible.</span></h1>
          <p className="page-hero__description">
            A look at practical digital experiences and ideas in progress.
            Each project is labelled clearly, with no inflated claims.
          </p>
        </div>
      </section>
      <section className="section section--white work-section">
        <div className="container-shell">
          <div className="section-topline work-section__heading">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Ideas you can explore."
              description="This collection will grow with each new demonstration and project."
            />
            <span className="project-index">01 PROJECT</span>
          </div>
          <div className="work-grid">
            {projects.map((project) => (
              <article className="work-card reveal-on-scroll" key={project.slug}>
                <div className="work-card__visual">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 760px) 100vw, 60vw"
                    />
                  ) : (
                    <MenuPreview compact />
                  )}
                  <span className="work-card__badge">{project.label}</span>
                </div>
                <div className="work-card__content">
                  <div className="work-card__title-row">
                    <div>
                      <p className="eyebrow">RESTAURANT EXPERIENCE</p>
                      <h2>{project.title}</h2>
                    </div>
                    <span className="work-card__number">01</span>
                  </div>
                  <p className="work-card__description">{project.description}</p>
                  <ul className="tag-list">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="work-card__features">
                    {project.features.map((feature) => <span key={feature}>{feature}</span>)}
                  </div>
                  <div className="work-card__actions">
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      View live demo <ExternalLink size={15} aria-hidden="true" />
                    </a>
                    <Link href={project.caseStudyUrl}>
                      Read case study <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                  <p className="work-card__disclaimer">
                    Independent demo / prototype. It is not presented as approved client work.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
