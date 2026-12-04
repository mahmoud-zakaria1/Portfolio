export interface SkillGroup {
  title: string;
  items: string[];
}

// 1️⃣ Skills as data, grouped by the job they do
//    Why data and not JSX? Adding or removing a skill is a one-line edit, and the component never changes
//    Why these groups? A recruiter scanning for "Node.js" or "React" finds it in a second,
//    and the grouping shows you understand how the layers of an app fit together
// 2️⃣ Rule for this list: only keep what you can answer interview questions about
//    Why? Every item here is something an interviewer is allowed to ask you about
export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "TypeScript",
      "REST APIs",
      "Socket.io",
      "JWT & cookie auth",
      "Role-based access control",
      "Zod",
      "Paymob payments",
    ],
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose", "MongoDB Atlas"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Sass",
      "Redux Toolkit (RTK Query)",
      "React Hook Form",
      "Axios",
    ],
  },
  {
    title: "Testing & delivery",
    items: [
      "Jest",
      "Supertest",
      "GitHub Actions (CI)",
      "Git & GitHub",
      "Render",
    ],
  },
];
