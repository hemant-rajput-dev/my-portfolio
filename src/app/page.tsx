
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Architecture from "@/components/Architecture";
import Projects from "@/components/Projects";
import AIEngineering from "@/components/AIEngineering";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Architecture />
        <Projects />
        <AIEngineering />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
