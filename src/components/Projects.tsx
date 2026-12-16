
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects & platform experience"
          description="A selection of enterprise platforms and engineering initiatives from my professional journey."
        />

        <div className="projects-grid">
          {portfolio.projects.map((project, index) => (
            <motion.article
              className="panel project-card"
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="project-topline">
                <span className="project-type">{project.type}</span>
                <span className="project-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-highlights">
                <h4>Key Highlights</h4>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                <h4>Technology Stack</h4>
                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span className="project-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
