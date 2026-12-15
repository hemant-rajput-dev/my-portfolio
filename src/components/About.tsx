
import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="section container">
      <p className="eyebrow">ABOUT ME</p>

      <h2 className="section-title">
        About <span>Myself</span>
      </h2>

      <div className="about-card">
        <h3>
          Engineering scalable enterprise solutions.
        </h3>

        <p>{portfolio.about}</p>

        <div className="about-stats">
          <div>
            <strong>{portfolio.experience}</strong>
            <span>Experience</span>
          </div>

          <div>
            <strong>Full Stack</strong>
            <span>Engineering</span>
          </div>

          <div>
            <strong>AI & Cloud</strong>
            <span>Engineering</span>
          </div>
        </div>
      </div>

      <h3 className="achievement-heading">
        Career Highlights
      </h3>

      <div className="skills-grid">
        {portfolio.achievements.map((item) => (
          <article className="glass-card" key={item.label}>
            <h2 className="achievement-value">
              {item.value}
            </h2>
            <h3>{item.label}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
