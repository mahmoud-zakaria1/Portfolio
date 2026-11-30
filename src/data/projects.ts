import adminShot from "../assets/images/projects/digital-menu-admin.webp";
import cashierShot from "../assets/images/projects/digital-menu-cashier.webp";
import customerShot from "../assets/images/projects/digital-menu-customer.webp";

export interface ProjectScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  name: string;
  tagline: string;
  summary: string;
  screens: ProjectScreen[];
  highlights: { title: string; text: string }[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  demoAccounts: { role: string; email: string; password: string }[];
}

// 1️⃣ All project content lives here, not in the JSX
//    Why? When you add the next project (or fix a sentence), you edit data only and the component stays untouched
// 2️⃣ Imported images instead of plain URL strings
//    Why? Vite fingerprints the file name (cache busting) and the build fails loudly if a screenshot goes missing
export const featuredProject: Project = {
  name: "Digital Menu",
  tagline: "Restaurant ordering and POS system",
  summary:
    "A full-stack ordering system for a restaurant. Customers browse the menu and pay by cash or card, cashiers see new orders arrive live, and admins manage the menu, tables and staff.",

  // 3️⃣ Every screenshot declares its real width and height
  //    Why? The browser reserves the space before the image loads, so the page does not jump (CLS)
  screens: [
    {
      id: "customer",
      label: "Customer menu",
      src: customerShot,
      alt: "Customer menu with a search box, category filters and meal cards",
      width: 1351,
      height: 638,
    },
    {
      id: "cashier",
      label: "Cashier dashboard",
      src: cashierShot,
      alt: "Cashier dashboard with Pending, Preparing and Completed order columns",
      width: 1351,
      height: 638,
    },
    {
      id: "admin",
      label: "Admin dashboard",
      src: adminShot,
      alt: "Admin dashboard with total revenue, active orders, best-selling meals and a meal list",
      width: 1351,
      height: 638,
    },
  ],

  // 4️⃣ Each highlight states a decision and why it matters
  //    Why not a feature list? "Totals are calculated on the server" shows how you think, which is what interviewers ask about
  highlights: [
    {
      title: "Three interfaces, one API",
      text: "Customers browse and order, cashiers run the order queue, and admins manage the menu with image upload, tables with printable QR codes, staff accounts and sales analytics. Access is enforced by role on the server.",
    },
    {
      title: "Live order flow",
      text: "New orders reach the cashier dashboard instantly over Socket.io, with JWT authentication on the connection handshake. Each order moves through pending, preparing and completed under a strict state machine.",
    },
    {
      title: "Never trusts the client with money",
      text: "Totals are calculated on the server from real meal prices, and request schemas reject unknown fields, so a tampered total is refused before it reaches the controller.",
    },
    {
      title: "Payments done properly",
      text: "Paymob webhooks are verified with a timing-safe HMAC signature, matched to the order, checked against the expected amount and currency, and applied only once.",
    },
    {
      title: "Tested and automated",
      text: "Jest and Supertest cover the API, including the payment webhook. GitHub Actions runs the type check and the tests against a MongoDB container on every push.",
    },
  ],

  stack: [
    "Node.js",
    "Express 5",
    "TypeScript",
    "MongoDB",
    "Mongoose",
    "Socket.io",
    "React",
    "Redux Toolkit",
    "Tailwind CSS",
    "Paymob",
    "Jest",
    "GitHub Actions",
    "Render",
  ],

  liveUrl: "https://digital-menu-na6l.onrender.com",
  repoUrl: "https://github.com/mahmoud-zakaria1/digital-menu",

  // 5️⃣ Demo accounts are the same ones already public in the repository README
  //    Why only customer and cashier? An admin can edit and delete data, so it is not shared publicly
  demoAccounts: [
    { role: "Customer", email: "customer@demo.com", password: "customer2" },
    { role: "Cashier", email: "cashier@demo.com", password: "cashier2" },
  ],
};
