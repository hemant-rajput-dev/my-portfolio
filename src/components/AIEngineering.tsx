
"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Database,
  Workflow,
  ShieldCheck,
} from "lucide-react";

import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

const capabilities = [
  {
    icon: BrainCircuit,
    title: "LLM-powered applications",
    description:
      "Building application experiences around large language models and structured prompts.",
  },
  {
    icon: Database,
    title: "Retrieval-Augmented Generation",
    description:
      "Combining document retrieval, embeddings and vector search to ground generated responses.",
  },
  {
    icon: Workflow,
    title: "Agentic workflows",
    description:
      "Exploring tool calling, MCP integrations, orchestration and multi-step automation.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible integration",
    description:
      "Considering guardrails, fallback paths, context handling and predictable system behavior.",
  },
];

export default function AIEngineering() {
  return (
    <section className="section ai-section" id="ai">
      <div className="container">

        <SectionHeading
          eyebrow="Applied AI"
          title="AI Engineering & GenAI"
          description="Practical exploration of LLM applications, retrieval workflows and agentic automation."
        />

        <div className="ai-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="panel ai-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="ai-icon">
                  <Icon size={23} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="ai-stack">
          <p className="eyebrow">Technology Focus</p>

          <div className="ai-tags">
            {portfolio.ai.map((technology) => (
              <span className="ai-tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
