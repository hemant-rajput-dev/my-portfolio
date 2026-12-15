
import { portfolio } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <p className="eyebrow">TECHNICAL EXPERTISE</p>

      <h2 className="section-title">
        Technical <span>Expertise</span>
      </h2>

      <p className="section-description">
        A comprehensive technology stack covering frontend,
        backend, cloud-native engineering, software architecture
        and Generative AI.
      </p>

      <div className="skills-grid">
        {portfolio.skills.map((skill) => (
          <article className="glass-card" key={skill.category}>
            <h3>{skill.category}</h3>

            <div className="skill-tags">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
