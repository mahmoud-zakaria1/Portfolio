import type { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

// 1️⃣ Shared wrapper for every content section (About, Skills, Projects, Contact)
//    Why? Spacing, border and heading style stay identical, and each section is one short component
const Section = ({ id, title, children }: SectionProps) => (
  // 2️⃣ aria-labelledby links the section to its heading
  //    Why? Screen readers list it as a named landmark, so users can jump straight to "About" or "Projects"
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="border-t border-border py-24"
  >
    <Container>
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </Container>
  </section>
);

export default Section;
