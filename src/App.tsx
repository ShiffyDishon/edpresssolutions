import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import ClientOrganizations from "./components/ClientOrganizations";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Testimonial from "./components/Testimonial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Introduction />
        <ClientOrganizations />
        <Services />
        <WhyChooseUs />
        <Experience />
        <Portfolio />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
