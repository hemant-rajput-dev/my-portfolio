
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <p className="eyebrow">SELECTED ENGINEERING WORK</p>

      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {portfolio.projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.category}</span>
              <span>{project.number}</span>
            </div>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <h4>Technologies</h4>

            <div className="skill-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <h4>Key Contributions</h4>

            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
