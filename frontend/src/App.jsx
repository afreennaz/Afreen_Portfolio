import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FallingParticles from "./components/FallingParticles.jsx";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  const scopeRef = useReveal();

  return (
    <div ref={scopeRef}>
      <div className="ambient" aria-hidden="true">
        <span className="b1"></span>
        <span className="b2"></span>
        <span className="b3"></span>
      </div>
      <FallingParticles />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
