import Contact from '../components/Contact';
import Education from '../components/Education';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';

export default function Main() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
