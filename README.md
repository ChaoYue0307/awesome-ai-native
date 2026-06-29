# Awesome AI Native [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated, **opinionated** collection of the best resources for understanding and building **AI Native** products, systems, and teams — where large models are the foundation, not a feature.

**🌐 Language / 语言:** **English** · [简体中文](README.zh-CN.md) · _[help translate →](CONTRIBUTING.md#translations)_

---

## What is "AI Native"?

**AI Native** describes products, systems, and organizations designed from the ground up around AI — especially large language models — as a **core building block** rather than a bolt-on feature.

The distinction that matters:

| | **AI-Enabled** | **AI Native** |
|---|---|---|
| Role of AI | Added on top of an existing product | The product doesn't exist without it |
| Interaction | Buttons, forms, fixed flows | Intent-driven, natural language, generated UI |
| Logic | Deterministic code | Probabilistic reasoning at runtime |
| Example | A "Summarize" button in a doc editor | Cursor, Perplexity, Claude Code |

> The same way Uber and Instagram were *mobile-native* (impossible without a smartphone) rather than *mobile-enabled* (a website in an app shell), AI Native products are impossible without the model at their core.

For the full conceptual breakdown, see **[docs/concepts.md](docs/concepts.md)**.

---

## Contents

- [📖 Foundations & Concepts](#-foundations--concepts)
- [🏗️ Architecture & Patterns](#️-architecture--patterns)
- [🤖 Agents](#-agents)
- [🧩 Context Engineering, RAG & Memory](#-context-engineering-rag--memory)
- [📊 Evaluation & Reliability](#-evaluation--reliability)
- [🛠️ Tools, Frameworks & SDKs](#️-tools-frameworks--sdks)
- [🚀 Product Teardowns](#-product-teardowns)
- [🎓 AI Native Development](#-ai-native-development)
- [📚 Papers & Deep Reads](#-papers--deep-reads)
- [🎙️ Talks, Podcasts & Newsletters](#️-talks-podcasts--newsletters)
- [Contributing](#contributing)

---

## 📖 Foundations & Concepts

The mental models. Start here if the term is new to you.

- **[What is AI Native? (this repo)](docs/concepts.md)** — Our own primer on the paradigm, the AI-Enabled vs. AI Native split, and the core shifts.
- **[Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)** — Andrej Karpathy. The foundational argument that neural nets are a new kind of software where data and weights replace hand-written logic.
- **[Software Is Changing (Again) — "Software 3.0"](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — Andrej Karpathy. LLMs as a new programmable layer; "the hottest new programming language is English."
- **[The economic case for AI-native](https://a16z.com/)** — a16z's ongoing writing on what changes when AI is the substrate. _(replace with a specific post when curating)_

> 💡 _Have a canonical "what is AI Native" essay you love? [Open a PR.](CONTRIBUTING.md)_

---

## 🏗️ Architecture & Patterns

How AI Native systems are actually structured. See **[docs/patterns.md](docs/patterns.md)** for the full pattern catalog.

- **Model as runtime** — moving logic out of hard-coded branches and into model reasoning, with code as scaffolding (tools, context, guardrails).
- **Probabilistic design** — designing for non-deterministic output: retries, fallbacks, confidence display, human-in-the-loop.
- **Intent-driven interfaces** — users express *what* they want; the system plans *how*.
- **[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)** — Anthropic. A clear taxonomy of agentic patterns (prompt chaining, routing, orchestrator-workers, evaluator-optimizer) and when to use each.

---

## 🤖 Agents

Systems that plan, call tools, observe results, and iterate.

- **[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)** — Anthropic. The best practical starting point; argues for simple, composable patterns over heavy frameworks.
- **[ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)** — Yao et al. The reason-act-observe loop underlying most agents.
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick et al. Models that teach themselves to call APIs.
- **[Model Context Protocol (MCP)](https://modelcontextprotocol.io/)** — Open standard for connecting models to tools and data sources.

---

## 🧩 Context Engineering, RAG & Memory

Often the real determinant of quality isn't the model — it's what you feed it.

- **[Retrieval-Augmented Generation (RAG)](https://arxiv.org/abs/2005.11401)** — Lewis et al. The original paper that pairs retrieval with generation.
- **Context engineering** — the discipline of assembling the right information (retrieval, memory, tool results) into the context window. A first-class skill in AI Native work.
- **[LlamaIndex](https://www.llamaindex.ai/)** — Data framework for connecting LLMs to your data.
- Memory systems — persistent, retrievable state across sessions so agents accumulate knowledge.

---

## 📊 Evaluation & Reliability

Because output is probabilistic, evaluation is not optional.

- **Evals** — treating model behavior like a test suite: datasets, graders, regression tracking.
- **LLM-as-judge** — using a model to score outputs, with its own caveats and biases.
- **[OpenAI Evals](https://github.com/openai/evals)** — A framework and registry for evaluating LLMs.

---

## 🛠️ Tools, Frameworks & SDKs

What you build with.

- **[Claude Code](https://www.claude.com/product/claude-code)** — Anthropic's agentic coding tool in the terminal/IDE/web.
- **[Cursor](https://cursor.com/)** — AI Native code editor.
- **[LangChain](https://www.langchain.com/)** — Framework for composing LLM applications.
- **[LlamaIndex](https://www.llamaindex.ai/)** — Data/RAG framework.
- **[Model Context Protocol](https://modelcontextprotocol.io/)** — Standard for tool/data connectivity.
- **[Anthropic API](https://docs.claude.com/)** · **[OpenAI API](https://platform.openai.com/docs)** — Core model APIs.

---

## 🚀 Product Teardowns

Real AI Native products, examined for what makes them native.

- **[Perplexity](https://www.perplexity.ai/)** — Answer engine; the product *is* retrieval + generation.
- **[Cursor](https://cursor.com/)** — Editor rebuilt around the model.
- **[v0](https://v0.app/)** — Generative UI from natural language.
- **[Claude Code](https://www.claude.com/product/claude-code)** — Agentic development in the terminal.

> 💡 _Teardowns are the most valuable and most under-supplied content here. Contributions especially welcome._

---

## 🎓 AI Native Development

Building software *the AI Native way* — prompts, evals, and context as first-class engineering artifacts.

- Spec-driven / intent-driven development workflows.
- Prompt engineering & context engineering as core skills.
- Agentic coding tools as part of the daily loop.
- Human-as-reviewer/supervisor of AI-generated work.

---

## 📚 Papers & Deep Reads

- **[Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)** — Wei et al.
- **[Self-Consistency](https://arxiv.org/abs/2203.11171)** — Wang et al.
- **[ReAct](https://arxiv.org/abs/2210.03629)** — Yao et al.
- **[RAG](https://arxiv.org/abs/2005.11401)** — Lewis et al.
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick et al.

---

## 🎙️ Talks, Podcasts & Newsletters

- **[Software 3.0 — Andrej Karpathy](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — talk.
- _Add your favorite AI Native podcasts and newsletters via PR._

---

## Contributing

Contributions are what keep an awesome list alive. Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a PR.

The bar for inclusion:
1. **It teaches something** about building or thinking in an AI Native way.
2. **It's accompanied by a one-line note** explaining *why* it's worth someone's time.
3. **It's not link-rot** — working, canonical source.

See also our **[glossary](docs/glossary.md)** of AI Native terms.

---

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE)

To the extent possible under law, the contributors have waived all copyright and related rights to this work. See [LICENSE](LICENSE).
