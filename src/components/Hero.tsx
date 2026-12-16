
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-content">
        <p className="eyebrow">
          SOFTWARE ENGINEERING & TECHNOLOGY
        </p>

        <h1>
          Engineering
          <br />
          <span>Enterprise & AI</span>
          <br />
          Solutions.
        </h1>


        <h2 className="hero-role">
          Senior Software Engineer
          <span> | Solution Architect | AI Engineer</span>
        </h2>

        <p className="hero-description">
          {portfolio.introduction}
        </p>

        <div className="hero-actions">
          <Link href="#projects" className="primary-button">
            Explore Projects <ArrowUpRight size={18} />
          </Link>

          <Link href="#contact" className="secondary-button">
            Contact Me
          </Link>

          <a
            href="/resume.pdf"
            download="Hemant-Kumar-Resume.pdf"
            className="resume-button"
          >
            <span>Download Resume</span>
            <span>↓</span>
          </a>
        </div>

        <div className="social-links">
          <a
            href={portfolio.social.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href={portfolio.social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="glow-circle" />

        <p>PROFESSIONAL EXPERIENCE</p>

        <h2>{portfolio.experience}</h2>

        <p>Software Engineering Experience</p>

        <div className="hero-tags">
          <span>Frontend</span>
          <span>Backend</span>
          <span>Architecture</span>
          <span>AI Engineering</span>
        </div>
      </div>

      <a href="#about" className="scroll-link">
        <ArrowDown size={16} /> Explore Portfolio
      </a>
    </section>
  );
}
