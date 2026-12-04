// 1️⃣ Single source of truth for personal info and navigation
//    Why? Name, email and social links appear in the navbar, footer, contact section and SEO tags.
//    Keeping them here means one edit updates the whole site (the old version had two different emails)
export const site = {
  name: "Mahmoud Zakaria",
  initials: "MZ",
  email: "mz2862001@gmail.com",
  github: "https://github.com/mahmoud-zakaria1",
  linkedin: "https://www.linkedin.com/in/mahmoud-zakaria-2644982ab/",

  // 2️⃣ Formspree endpoint that receives the contact form messages
  //    Why is it safe to keep in the source? A form endpoint is public by design (it ships to every browser anyway).
  //    Spam protection is done with a honeypot field and Formspree's own filters
  formEndpoint: "https://formspree.io/f/mjgdqbvz",

  // 3️⃣ CV settings
  //    Why an `available` flag? A download button that points to a missing file is a dead link.
  //    The Hero renders the button only when this is true.
  //    When your CV is ready: put the PDF in /public using the exact file name below, then set available to true
  cv: {
    url: "/Mahmoud-Zakaria-CV.pdf",
    available: false,
  },
} as const;

// 4️⃣ Navigation links; each href must match a section id in the page
//    Why `as const`? TypeScript treats the values as literals, so a typo in an href is easier to catch
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
