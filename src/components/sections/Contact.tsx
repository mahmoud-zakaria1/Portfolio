import { site } from "../../data/site";
import Section from "../ui/Section";
import ContactForm from "./ContactForm";

const linkClass =
  "font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

// 1️⃣ Direct contact options as data
//    Why? Adding another channel later is one line, and the markup below never changes
const directLinks = [
  {
    label: "Email",
    text: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  { label: "LinkedIn", text: site.name, href: site.linkedin, external: true },
  {
    label: "GitHub",
    text: site.github.replace("https://", ""),
    href: site.github,
    external: true,
  },
];

const Contact = () => (
  <Section id="contact" title="Contact">
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="max-w-md leading-relaxed text-fg-muted">
          I&rsquo;m looking for my first junior backend or full-stack role,
          in the Gulf region or remote. Email is the fastest way to reach me, or you can
          use the form.
        </p>

        <dl className="mt-8 space-y-5 text-sm">
          {directLinks.map(({ label, text, href, external }) => (
            <div key={label}>
              <dt className="text-fg-muted">{label}</dt>
              <dd className="mt-1">
                {/* 2️⃣ External links open in a new tab with rel="noopener noreferrer"
                    Why? The portfolio stays open, and the new page cannot control this one through window.opener */}
                <a
                  href={href}
                  className={linkClass}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 3️⃣ The form is visible immediately, with no modal in the way
          Why? A recruiter can write a message in one step, and there is no focus trap or scroll lock to build and maintain */}
      <ContactForm />
    </div>
  </Section>
);

export default Contact;
