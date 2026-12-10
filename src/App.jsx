import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Milestones from "./components/Milestones";
import Research from "./components/Research";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Featured />
        <Projects />
        <Research />
        <Experience />
        <About />
        <Milestones />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
