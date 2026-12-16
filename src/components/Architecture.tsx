"use client";

import { motion } from "framer-motion";
import { Boxes, Network, Cloud, Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

const icons = [Boxes, Network, Cloud, Code2];

export default function Architecture() {
  return (
    <section className="section section-alt" id="architecture">
      <div className="container">
        <SectionHeading eyebrow="System thinking" title="Architecture & engineering practices" description="Designing systems with a focus on scalability, maintainability, security and operational reliability." />
        <div className="architecture-grid">
          {portfolio.architecture.map((item, index) => {
            const Icon = icons[index];
            return <motion.article className="panel architecture-card" key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <div className="icon-box"><Icon size={22} /></div><h3>{item.title}</h3><p>{item.description}</p>
            </motion.article>;
          })}
        </div>
      </div>
    </section>
  );
}
