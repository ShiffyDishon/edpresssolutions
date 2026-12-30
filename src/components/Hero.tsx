import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> INDEPENDENT PUBLISHING SPECIALIST</p>
          <h1>Your manuscript deserves <em>the finest</em> attention.</h1>
          <p className="hero-description">
            From complex manuscripts to beautifully prepared books, I bring 30 years of publishing
            and layout experience to help authors turn their work into print-ready publications.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">
              Discuss your manuscript <ArrowRight size={16} strokeWidth={1.7} />
            </a>
            <a className="text-link" href="#services">
              Explore my services <ArrowDown size={15} strokeWidth={1.7} />
            </a>
          </div>
          <div className="hero-note">
            <span className="note-mark">30</span>
            <span><strong>Thirty years</strong> of making every page count</span>
          </div>
        </div>

        <div className="hero-art" aria-label="An editorial illustration of a carefully typeset book">
          <div className="art-stamp">THE ART OF<br />THE PAGE</div>
          <div className="book-shadow" />
          <div className="open-book">
            <div className="book-page page-left">
              <span className="page-kicker">A STUDY IN FORM</span>
              <span className="page-title">The shape<br />of a story</span>
              <span className="page-line page-line-short" />
              <span className="page-line" />
              <span className="page-line" />
              <span className="page-line" />
              <span className="page-line page-line-short" />
              <span className="page-number">08</span>
            </div>
            <div className="book-spine" />
            <div className="book-page page-right">
              <span className="page-kicker">CHAPTER ONE</span>
              <span className="page-dropcap">E</span>
              <span className="page-line page-line-short" />
              <span className="page-line" />
              <span className="page-line" />
              <span className="page-line" />
              <span className="page-line page-line-short" />
              <span className="page-number">09</span>
            </div>
          </div>
          <div className="art-caption"><span />Thoughtfully set. Beautifully read.</div>
          <div className="art-side-note">A GOOD BOOK<br />BEGINS WITH<br />A WELL-SET PAGE</div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>THOUGHTFUL DESIGN, FROM FIRST PAGE TO FINAL PROOF</span>
        <a href="#introduction" aria-label="Scroll to introduction"><ArrowDown size={16} /></a>
      </div>
    </section>
  );
}
