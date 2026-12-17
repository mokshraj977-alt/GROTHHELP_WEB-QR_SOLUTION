import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const principles = [
  {
    number: "01",
    title: "Direct communication",
    description: "Talk directly with the person shaping and building your solution.",
  },
  {
    number: "02",
    title: "Practical by design",
    description: "Focus on the details your customers need, not features for their own sake.",
  },
  {
    number: "03",
    title: "Mobile comes first",
    description: "Make the experience comfortable on the phones your customers already use.",
  },
  {
    number: "04",
    title: "Clear scope, clear steps",
    description: "Agree on what is being made and how we will work before building begins.",
  },
];

export function WhyGrowthHelp() {
  return (
    <section className="section section--white">
      <div className="container-shell why-grid">
        <div className="why-intro">
          <SectionHeading
            eyebrow="A THOUGHTFUL WAY TO WORK"
            title="Good digital work should feel straightforward."
            description="The goal is not to make things more complicated. It is to make the useful next step easier."
          />
          <div className="why-signoff">
            <span className="why-signoff__mark">GH</span>
            <span>Practical, personal, and built around your needs.</span>
          </div>
        </div>
        <div className="principle-list">
          {principles.map((principle) => (
            <article className="principle reveal-on-scroll" key={principle.number}>
              <span className="principle__number">{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
              <Check size={17} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
