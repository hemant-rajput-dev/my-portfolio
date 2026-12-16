
"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">

        <SectionHeading
          eyebrow="Career Journey"
          title="Professional experience"
          description="Progressively taking on broader engineering, delivery and technical leadership responsibilities."
        />

        <div className="experience-timeline">
          {portfolio.experienceItems.map((job, index) => (
            <motion.article
              className="experience-item"
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="experience-dot" />

              <div className="panel experience-card">

                <div className="experience-header">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="experience-company">
                      {job.company}
                    </p>
                  </div>

                  <span className="experience-date">
                    {job.period}
                  </span>
                </div>

                <ul className="experience-responsibilities">
                  {job.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>

              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
