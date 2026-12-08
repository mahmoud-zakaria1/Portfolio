import photo from "../../assets/images/my-photo.webp";
import { site } from "../../data/site";
import ButtonLink from "../ui/ButtonLink";
import Container from "../ui/Container";

const Hero = () => (
  <section id="home" aria-labelledby="home-title" className="py-20 md:py-28">
    <Container className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
      <div>
        {/* 1️⃣ The h1 states the role directly
            Why? Recruiters and search engines read this first, and it matches the job titles you are applying for */}
        <h1
          id="home-title"
          className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl"
        >
          Full-stack developer with a backend focus.
        </h1>

        {/* 2️⃣ One concrete paragraph about real work, not a list of adjectives
            Why? "Live order updates" and "online payments" are claims a recruiter can verify in your demo */}
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
          I&rsquo;m {site.name.split(" ")[0]}, based in Egypt. I build Node.js
          and TypeScript APIs with MongoDB and real-time features, and connect
          them to React frontends. My main project is a restaurant ordering
          platform with live order updates and online payments.
        </p>

        {/* 3️⃣ Availability status
            Why here? It answers the recruiter's first question (is he looking, and for what) without scrolling */}
        <p className="mt-6 flex items-center gap-2 text-sm text-fg-muted">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500"
          />
          Open to junior backend and full-stack roles in the Gulf and remote
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="#projects">View projects</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Contact me
          </ButtonLink>
          {/* 4️⃣ Render the CV button only when the file exists
              Why? A download link to a missing file would be a dead link on your most visible section */}
          {site.cv.available && (
            <ButtonLink href={site.cv.url} download variant="secondary">
              Download CV
            </ButtonLink>
          )}
        </div>
      </div>

      {/* 5️⃣ Profile photo
          Why width/height? The browser reserves the space before the image loads, so the layout does not jump (CLS)
          Why no loading="lazy"? This image is visible on first paint, and lazy loading would delay it
          Why fetchPriority="high"? It tells the browser to download this image before less important resources */}
      <img
        src={photo}
        alt={`Portrait of ${site.name}`}
        width={288}
        height={288}
        fetchPriority="high"
        className="size-48 rounded-full border border-border object-cover md:size-72"
      />
    </Container>
  </section>
);

export default Hero;
