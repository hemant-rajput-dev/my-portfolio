
const topics = [
  "Enterprise SaaS Architecture",
  "Multi-Tenant Architecture",
  "Microservices Architecture",
  "High Level Design (HLD)",
  "Low Level Design (LLD)",
  "REST & GraphQL API Design",
  "Cloud-Native Architecture",
  "Scalability & Performance Tuning",
  "SOLID Principles & Design Patterns",
  "Authentication & Authorization",
];

export default function Architecture() {
  return (
    <section id="architecture" className="section container">
      <p className="eyebrow">ENGINEERING & ARCHITECTURE</p>

      <h2 className="section-title">
        Architecture & <span>System Design</span>
      </h2>

      <div className="architecture-grid">
        {topics.map((topic, index) => (
          <article className="architecture-item" key={topic}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{topic}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
