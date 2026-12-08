import Section from "../ui/Section";

// 1️⃣ Draft copy: edit it so it sounds like you
//    Why keep it short? Recruiters skim; two focused paragraphs get read, a long biography does not
const About = () => (
  <Section id="about" title="About">
    <div className="max-w-2xl space-y-5 leading-relaxed text-fg-muted">
      <p>
        I focus on the backend: API design, data modeling in MongoDB,
        authentication with role-based access, and real-time features with
        Socket.io. I write TypeScript in strict mode and test with Jest and
        Supertest, so bugs show up before users find them.
      </p>
      <p>
        I studied Psychology at Alexandria University before moving into
        software development. I&rsquo;m now looking for my first role as a
        junior backend or full-stack developer, in the Gulf region or remote.
      </p>
    </div>
  </Section>
);

export default About;
