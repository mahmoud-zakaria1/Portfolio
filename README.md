# Mahmoud Zakaria | Portfolio

Personal portfolio of a full-stack developer with a backend focus. It presents my skills and my main project, a restaurant ordering and POS system, with a working live demo.

**Live site:** [portfolio-nine-dun-58.vercel.app](https://portfolio-nine-dun-58.vercel.app/)

---

## Featured project

**[Digital Menu](https://github.com/mahmoud-zakaria1/digital-menu)** is a full-stack restaurant ordering and POS system: customers order from a digital menu, cashiers see orders arrive in real time, and admins manage the menu, tables and sales. It is built with Express 5, TypeScript, MongoDB, Socket.io, React and Paymob payments. The portfolio links to its live demo, source code and demo accounts.

---

## Tech stack

| Layer | Technology | Why |
| --- | --- | --- |
| UI | React + TypeScript (strict mode) | Typed components and props, errors caught at build time |
| Build | Vite | Fast dev server and optimized production build |
| Styling | Tailwind CSS v4 | Utility classes driven by CSS-variable design tokens |
| Icons | react-icons | Per-icon imports, so only the icons used are bundled |
| Contact form | Formspree | Receives messages without maintaining a backend |
| Hosting | Vercel | Automatic preview deployments for every branch |

---

## What is worth knowing about the code

- **Theme without flicker.** A small inline script in `index.html` applies the saved or OS theme before React loads, so the page never flashes the wrong colors. Colors are semantic tokens (`bg`, `fg`, `accent`, `border`) defined once per theme, so components never need `dark:` variants.
- **Accessibility built in.** Skip link, labeled landmarks, a keyboard-operable tabs component (arrow keys, Home, End), form errors linked to their fields with `aria-describedby`, focus moved to the first invalid field, and a live region for form status. Motion respects `prefers-reduced-motion`.
- **Content separated from components.** Personal info, skills and project details live in `src/data/`. Updating the portfolio means editing data, not JSX.
- **Light on dependencies.** No UI kit and no form library. The contact form validates three fields with a small pure function and blocks bots with a honeypot field.
- **SEO and sharing.** Canonical URL, Open Graph and Twitter cards, JSON-LD structured data, `robots.txt` and a sitemap. The share tags live in static HTML because social crawlers do not run JavaScript.
- **Security headers.** `vercel.json` sets `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` on every response.

---

## Project structure

```text
Portfolio/
├── public/                     # Served as-is: icons, share image, robots.txt, sitemap.xml
├── src/
│   ├── assets/images/          # Profile photo and project screenshots (imported, fingerprinted by Vite)
│   ├── components/
│   │   ├── layout/             # Navbar, ThemeToggle, Footer
│   │   ├── sections/           # Hero, About, Skills, Projects, Contact, ContactForm
│   │   └── ui/                 # Button, ButtonLink, Container, FormField, ScreenshotTabs, Section
│   ├── data/                   # site.ts, skills.ts, projects.ts
│   ├── hooks/                  # useTheme.ts
│   ├── App.tsx                 # Page composition
│   ├── index.css               # Tailwind import, theme tokens, base styles
│   └── main.tsx                # React entry point
├── index.html                  # SEO tags, theme init script, structured data
├── vercel.json                 # Security headers
└── vite.config.ts
```

---

## Getting started

```powershell
git clone https://github.com/mahmoud-zakaria1/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Type-checks the project and builds it into `dist/` |
| `npm run preview` | Serves the production build locally at `http://localhost:4173` |
| `npm run lint` | Runs ESLint |

---

## Customizing

- **Personal info, links, CV:** `src/data/site.ts`. To enable the CV button, put the PDF in `public/` with the file name set in `site.ts`, then set `cv.available` to `true`.
- **Skills:** `src/data/skills.ts`.
- **Projects and screenshots:** `src/data/projects.ts`, with images in `src/assets/images/projects/`.
- **Colors:** the theme tokens at the top of `src/index.css`.

---

## Deployment

The repository is connected to Vercel. Every branch gets a preview deployment, and merging to `main` updates production. Vercel runs `npm run build` and serves the `dist/` folder.

---

## Author

**Mahmoud Zakaria**, full-stack developer

- GitHub: [@mahmoud-zakaria1](https://github.com/mahmoud-zakaria1)
- LinkedIn: [Mahmoud Zakaria](https://www.linkedin.com/in/mahmoud-zakaria-2644982ab/)
- Email: [mz2862001@gmail.com](mailto:mz2862001@gmail.com)

---

## License

This is a personal portfolio. All rights reserved unless otherwise noted.