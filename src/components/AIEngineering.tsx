
const aiExpertise = [
  {
    title: "LLM Integration",
    description:
      "Building AI-enabled applications using OpenAI and Claude APIs.",
  },
  {
    title: "LangChain & RAG",
    description:
      "Building retrieval-augmented generation pipelines for enterprise knowledge discovery.",
  },
  {
    title: "MCP Integrations",
    description:
      "Connecting language models with internal APIs, databases and developer tools.",
  },
  {
    title: "Vector Search",
    description:
      "Using Pinecone and vector database concepts for semantic retrieval.",
  },
  {
    title: "Agentic Workflows",
    description:
      "Multi-agent orchestration, tool calling, context management and fallback guardrails.",
  },
  {
    title: "HuggingFace & Prompt Engineering",
    description:
      "Exploring model integrations and prompt engineering for AI applications.",
  },
];

export default function AIEngineering() {
  return (
    <section id="ai-engineering" className="section container">
      <p className="eyebrow">GENERATIVE AI & INTELLIGENT SYSTEMS</p>

      <h2 className="section-title">
        AI <span>Engineering</span>
      </h2>

      <p className="section-description">
        Exploring and building enterprise AI solutions using
        LLMs, retrieval pipelines, tool integrations and
        autonomous agent workflows.
      </p>

      <div className="skills-grid">
        {aiExpertise.map((item) => (
          <article className="glass-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
