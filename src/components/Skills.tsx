
"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="Technologies I work with"
          description="A broad engineering toolkit across frontend, backend, architecture, cloud and applied AI."
        />

        <div className="skills-grid">
          {portfolio.skills.map((group, index) => (
            <motion.article
              className="panel skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <h3>{group.title}</h3>

              <div className="tag-list">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
