import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { number: "01", title: "Discuss", description: "We talk through your business, the people you serve and what would be useful." },
  { number: "02", title: "Design", description: "I shape a clear structure and direction around your needs and content." },
  { number: "03", title: "Build", description: "The agreed solution is built to work smoothly across phones and larger screens." },
  { number: "04", title: "Launch", description: "We review the finished work together and prepare it for customers to use." },
];

export function Process() {
  return (
    <section className="section section--ink process-section">
      <div className="container-shell">
        <div className="section-topline">
          <SectionHeading
            eyebrow="A CLEAR, SIMPLE PROCESS"
            title="From first conversation to live."
            description="No mystery steps. We keep the work understandable and move forward together."
          />
          <span className="process-aside">
            <ArrowUpRight size={17} aria-hidden="true" />
            A good project starts<br />with a conversation.
          </span>
        </div>
        <ol className="process-grid">
          {steps.map((step) => (
            <li className="process-step reveal-on-scroll" key={step.number}>
              <span className="process-step__number">{step.number}</span>
              <span className="process-step__rule" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
