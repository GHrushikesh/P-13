type FocusSection = "home" | "skills" | "achievements" | "contact";

type PortfolioCardProps = {
  focus: FocusSection;
};

export function PortfolioCard({ focus }: PortfolioCardProps) {
  return (
    <section className="portfolio-wrap">
      <h1 className="portfolio-title">My Portfolio</h1>

      <article className="portfolio-card">
        <h2 className="portfolio-heading">My Portfolio</h2>

        <section className={`section-block ${focus === "home" ? "active" : ""}`}>
          <h3 className="section-title">Profile</h3>
          <p className="section-text">
            I am a Computer Engineering student interested in web development and modern
            technologies. I enjoy building user-friendly applications and learning through
            practical projects.
          </p>
        </section>

        <section className={`section-block ${focus === "skills" ? "active" : ""}`}>
          <h3 className="section-title">Skills</h3>
          <p className="section-text">
            Below are the tools and technologies I currently use and practice.
          </p>
          <ul className="plain-list">
            <li>HTML, CSS, JavaScript</li>
            <li>React.js and Next.js</li>
            <li>Node.js and Express</li>
            <li>TypeScript basics</li>
            <li>Python fundamentals</li>
          </ul>
        </section>

        <section className={`section-block ${focus === "achievements" ? "active" : ""}`}>
          <h3 className="section-title">Achievements</h3>
          <p className="section-text">
            Completed practical coursework and academic projects focused on full-stack
            development and system-level concepts.
          </p>
          <ul className="plain-list">
            <li>Completed Data Structures practical work</li>
            <li>Completed Operating Systems practical using VMware</li>
            <li>Built mini full-stack CRUD projects</li>
          </ul>
        </section>

        <section className={`section-block ${focus === "contact" ? "active" : ""}`}>
          <h3 className="section-title">Contact</h3>
          <p className="section-text">
            You can contact me for project collaboration, internship opportunities,
            or learning discussions.
          </p>
          <ul className="plain-list">
            <li>Email: hgangajdiya@gmail.com    </li>
            <li>LinkedIn: linkedin.com/in/Hrushikesh-Gangajdiya</li>
          </ul>
        </section>
      </article>
    </section>
  );
}
