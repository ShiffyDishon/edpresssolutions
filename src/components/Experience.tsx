import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section className="experience-section section-pad" id="experience">
      <div className="container experience-layout">
        <div className="experience-visual" aria-hidden="true">
          <div className="visual-topline">THEN <span /> NOW</div>
          <div className="tools-composition">
            <div className="old-tool old-tool-one">WAX<br />MACHINE</div>
            <div className="old-tool old-tool-two">LIGHT<br />TABLE</div>
            <div className="type-sheet">
              <span className="sheet-heading">THE WORK<br />OF A CRAFT</span>
              <i /><i /><i /><i /><i />
              <span className="sheet-foot">A PAGE AT A TIME</span>
            </div>
            <div className="modern-card">
              <span>ADOBE</span>
              <b>InDesign</b>
              <small>CREATIVE CLOUD</small>
            </div>
          </div>
          <span className="visual-caption">TOOLS CHANGE. CARE DOESN'T.</span>
        </div>
        <div className="experience-copy">
          <div className="section-index">05 <span> / EXPERIENCE</span></div>
          <p className="eyebrow">THIRTY YEARS OF GETTING BOOKS READY FOR THE WORLD</p>
          <h2>A lifetime in <em>the making.</em></h2>
          <p>
            My work began in the hands-on days of manual paste-ups—Kodak paper, wax machines, light
            tables, and carefully assembled pages. Every line and every margin called for patience
            and a steady eye.
          </p>
          <p>
            Today, I work with modern Adobe Creative Cloud tools and specialized automation plugins.
            The technology has changed; the precision, curiosity, and care developed over decades
            remain at the heart of every project.
          </p>
          <a className="text-link experience-link" href="#contact">
            Tell me about your project <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
