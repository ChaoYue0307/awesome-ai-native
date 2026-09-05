# Awesome AI Native [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated, opinionated collection of the best resources for understanding and building AI Native products, systems, and teams.

**🌐 Language / 语言:** **English** · [简体中文](README.zh-CN.md) · _[help translate →](CONTRIBUTING.md#translations)_

**🌐 Website:** open [`index.html`](index.html) locally or deploy it to GitHub Pages.

**🤗 Dataset:** also published as a [Hugging Face dataset](https://huggingface.co/datasets/cy0307/awesome-ai-native).

---

## What is AI Native?

**AI Native** describes products, systems, and organizations designed from the ground up around AI — especially large language models — as a **core building block** rather than a bolt-on feature.

|  | AI-Enabled | AI Native |
|---|---|---|
| **Role of AI** | Added on top of an existing product | The product doesn't exist without it |
| **Interaction** | Buttons, forms, fixed flows | Intent-driven, natural language, generated UI |
| **Logic** | Deterministic code | Probabilistic reasoning at runtime |
| **Failure** | A bug to be fixed | Expected; designed-for with fallbacks |
| **Example** | A “Summarize” button in a doc editor | Cursor, Perplexity, Claude Code |

> The same way Uber and Instagram were *mobile-native* (impossible without a smartphone) rather than *mobile-enabled*, AI Native products are impossible without the model at their core.

For the full conceptual breakdown, see **[docs/concepts.md](docs/concepts.md)**.

---

## Contents

- **Concepts & Theory**
  - [📖 Foundations & Concepts](#foundations-concepts)
  - [🏗️ Architecture & Patterns](#architecture-patterns)
- **Building Blocks**
  - [🤖 Agents](#agents)
  - [🧩 Context Engineering, RAG & Memory](#context-engineering-rag-memory)
  - [✍️ Prompting & Reasoning](#prompting-reasoning)
  - [🎨 AI UX & Interface Patterns](#ai-ux-interface-patterns)
- **Quality & Operations**
  - [📊 Evaluation & Reliability](#evaluation-reliability)
  - [🔭 Observability & LLMOps](#observability-llmops)
  - [🛡️ Safety, Security & Governance](#safety-security-governance)
- **Models & Tooling**
  - [🛠️ Tools, Frameworks & SDKs](#tools-frameworks-sdks)
  - [🧠 Models & APIs](#models-apis)
  - [🧬 Open Models & Fine-tuning](#open-models-fine-tuning)
  - [🎬 Multimodal & Creative AI](#multimodal-creative-ai)
- **Practice & Products**
  - [🎓 AI Native Development](#ai-native-development)
  - [🚀 AI Native Products](#ai-native-products)
- **Reference & Community**
  - [📚 Papers & Deep Reads](#papers-deep-reads)
  - [🧑‍🏫 Courses & Learning](#courses-learning)
  - [🎙️ Talks, Podcasts & Newsletters](#talks-podcasts-newsletters)

---

## Concepts & Theory

### 📖 Foundations & Concepts

The mental models. Start here if the term is new to you.

- **[What is AI Native? (this repo)](docs/concepts.md)** — This repo. Our own primer on the paradigm, the AI-Enabled vs. AI Native split, and the core shifts.
- **[Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)** — Andrej Karpathy. The foundational argument that neural nets are a new kind of software where data and weights replace hand-written logic.
- **[Software Is Changing (Again) — Software 3.0](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — Andrej Karpathy. LLMs as a new programmable layer; the hottest new programming language is English.
- **[[1hr Talk] Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g)** — Andrej Karpathy. The single best one-hour explainer of what an LLM is and how it behaves.
- **[Emerging Architectures for LLM Applications](https://a16z.com/emerging-architectures-for-llm-applications/)** — a16z. A widely-cited reference architecture for the LLM app stack (orchestration, retrieval, tools).
- **[The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)** — Rich Sutton. Why general methods that leverage compute beat hand-crafted knowledge — the intellectual backbone of the AI-native bet.
- **[Generative AI Exists Because of the Transformer](https://ig.ft.com/generative-ai/)** — Financial Times. A gorgeous visual explainer of how transformers actually work — the best non-technical intro.

### 🏗️ Architecture & Patterns

How AI Native systems are actually structured. See docs/patterns.md for the full catalog.

- **[Architecture & Patterns (this repo)](docs/patterns.md)** — This repo. Our catalog: model-as-runtime, probabilistic design, agent patterns, context patterns, reliability patterns.
- **[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)** — Anthropic. A clear taxonomy of agentic patterns (prompt chaining, routing, orchestrator-workers, evaluator-optimizer) and when to use each.
- **[LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)** — Lilian Weng. The reference deep-dive on agent architecture: planning, memory, and tool use.
- **[Agentic Design Patterns](https://www.deeplearning.ai/the-batch/how-agents-can-improve-llm-performance/)** — Andrew Ng / DeepLearning.AI. Four foundational agentic patterns: reflection, tool use, planning, and multi-agent collaboration.
- **[Patterns for Building LLM-based Systems & Products](https://eugeneyan.com/writing/llm-patterns/)** — Eugene Yan. A deeply practical field guide: evals, RAG, fine-tuning, caching, guardrails, and UX patterns.

## Building Blocks

### 🤖 Agents

Systems that plan, call tools, observe results, and iterate.

- **[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)** — Anthropic. The best practical starting point; argues for simple, composable patterns over heavy frameworks.
- **[ReAct: Synergizing Reasoning and Acting](https://arxiv.org/abs/2210.03629)** — Yao et al. The reason-act-observe loop underlying most agents.
- **[Reflexion](https://arxiv.org/abs/2303.11366)** — Shinn et al. Agents that improve by reflecting on past failures in natural language.
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick et al. Models that teach themselves when and how to call APIs.
- **[Generative Agents (Smallville)](https://arxiv.org/abs/2304.03442)** — Park et al. 25 agents with memory, planning, and reflection living in a simulated town — a landmark in agent believability.
- **[12-Factor Agents](https://github.com/humanlayer/12-factor-agents)** — HumanLayer. Principles for production-grade LLM agents — the “12-factor app” idea applied to agents.
- **[Model Context Protocol (MCP)](https://modelcontextprotocol.io/)** — Anthropic. Open standard for connecting models to tools and data sources — the USB-C of AI integrations.
- **[LangGraph](https://www.langchain.com/langgraph)** — LangChain. Low-level orchestration framework for stateful, multi-actor agent workflows as graphs.
- **[OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)** — OpenAI. Lightweight framework for multi-agent workflows with handoffs and guardrails.
- **[AutoGen](https://microsoft.github.io/autogen/)** — Microsoft. Framework for multi-agent conversation and orchestration.
- **[CrewAI](https://www.crewai.com/)** — CrewAI. Framework for orchestrating role-playing, collaborative agent crews.
- **[smolagents](https://github.com/huggingface/smolagents)** — Hugging Face. A minimal library for agents that think in code — tiny and readable.
- **[Pydantic AI](https://ai.pydantic.dev/)** — Pydantic. Type-safe agent framework from the Pydantic team; strong structured outputs.
- **[OpenHands](https://github.com/All-Hands-AI/OpenHands)** — All Hands AI. Open-source platform for AI software-engineering agents (formerly OpenDevin).
- **[SWE-bench](https://www.swebench.com/)** — Princeton & Stanford. The benchmark that measures whether coding agents can resolve real GitHub issues.

### 🧩 Context Engineering, RAG & Memory

Often the real determinant of quality isn't the model — it's what you feed it.

- **[Retrieval-Augmented Generation (RAG)](https://arxiv.org/abs/2005.11401)** — Lewis et al. The original paper pairing retrieval with generation.
- **[Lost in the Middle](https://arxiv.org/abs/2307.03172)** — Liu et al. Models ignore information buried in the middle of long contexts — essential reading for context design.
- **[Retrieval-Augmented Generation: A Survey](https://arxiv.org/abs/2312.10997)** — Gao et al. A comprehensive map of the RAG landscape, from naive to advanced and modular.
- **[Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)** — Anthropic. A simple technique that dramatically cuts retrieval failures — practical and benchmarked.
- **[MemGPT / Letta](https://www.letta.com/)** — Letta. Treating the context window like an OS manages memory — agents with long-term recall.
- **[LlamaIndex](https://www.llamaindex.ai/)** — LlamaIndex. Data framework for connecting LLMs to your data; strong RAG primitives.
- **[Chroma](https://www.trychroma.com/)** — Chroma. Open-source embedding database for building retrieval into apps.
- **[Weaviate](https://weaviate.io/)** — Weaviate. Open-source vector database with hybrid search and built-in modules.
- **[Qdrant](https://qdrant.tech/)** — Qdrant. High-performance vector database written in Rust.
- **[Pinecone Learn](https://www.pinecone.io/learn/)** — Pinecone. High-quality tutorials on embeddings, vector search, and RAG.

### ✍️ Prompting & Reasoning

Techniques for getting more out of the model.

- **[Prompt Engineering Guide](https://www.promptingguide.ai/)** — DAIR.AI. Comprehensive, well-organized reference for prompting techniques.
- **[Anthropic Prompt Engineering](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)** — Anthropic. Official, practical guidance for prompting Claude well.
- **[OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)** — OpenAI. Official tactics for prompting GPT models effectively.
- **[Prompt Engineering (post)](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/)** — Lilian Weng. A rigorous survey-style walkthrough of prompting methods and why they work.
- **[Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)** — Wei et al. Eliciting step-by-step reasoning dramatically improves complex tasks.
- **[Self-Consistency](https://arxiv.org/abs/2203.11171)** — Wang et al. Sample multiple reasoning paths and take a majority vote.
- **[Tree of Thoughts](https://arxiv.org/abs/2305.10601)** — Yao et al. Search over a tree of reasoning steps with lookahead and backtracking.
- **[The Prompt Report](https://arxiv.org/abs/2406.06608)** — Schulhoff et al. A systematic survey cataloguing 58+ prompting techniques.

### 🎨 AI UX & Interface Patterns

Designing for probabilistic, generative, intent-driven products.

- **[Shape of AI](https://www.shapeof.ai/)** — Emily Campbell. A pattern library of UX patterns for AI products — wayfinders, trust, governors, and more.
- **[NN/g: AI](https://www.nngroup.com/topic/ai/)** — Nielsen Norman Group. Research-grounded UX guidance for generative AI and chat interfaces.
- **[Generative UI (Vercel AI SDK)](https://sdk.vercel.ai/docs/ai-sdk-rsc/generative-ui-state)** — Vercel. How to stream model-generated React components as the interface itself.

## Quality & Operations

### 📊 Evaluation & Reliability

Because output is probabilistic, evaluation is not optional.

- **[Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/)** — Hamel Husain. The canonical case for evals and how to actually build them — start here.
- **[OpenAI Evals](https://github.com/openai/evals)** — OpenAI. A framework and open registry for evaluating LLMs and systems.
- **[Ragas](https://github.com/explodinggradients/ragas)** — Exploding Gradients. Metrics and tooling specifically for evaluating RAG pipelines.
- **[promptfoo](https://www.promptfoo.dev/)** — promptfoo. Open-source tool for testing and red-teaming prompts and LLM apps.
- **[DeepEval](https://github.com/confident-ai/deepeval)** — Confident AI. A pytest-like framework for unit-testing LLM outputs.
- **[Inspect](https://inspect.aisi.org.uk/)** — UK AI Safety Institute. A serious, open-source framework for evaluating LLMs, built for rigor.
- **[HELM](https://crfm.stanford.edu/helm/)** — Stanford CRFM. A holistic, transparent benchmark across many models and scenarios.
- **[LMSYS Chatbot Arena](https://lmarena.ai/)** — LMSYS. Crowdsourced, head-to-head model rankings via blind human preference votes.

### 🔭 Observability & LLMOps

Tracing, monitoring, and operating LLM systems in production.

- **[LangSmith](https://www.langchain.com/langsmith)** — LangChain. Tracing, evaluation, and monitoring for LLM apps — framework-agnostic.
- **[Langfuse](https://langfuse.com/)** — Langfuse. Open-source LLM engineering platform: tracing, evals, prompt management.
- **[Arize Phoenix](https://github.com/Arize-ai/phoenix)** — Arize AI. Open-source observability for LLM/agent apps with OpenTelemetry tracing.
- **[Helicone](https://www.helicone.ai/)** — Helicone. Drop-in observability and cost monitoring via a proxy.

### 🛡️ Safety, Security & Governance

Building responsibly: threats, alignment, and policy.

- **[OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)** — OWASP. The canonical security checklist for LLM apps — prompt injection, data leakage, and more.
- **[Prompt Injection (series)](https://simonwillison.net/series/prompt-injection/)** — Simon Willison. The definitive running coverage of prompt injection — the field's hardest unsolved security problem.
- **[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)** — NIST. A widely-referenced framework for managing AI risk across the lifecycle.
- **[AI Incident Database](https://incidentdatabase.ai/)** — Responsible AI Collaborative. A searchable record of real-world AI harms — learn from what has gone wrong.
- **[Core Views on AI Safety](https://www.anthropic.com/news/core-views-on-ai-safety)** — Anthropic. A clear articulation of why and how to take frontier-model safety seriously.

## Models & Tooling

### 🛠️ Tools, Frameworks & SDKs

What you build with.

- **[LangChain](https://www.langchain.com/)** — LangChain. The most widely-used framework for composing LLM applications.
- **[LlamaIndex](https://www.llamaindex.ai/)** — LlamaIndex. Data/RAG framework for grounding LLMs in your data.
- **[Vercel AI SDK](https://sdk.vercel.ai/)** — Vercel. TypeScript toolkit for building streaming AI UIs and agents.
- **[Semantic Kernel](https://github.com/microsoft/semantic-kernel)** — Microsoft. SDK for integrating LLMs into apps across C#, Python, and Java.
- **[DSPy](https://github.com/stanfordnlp/dspy)** — Stanford NLP. Program — don't prompt. Optimize LLM pipelines as compiled programs.
- **[Instructor](https://python.useinstructor.com/)** — Jason Liu. Structured outputs from LLMs via Pydantic — reliable JSON, every time.
- **[Outlines](https://github.com/dottxt-ai/outlines)** — dottxt. Guaranteed-structured generation via constrained decoding.
- **[LiteLLM](https://github.com/BerriAI/litellm)** — BerriAI. One OpenAI-compatible interface to 100+ model providers.
- **[Ollama](https://ollama.com/)** — Ollama. Run open-weight LLMs locally with a single command.
- **[Pydantic](https://docs.pydantic.dev/)** — Pydantic. The data-validation backbone behind reliable structured LLM I/O in Python.

### 🧠 Models & APIs

The engines underneath.

- **[Anthropic API (Claude)](https://docs.claude.com/)** — Anthropic. Docs for the Claude model family; strong at coding, agents, and long context.
- **[OpenAI API](https://platform.openai.com/docs)** — OpenAI. Docs for the GPT model family and tooling.
- **[Google Gemini API](https://ai.google.dev/)** — Google. Docs for the Gemini multimodal model family.
- **[DeepSeek](https://www.deepseek.com/)** — DeepSeek. Open, strong, and cheap reasoning models that reshaped cost expectations.
- **[Cohere](https://cohere.com/)** — Cohere. Enterprise-focused models with strong embeddings and reranking.
- **[Hugging Face](https://huggingface.co/)** — Hugging Face. The hub for open models, datasets, and the Transformers library.
- **[OpenRouter](https://openrouter.ai/)** — OpenRouter. One API and marketplace across many model providers.
- **[Replicate](https://replicate.com/)** — Replicate. Run and fine-tune open models via a simple API.
- **[Groq](https://groq.com/)** — Groq. Ultra-low-latency inference for open models.

### 🧬 Open Models & Fine-tuning

Owning your weights: open models and adapting them.

- **[Llama](https://www.llama.com/)** — Meta. The open-weight model family that catalyzed the local/open ecosystem.
- **[Mistral AI](https://mistral.ai/)** — Mistral. Efficient open-weight European models with strong performance-per-parameter.
- **[Unsloth](https://unsloth.ai/)** — Unsloth. Fine-tune open LLMs 2x faster with far less memory.
- **[TRL](https://github.com/huggingface/trl)** — Hugging Face. Train and align transformers with SFT, DPO, and RLHF.
- **[vLLM](https://github.com/vllm-project/vllm)** — vLLM. High-throughput, memory-efficient inference and serving engine.
- **[QLoRA](https://arxiv.org/abs/2305.14314)** — Dettmers et al. Fine-tune large models on a single GPU via 4-bit quantization — a democratizing result.

### 🎬 Multimodal & Creative AI

Beyond text: image, audio, music, and video generation.

- **[Midjourney](https://www.midjourney.com/)** — Midjourney. Best-in-class text-to-image generation with a distinctive aesthetic.
- **[ElevenLabs](https://elevenlabs.io/)** — ElevenLabs. State-of-the-art voice synthesis and cloning.
- **[Suno](https://suno.com/)** — Suno. Generate full songs — vocals and instruments — from a prompt.
- **[Runway](https://runwayml.com/)** — Runway. Generative video tools used in real film and creative production.

## Practice & Products

### 🎓 AI Native Development

Building software the AI Native way — prompts, evals, and context as first-class engineering artifacts.

- **[Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)** — Anthropic. How to actually work effectively with an agentic coding tool.
- **[Simon Willison's Weblog](https://simonwillison.net/)** — Simon Willison. The best running commentary on practical LLM application development.
- **[The Rise of the AI Engineer](https://www.latent.space/p/ai-engineer)** — swyx / Latent Space. The essay that named the AI Engineer role and its emerging discipline.
- **[What We Learned Building with LLMs (Part 1)](https://applied-llms.org/)** — Yan, Bornstein, Husain et al. Hard-won tactical, operational, and strategic lessons from shipping LLM products.
- **[Aider](https://aider.chat/)** — Paul Gauthier. AI pair programming in your terminal, with deep git integration.
- **[Continue](https://www.continue.dev/)** — Continue. Open-source AI code assistant you can fully customize.
- **[Cline](https://cline.bot/)** — Cline. An autonomous coding agent inside VS Code.

### 🚀 AI Native Products

Real products examined for what makes them native. Teardowns especially welcome.

- **[Perplexity](https://www.perplexity.ai/)** — Perplexity. Answer engine; the product is retrieval + generation.
- **[Cursor](https://cursor.com/)** — Anysphere. Code editor rebuilt around the model.
- **[Claude Code](https://www.claude.com/product/claude-code)** — Anthropic. Agentic development in the terminal, IDE, and web.
- **[v0](https://v0.app/)** — Vercel. Generative UI from natural language.
- **[bolt.new](https://bolt.new/)** — StackBlitz. Prompt-to-full-stack-app, running entirely in the browser.
- **[Lovable](https://lovable.dev/)** — Lovable. Build and ship apps by describing them in plain language.
- **[GitHub Copilot](https://github.com/features/copilot)** — GitHub. The product that mainstreamed AI pair-programming.
- **[Devin](https://www.cognition.ai/)** — Cognition. An autonomous software engineer agent.
- **[Harvey](https://www.harvey.ai/)** — Harvey. AI Native product for legal work — a vertical teardown candidate.
- **[Notion AI](https://www.notion.com/product/ai)** — Notion. AI woven through a productivity suite rather than bolted on a sidebar.
- **[Replit Agent](https://replit.com/)** — Replit. Build and deploy full apps from a prompt, entirely in the browser.
- **[Granola](https://www.granola.ai/)** — Granola. An AI notepad for meetings — a clean example of an AI-native productivity tool.

## Reference & Community

### 📚 Papers & Deep Reads

The research foundations.

- **[Attention Is All You Need](https://arxiv.org/abs/1706.03762)** — Vaswani et al. The Transformer — the architecture all of this is built on.
- **[Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)** — Kaplan et al. The empirical laws that justified scaling models up.
- **[Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165)** — Brown et al. Scale unlocks in-context learning; the moment LLMs became general-purpose.
- **[Training LMs to Follow Instructions (InstructGPT)](https://arxiv.org/abs/2203.02155)** — Ouyang et al. RLHF — how raw models became helpful assistants.
- **[Training Compute-Optimal LLMs (Chinchilla)](https://arxiv.org/abs/2203.15556)** — Hoffmann et al. Reframed how to trade off model size against training data.
- **[LoRA](https://arxiv.org/abs/2106.09685)** — Hu et al. Low-rank adaptation made fine-tuning cheap and modular.
- **[Constitutional AI](https://arxiv.org/abs/2212.08073)** — Bai et al. Aligning models with a set of principles instead of human labels for harmlessness.
- **[Direct Preference Optimization (DPO)](https://arxiv.org/abs/2305.18290)** — Rafailov et al. A simpler, RL-free path to preference alignment.
- **[Sparks of Artificial General Intelligence](https://arxiv.org/abs/2303.12712)** — Bubeck et al. An early, provocative analysis of GPT-4's surprising capabilities.
- **[The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)** — Meta. A detailed, open account of training a frontier-class open model.

### 🧑‍🏫 Courses & Learning

Structured paths to go deeper.

- **[DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/)** — DeepLearning.AI. Free, hands-on 1–2 hour courses on agents, RAG, evals, and more.
- **[Hugging Face Agents Course](https://huggingface.co/learn/agents-course)** — Hugging Face. Free end-to-end course on building and deploying AI agents.
- **[Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)** — Microsoft. A free, popular 21-lesson course covering the fundamentals.
- **[Anthropic Courses](https://github.com/anthropics/courses)** — Anthropic. Official notebooks on prompting, tool use, and building with Claude.
- **[LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/)** — Full Stack Deep Learning. A free, production-minded crash course on building LLM apps.
- **[Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html)** — Andrej Karpathy. Build an LLM from scratch, line by line — the best ground-up course.

### 🎙️ Talks, Podcasts & Newsletters

Stay current.

- **[AI Weekly](https://aiweekly.co/)** — AI Weekly. Tracks what AI experts read and share, then explains the models, agents, research, and policy that matter.
- **[Latent Space](https://www.latent.space/)** — swyx & Alessio. The podcast and newsletter of record for AI engineers.
- **[One Useful Thing](https://www.oneusefulthing.org/)** — Ethan Mollick. Grounded, accessible writing on actually using AI in work and life.
- **[Interconnects](https://www.interconnects.ai/)** — Nathan Lambert. Sharp analysis of model training, RLHF, and the open-model frontier.
- **[Dwarkesh Podcast](https://www.dwarkesh.com/)** — Dwarkesh Patel. Long-form, unusually deep interviews with AI researchers and thinkers.
- **[AI Snake Oil](https://www.aisnakeoil.com/)** — Narayanan & Kapoor. A needed counterweight: separating real AI capability from hype.
- **[AI Engineer](https://www.ai.engineer/)** — AI Engineer. The conference and community for the emerging AI Engineer discipline; talks are on YouTube.
- **[The Batch](https://www.deeplearning.ai/the-batch/)** — Andrew Ng / DeepLearning.AI. Weekly, accessible roundup of what matters in AI.
- **[Last Week in AI](https://lastweekin.ai/)** — Last Week in AI. A reliable weekly digest of the most important AI news and research.

---

## Contributing

Contributions keep an awesome list alive. Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a PR.

**All content is generated from [`data/resources.json`](data/resources.json)** — edit that file and run `node scripts/build.mjs`. Do not hand-edit this file.

---

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE) — released under [CC0](LICENSE).

<sub>🤖 Generated from `data/resources.json` · do not edit by hand.</sub>
