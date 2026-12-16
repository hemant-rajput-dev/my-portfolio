
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something meaningful"
          description="For engineering leadership, solution architecture, full-stack development and AI-enabled product opportunities."
        />

        <motion.div
          className="panel contact-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-card-content">
            <div className="contact-icon">
              <Mail size={25} />
            </div>

            <div>
              <span className="contact-label">Email me at</span>
              <a
                href={`mailto:${portfolio.email}`}
                className="contact-email"
              >
                {portfolio.email}
              </a>
            </div>
          </div>

          <div className="contact-links">
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              LinkedIn <ArrowUpRight size={17} />
            </a>

            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              GitHub <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
