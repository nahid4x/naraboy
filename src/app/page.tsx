import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Esports from "@/components/Esports";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Esports />
        <Services />
        <Contact />
      </main>
    </>
  );
}
