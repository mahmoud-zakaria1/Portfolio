import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";

const App = () => (
  <>
    {/* 1️⃣ Skip link: invisible until focused with Tab
        Why? Keyboard users can jump past the navbar straight to the content (accessibility) */}
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
    >
      Skip to main content
    </a>

    <Navbar />

    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>

    <Footer />
  </>
);

export default App;
