
import { portfolio } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <p className="eyebrow">CAREER JOURNEY</p>

      <h2 className="section-title">
        Professional <span>Experience</span>
      </h2>

      <div className="timeline">
        {portfolio.experiences.map((item) => (
          <article className="timeline-item" key={item.company}>
            <span className="timeline-dot" />

            <p className="muted">{item.duration}</p>

            <h3>{item.role}</h3>
            <h4>{item.company}</h4>

            <ul className="experience-list">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>
                  {responsibility}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
