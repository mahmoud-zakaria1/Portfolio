import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { navLinks, site } from "../../data/site";
import Container from "../ui/Container";
import ThemeToggle from "./ThemeToggle.tsx";

const linkClass = "text-sm text-fg-muted transition-colors hover:text-fg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 1️⃣ Close the mobile menu when the user presses Escape
  //    Why? Keyboard users expect Escape to dismiss any open overlay (accessibility)
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    // 2️⃣ Cleanup removes the listener when the menu closes or the component unmounts
    //    Why? Without it, listeners pile up on every open and leak memory
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    // 3️⃣ Sticky header with a translucent background and blur
    //    Why bg-bg/80? The page shows faintly through it, and the blur keeps the text readable
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-3 font-semibold"
          onClick={closeMenu}
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-md border border-border text-xs tracking-wide"
          >
            {site.initials}
          </span>
          {/* 4️⃣ Hide the name visually on very small screens, but keep it for screen readers
            Why sr-only and not hidden? display:none removes the text from the accessibility tree,
              which left the logo link with no accessible name on mobile */}
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </a>

        <div className="flex items-center gap-4">
          {/* 5️⃣ Desktop navigation: hidden below the md breakpoint (mobile-first) */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />

          {/* 6️⃣ Mobile menu button: aria-expanded tells screen readers whether the menu is open */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            {isMenuOpen ? (
              <LuX size={18} aria-hidden="true" />
            ) : (
              <LuMenu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* 7️⃣ Mobile panel: rendered only while open
          Why conditional rendering? Hidden links never receive keyboard focus, so Tab skips them naturally */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeMenu}
                    className={`${linkClass} block py-3 text-base`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
