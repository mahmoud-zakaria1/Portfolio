import { skillGroups } from "../../data/skills";
import Section from "../ui/Section";

const Skills = () => (
  <Section id="skills" title="Skills">
    {/* 1️⃣ A description list (<dl>) instead of identical cards
        Why? Each group is a "term + its details" pair, which is exactly what <dl> models.
        Screen readers announce the relationship, and the layout stays calm and easy to scan */}
    <dl className="divide-y divide-border">
      {skillGroups.map(({ title, items }) => (
        // 2️⃣ Label on the left, skills on the right from the sm breakpoint up; stacked on mobile
        <div
          key={title}
          className="grid gap-3 py-6 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8"
        >
          <dt className="font-medium">{title}</dt>

          <dd>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                // 3️⃣ No hover effect on purpose
                //    Why? These are not clickable, and a hover state would suggest they are
                <li
                  key={item}
                  className="rounded-md border border-border px-3 py-1 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
