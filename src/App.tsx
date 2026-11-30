import Footer from './components/layout/Footer.tsx'
import Navbar from './components/layout/Navbar.tsx'
import Container from './components/ui/Container.tsx'

// 1️⃣ Temporary placeholders so the navbar links have somewhere to scroll to
//    Why? We replace each one with a real section in steps 4-7
const placeholderSections = ['home', 'about', 'skills', 'projects', 'contact']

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
      {placeholderSections.map((id) => (
        <section key={id} id={id} className="flex min-h-[70vh] items-center border-b border-border">
          <Container>
            <h2 className="text-3xl font-semibold capitalize">{id}</h2>
          </Container>
        </section>
      ))}
    </main>

    <Footer />
  </>
)

export default App