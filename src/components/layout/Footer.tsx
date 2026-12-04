import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { site } from "../../data/site";
import Container from "../ui/Container";

interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
  external: boolean;
}

// 1️⃣ Social links as data, rendered with .map()
//    Why? Adding a platform later is one new line instead of copy-pasting JSX
const socials: SocialLink[] = [
  { label: "GitHub", href: site.github, Icon: FaGithub, external: true },
  { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedin, external: true },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    Icon: FaEnvelope,
    external: false,
  },
];

const Footer = () => {
  // 2️⃣ Compute the year during render
  //    Why no useEffect? It is a pure calculation, so state and effects would only add extra renders
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-sm text-fg-muted">
          &copy; {year} {site.name}. All rights reserved.
        </p>

        <ul className="flex items-center gap-5">
          {socials.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                // 3️⃣ rel="noopener noreferrer" on links that open a new tab
                //    Why? It stops the opened page from controlling this tab through window.opener
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="text-xl text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
};

export default Footer;
