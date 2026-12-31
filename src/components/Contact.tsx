import { ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";

const googleFormEmbedUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSe1tpeqoL0Nm8V2NLvq_T2_Q0YX2rwsOm3avxeQw2Gg8LYd2A/viewform?embedded=true";

export default function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <div className="section-index">07 <span> / GET IN TOUCH</span></div>
          <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2>Let’s bring your manuscript <em>to life.</em></h2>
          <p className="contact-lede">
            Have a manuscript that needs professional attention? Tell me a little about your project,
            and let’s discuss how I can help.
          </p>
          <div className="contact-email">
            <span className="email-icon"><Mail size={18} strokeWidth={1.5} /></span>
            <div>
              <span>WRITE TO ME DIRECTLY</span>
              <a href="mailto:estie@edpresssolutions.com">estie@edpresssolutions.com</a>
            </div>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </div>
          <div className="contact-socials">
            <a href="https://wa.me/972552537373" target="_blank" rel="noreferrer">
              <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
              <span><small>WHATSAPP</small>+972 55 25 37373</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/estie-dishon-457b4373"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} strokeWidth={1.6} aria-hidden="true" />
              <span><small>LINKEDIN</small>Estie Dishon</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="privacy-note">
            Please don’t attach or send confidential manuscript files with your initial inquiry.
          </p>
        </div>

        <div className="contact-form-wrap">
          <iframe
            className="google-form-embed"
            src={googleFormEmbedUrl}
            title="Project Inquiry | ED Press Solutions"
          />
        </div>
      </div>
    </section>
  );
}
