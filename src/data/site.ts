// 1️⃣ Single source of truth for personal info and navigation
//    Why? Name, email and social links appear in the navbar, footer, contact section and SEO tags.
//    Keeping them here means one edit updates the whole site (the old version had two different emails)
export const site = {
    name: 'Mahmoud Zakaria',
    initials: 'MZ',
    email: 'mz2862001@gmail.com',
    github: 'https://github.com/mahmoud-zakaria1',
    linkedin: 'https://www.linkedin.com/in/mahmoud-zakaria-2644982ab/',
  } as const
  
  // 2️⃣ Navigation links; each href must match a section id in the page
  //    Why `as const`? TypeScript treats the values as literals, so a typo in an href is easier to catch
  export const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ] as const