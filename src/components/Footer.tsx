import { ArrowUpRight, Linkedin, MessageCircle } from "lucide-react";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#home">
              <img className="wordmark-mark" src="/images/estie-dishon-mark.png" alt="" />
              <span className="wordmark-copy">
                <span className="wordmark-name">Estie Dishon</span>
                <span className="wordmark-caption">BOOK DESIGN · PUBLISHING</span>
              </span>
            </a>
            <p>Thoughtful book layout and publishing support for manuscripts of every kind.</p>
          </div>
          <div className="footer-nav-wrap">
            <span className="footer-label">EXPLORE</span>
            <ul className="footer-links">
              {footerLinks.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
            </ul>
          </div>
          <div className="footer-contact">
            <span className="footer-label">START A CONVERSATION</span>
            <a href="mailto:estie@edpresssolutions.com">estie@edpresssolutions.com <ArrowUpRight size={14} /></a>
            <a href="https://wa.me/972552537373" target="_blank" rel="noreferrer">
              <MessageCircle size={14} /> WhatsApp · +972 55 25 37373
            </a>
            <a
              href="https://www.linkedin.com/in/estie-dishon-457b4373"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Estie Dishon. All rights reserved.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
