import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Timeline from "../components/Timeline";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="relative bg-background text-text-primary">
      <section id="home" className="relative z-10 bg-background">
        <Hero />
      </section>
      
      <section id="about" className="relative z-10 bg-background">
        <About />
      </section>
      
      <section id="work" className="relative z-10 bg-background">
        <Work />
      </section>
      
      <Timeline />
      
      <section id="contact" className="relative z-10 bg-background">
        <Contact />
      </section>
    </main>
  );
}
