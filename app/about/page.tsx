import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, MapPin, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { BRAND_NAME, BRAND_TITLE } from "@/src/lib/brand";
import { createPageMetadata } from "@/src/lib/metadata";
import { getWhatsAppUrl } from "@/src/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: `About | ${BRAND_TITLE}`,
  description:
    `Learn about ${BRAND_NAME}, an independent web and QR solutions practice based in Bilaspur, Chhattisgarh.`,
  path: "/about",
});

const values = [
  { title: "Useful over complicated", description: "Choose an approach that solves the real need without adding needless complexity." },
  { title: "Built for people", description: "Keep the experience clear and comfortable for the customer using it." },
  { title: "Honest by default", description: "Set clear expectations about the work, the process and what a solution can do." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container-shell page-hero__inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</p>
          <h1>Digital work with<br /><span>a human point of view.</span></h1>
          <p className="page-hero__description">
            GrowthHelp is an independent web and QR solutions practice
            focused on practical digital tools for local businesses.
          </p>
        </div>
      </section>
      <section className="section section--white about-intro-section">
        <div className="container-shell about-intro">
          <div className="about-intro__identity">
            <span className="about-monogram">GH</span>
            <span className="about-intro__location"><MapPin size={15} aria-hidden="true" /> Bilaspur, Chhattisgarh</span>
          </div>
          <div className="about-intro__copy">
            <p className="eyebrow">THE PERSON BEHIND GROWTHHELP</p>
            <h2>Making digital feel a little more approachable.</h2>
            <p>
              I&apos;m a BCA student exploring how thoughtful web experiences can
              help local businesses serve their customers better.
            </p>
            <p>
              Through GrowthHelp, I build websites and QR solutions with clear
              conversations, practical choices and work that is easy to use.
            </p>
            <p>
              Based in Bilaspur, Chhattisgarh, I&apos;m especially interested in
              helping restaurants, cafes and small businesses find a useful
              place to start.
            </p>
            <ButtonLink
              href={getWhatsAppUrl()}
              external
              variant="secondary"
              icon={<ArrowUpRight size={16} aria-hidden="true" />}
            >
              Say hello
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container-shell about-values">
          <SectionHeading
            eyebrow="WHAT GUIDES THE WORK"
            title="A few simple principles."
            description="They help keep every project focused on what matters."
          />
          <div className="about-values__grid">
            {values.map((value, index) => (
              <article className="about-value reveal-on-scroll" key={value.title}>
                <span className="about-value__number">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="about-note">
        <div className="container-shell about-note__inner">
          <span className="about-note__icon"><BookOpen size={19} aria-hidden="true" /></span>
          <p>
            <strong>Always learning.</strong> Studying and building side by side
            means I bring curiosity and care to every new challenge.
          </p>
          <Sparkles size={17} aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
