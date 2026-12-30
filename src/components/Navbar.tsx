import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Clients", href: "#clients" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="E.D. Press Solutions, home">
          <span className="wordmark-copy">
            <span className="wordmark-name"><span>E.D.</span> Press Solutions</span>
            <span className="wordmark-caption">EDITORIAL · DESIGN · LAYOUT · PRESS/EPUB</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div
          className={`nav-content${isMenuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-dark nav-cta" href="#contact" onClick={closeMenu}>
            Discuss your manuscript <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>
      </nav>
    </header>
  );
}
