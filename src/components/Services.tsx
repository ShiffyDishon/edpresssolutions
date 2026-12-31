import {
  BookOpenText,
  Languages,
  Layers3,
  Printer,
  ListChecks,
  MessagesSquare,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: BookOpenText,
    title: "Book layout & typesetting",
    description: "Page design, typography, and consistency—carefully prepared for a polished, readable book.",
  },
  {
    number: "02",
    icon: Languages,
    title: "Complex manuscripts",
    description: "A thoughtful approach to multiple languages, commentaries, intricate tables, and images.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Torah literature & commentaries",
    description: "Clear, considered formatting for layered texts, biblical commentaries, and scholarly works.",
  },
  {
    number: "04",
    icon: Printer,
    title: "Print preparation",
    description: "Final files prepared with care and attention to professional printing requirements.",
  },
  {
    number: "05",
    icon: ListChecks,
    title: "Complete project management",
    description: "Coordination with typists, proofreaders, editors, and graphic artists from start to finish.",
  },
  {
    number: "06",
    icon: MessagesSquare,
    title: "Personalized guidance",
    description: "Patient, personal support at every stage, with a process shaped around your manuscript.",
  },
];

export default function Services() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <div className="section-heading">
          <div className="section-index">03 <span> / SERVICES</span></div>
          <div>
            <p className="eyebrow">WHAT I BRING TO THE PAGE</p>
            <h2>Specialized publishing <em>services.</em></h2>
          </div>
          <p className="heading-aside">
            From a single volume to a work of many parts, each project receives the same considered
            attention.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ number, icon: Icon, title, description }) => (
            <article className="service-card" key={number}>
              <div className="service-card-top">
                <span className="card-number">{number}</span>
                <Icon size={22} strokeWidth={1.35} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
