
"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section className="section section-alt about-section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering with ownership and perspective"
          description="A blend of hands-on engineering, system thinking and collaborative technical leadership."
        />

        <div className="about-layout">
          <motion.div
            className="panel about-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3>Professional Summary</h3>

            <p>{portfolio.summary}</p>

            <p>
              I enjoy solving complex product and platform challenges:
              modernizing legacy systems, improving performance,
              designing reliable services and exploring practical
              applications of generative AI.
            </p>

            <div className="recognition">
              <span className="recognition-label">Recognition</span>
              <p>
                Extraordinary Award – twice (top 3%), along with
                multiple appreciation awards.
              </p>
            </div>
          </motion.div>

          <div className="about-stats">
            {portfolio.achievements.map((item, index) => (
              <motion.div
                className="about-stat-card"
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
