
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            INDEPENDENT PUBLISHING SPECIALIST
          </p>

          <h1>
            Your manuscript deserves <em>the finest</em> attention.
          </h1>

          <p className="hero-description">
            From complex manuscripts to beautifully prepared books, I bring
            30 years of publishing and layout experience to help authors
            turn their work into print-ready publications.
          </p>

          <div className="hero-actions">
            <a className="button button-dark" href="#contact">
              Discuss your manuscript
              <ArrowRight size={16} strokeWidth={1.7} />
            </a>

            <a className="text-link" href="#services">
              Explore my services
              <ArrowDown size={15} strokeWidth={1.7} />
            </a>
          </div>

          <div className="hero-note">
            <span className="note-mark">30</span>
            <span>
              <strong>Thirty years</strong> of making every page count
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-art">
          <img
            src="/images/hero-editorial.webp"
            alt="Beautifully designed open book with deep teal hardcover and elegant publishing details"
            className="hero-image"
          />
        </div>
      </div>

      <div className="hero-bottom container">
        <span>
          THOUGHTFUL DESIGN, FROM FIRST PAGE TO FINAL PROOF
        </span>
        <a href="#introduction" aria-label="Scroll to introduction">
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}
