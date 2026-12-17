import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";

const questions = [
  {
    question: "What is a restaurant QR menu?",
    answer:
      "It is a digital version of your menu that guests can open on their phone by scanning a QR code. The menu can show categories, dishes, descriptions and prices in a mobile-friendly layout.",
  },
  {
    question: "Can customers order through WhatsApp?",
    answer:
      "A menu can include an order flow that lets customers review their selections and send the order details to your business through WhatsApp. You then continue the conversation directly.",
  },
  {
    question: "Can menu prices be updated?",
    answer:
      "Digital menu content can be changed when your menu changes. The update process and any ongoing support can be discussed and agreed as part of your project.",
  },
  {
    question: "Do you provide QR codes?",
    answer:
      "Yes. A QR code can be created to link to your published menu or another agreed destination, ready for printing or adding to a table card.",
  },
  {
    question: "How can I get a quote?",
    answer:
      "Send a WhatsApp message with a little about your business and what you have in mind. We can discuss the scope before any quote is prepared.",
  },
  {
    question: "Do you build regular business websites?",
    answer:
      "Yes. I also work on focused websites for local businesses, with clear information, contact details and calls to action.",
  },
];

export function Faq() {
  return (
    <section className="section section--paper">
      <div className="container-shell faq-grid">
        <div className="faq-intro">
          <SectionHeading
            eyebrow="A FEW THINGS YOU MAY BE WONDERING"
            title="Good questions, clear answers."
            description="If there is something else you would like to know, feel free to ask."
          />
          <Link className="text-link" href="/contact">
            Ask a question <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item reveal-on-scroll" key={item.question}>
              <summary>
                <span className="faq-item__number">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.question}</span>
                <span className="faq-item__toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
