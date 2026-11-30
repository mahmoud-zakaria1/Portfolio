import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Section from "./components/ui/Section";

// 1️⃣ Sections we have not built yet
//    Why placeholders? The navbar links keep working while we build one section per step (6 and 7)
const upcomingSections = [
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
] as const;

const App = () => (
  <>
    {/* 2️⃣ Skip link: invisible until focused with Tab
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

      {upcomingSections.map(({ id, title }) => (
        <Section key={id} id={id} title={title}>
          <p className="min-h-48 text-fg-muted">Coming in the next steps.</p>
        </Section>
      ))}
    </main>

    <Footer />
  </>
);

export default App;
