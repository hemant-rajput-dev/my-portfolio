
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow hero-eyebrow">
            SENIOR FULL STACK ENGINEER
          </p>

          <h1 className="hero-title">
            Engineering <span>Enterprise</span> Software & AI Solutions.
          </h1>

          <p className="hero-description">
            Senior Full Stack Engineer and Software Consultant with
            10+ years of experience building scalable, cloud-native
            and AI-enabled enterprise platforms.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore Projects <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="button button-secondary">
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              download="Hemant-Kumar-Resume.pdf"
              className="button button-outline"
            >
              <Download size={17} />
              Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>

            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>

            <a href={`mailto:${portfolio.email}`}>
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="photo-frame">
            <Image
              src="/profile.jpg"
              alt="Hemant Kumar - Senior Full Stack Engineer"
              width={520}
              height={620}
              priority
              className="profile-photo"
            />
          </div>

          <div className="photo-caption">
            <span className="status-dot" />
            Engineering scalable digital experiences
          </div>
        </motion.div>
      </div>
    </section>
  );
}
