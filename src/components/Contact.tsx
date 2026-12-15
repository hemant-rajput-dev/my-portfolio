
import { Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section container">
      <div className="contact-card">
        <p className="eyebrow">GET IN TOUCH</p>

        <h2>
          Let's Build Something <span>Great.</span>
        </h2>

        <p>
          Open to professional opportunities, collaborations
          and interesting engineering challenges.
        </p>

        <a
          href={`mailto:${portfolio.email}`}
          className="primary-button"
        >
          <Mail size={18} />
          Email Me
        </a>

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
    </section>
  );
}
