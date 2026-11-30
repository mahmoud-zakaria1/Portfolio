import { featuredProject } from "../../data/projects";
import ButtonLink from "../ui/ButtonLink";
import ScreenshotTabs from "../ui/ScreenshotTabs";
import Section from "../ui/Section";

const Projects = () => {
  const {
    name,
    tagline,
    summary,
    screens,
    highlights,
    stack,
    liveUrl,
    repoUrl,
    demoAccounts,
  } = featuredProject;

  return (
    <Section id="projects" title="Projects">
      <article aria-labelledby="project-title">
        {/* 1️⃣ Screenshots first
            Why? A recruiter decides in seconds, and seeing the real product beats reading about it */}
        <ScreenshotTabs screens={screens} />

        {/* 2️⃣ minmax(0, 1fr) instead of plain 1fr
            Why? Plain 1fr can refuse to shrink below its content width and cause horizontal scrolling on small screens */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <h3
              id="project-title"
              className="text-2xl font-semibold tracking-tight"
            >
              {name}
            </h3>
            <p className="mt-1 text-fg-muted">{tagline}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-fg-muted">
              {summary}
            </p>

            {/* 3️⃣ A description list for the highlights: a decision (term) plus its explanation (details) */}
            <dl className="mt-10 space-y-6">
              {highlights.map(({ title, text }) => (
                <div key={title}>
                  <dt className="font-medium">{title}</dt>
                  <dd className="mt-1 max-w-2xl leading-relaxed text-fg-muted">
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside aria-label="Try the demo" className="space-y-8">
            <div className="flex flex-wrap gap-4">
              {/* 4️⃣ target="_blank" with rel="noopener noreferrer"
                  Why? The demo opens in a new tab so the portfolio stays open, and rel stops the new page from controlling this one */}
              <ButtonLink
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open live demo
              </ButtonLink>
              <ButtonLink
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                View source
              </ButtonLink>
            </div>

            {/* 5️⃣ Tell visitors what to expect before they click
                Why? A free server needs time to wake up, and a visitor who does not know that will think the site is broken */}
            <p className="text-sm leading-relaxed text-fg-muted">
              The demo runs on a free server, so the first load can take up to a
              minute. Online payments use Paymob&rsquo;s test mode, so no real
              money moves.
            </p>

            <div>
              <h4 className="text-sm font-medium">Demo accounts</h4>
              <dl className="mt-3 space-y-3 text-sm">
                {demoAccounts.map(({ role, email, password }) => (
                  <div key={role}>
                    <dt className="text-fg-muted">{role}</dt>
                    <dd className="mt-1">
                      <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.8125rem]">
                        {email}
                      </code>{" "}
                      <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.8125rem]">
                        {password}
                      </code>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                The admin dashboard can edit and delete data, so it has no
                public account. The screenshot above shows it.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-medium">Built with</h4>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {stack.join(", ")}
              </p>
            </div>
          </aside>
        </div>
      </article>
    </Section>
  );
};

export default Projects;
