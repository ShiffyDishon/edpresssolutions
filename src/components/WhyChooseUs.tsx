const reasons = [
  {
    number: "01",
    title: "Comprehensive knowledge",
    text: "Having worked with more than 10 publishers and over 150 individuals, I understand the requirements of professional publishing and the details that make a manuscript succeed.",
  },
  {
    number: "02",
    title: "Dedicated service",
    text: "Every project receives patience, care, and personal attention, regardless of its complexity.",
  },
  {
    number: "03",
    title: "No predefined limitations",
    text: "Every manuscript is different. I approach each project individually, without requiring it to fit a predefined publishing template.",
  },
  {
    number: "04",
    title: "Complete project management",
    text: "From specialized typing to proofreading, editing, and graphic design, I coordinate the professionals needed to bring your project to completion.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section section-pad">
      <div className="container">
        <div className="why-heading">
          <div className="section-index">03 <span> / APPROACH</span></div>
          <div>
            <p className="eyebrow">THE PERSON BEHIND THE PROCESS</p>
            <h2>Professional precision.<br /><em>Personal attention.</em></h2>
          </div>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.number}>
              <span className="reason-number">{reason.number}</span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
