const recommendations = [
  {
    quote:
      "It is a pleasure working with Estie. She produces quality work with attention to detail and handles complex layouts with flair and aplomb. She works well under pressure and keeps strictly to deadlines. I warmly recommend her services.",
    name: "Yedidya Naveh",
    role: "Editor at Koren Publications Jerusalem",
  },
  {
    quote:
      "Mrs Dishon did a fabulous job typesetting my English Hebrew Hagadah shel Pesach. She demonstrated professionalism of the highest kind that went along with great level of service. I highly recommend her for all your typesetting needs.",
    name: "Aharon Pessin",
    role: "Beit Shemesh",
  },
  {
    quote:
      "I was very pleased with Mrs. Dishon's typesetting and design work for my sefer. It was a pleasure working with such a professional.",
    name: "Eliezer Lerner",
    role: "Beit Shemesh",
  },
  {
    quote:
      "Estie is a pleasure to work with. Always on time and constantly looking for creative solutions to issues that crop up.",
    name: "Avishai Magence",
    role: "Production Manager at Koren Publications Jerusalem",
  },
];

export default function Testimonial() {
  return (
    <section className="testimonial-section section-pad" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="testimonial-heading">
          <div className="section-index">07 <span> / KIND WORDS</span></div>
          <div>
            <p className="eyebrow">RECOMMENDATIONS FROM CLIENTS</p>
            <h2 id="testimonials-title">Words from <em>collaborators.</em></h2>
          </div>
        </div>
        <div className="testimonials-grid">
          {recommendations.map((recommendation) => (
            <figure className="recommendation" key={recommendation.name}>
              <blockquote>{recommendation.quote}</blockquote>
              <figcaption>
                <strong>{recommendation.name}</strong>
                <span>{recommendation.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
