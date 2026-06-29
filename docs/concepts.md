# What is AI Native?

> A primer. The goal of this page is to give you a durable mental model, not a list of links — the links live in the [README](../README.md).

## One-sentence definition

**AI Native** means designing a product, system, or organization so that AI — especially large language models — is a **core building block of the architecture**, not a feature added afterward.

## AI-Enabled vs. AI Native

The single most useful distinction:

| | **AI-Enabled** | **AI Native** |
|---|---|---|
| Role of AI | Bolted on top of an existing product | The product doesn't exist without it |
| Interaction | Buttons, forms, fixed flows | Intent-driven, natural language, generated UI |
| Logic | Deterministic code | Probabilistic reasoning at runtime |
| Failure | A bug to be fixed | Expected; designed-for with fallbacks |
| Example | A "Summarize" button in a doc editor | Cursor, Perplexity, Claude Code |

A useful analogy: in the mobile era there were *mobile-enabled* products (a website wrapped in an app shell) and *mobile-native* ones (Uber, Instagram — impossible without a smartphone's camera, GPS, and always-on connection). AI Native is to AI what mobile-native was to the phone.

## The core shifts

### 1. Intent-driven, not operation-driven
Users state *what* they want ("find the risky clauses in this contract") instead of performing each step themselves. The system owns understanding intent, planning steps, and calling tools.

### 2. Probabilistic thinking
Traditional software is deterministic: input A always yields output B. AI Native systems produce a *distribution* of outputs. So reliability is engineered in: evaluation suites, retries, confidence display, and human-in-the-loop fallback.

### 3. Model as runtime
Much of the logic no longer lives in hard-coded branches — it's delegated to the model's reasoning at runtime. Code becomes scaffolding: it provides tools, context, and constraints rather than spelling out every path.

### 4. Context engineering is a first-class citizen
What most determines quality is often not the model itself but *what you feed it*. Retrieval, memory, and tool results must be assembled into the context window deliberately. RAG, memory systems, and agent orchestration all live in this layer.

### 5. Agentic by default
Systems can plan, call tools, observe results, and iterate — not just answer a single prompt. This is the leap from "chatbot" to "agent."

## What it changes

- **Product shape** — from stacking features to an intent/conversation entry point.
- **Engineering practice** — writing prompts, designing evals, and managing context become as important as writing code.
- **Org & collaboration** — humans and AI agents work in a mixed loop; humans shift toward supervision, decisions, and edge cases.

## Common misconceptions

- **"AI Native just means we use an LLM somewhere."** No — that's AI-Enabled. Native means the architecture assumes the model.
- **"More model = better product."** Quality is usually gated by context and evaluation, not raw model capability.
- **"It's only about chatbots."** The most interesting AI Native products generate UI, take actions, and run multi-step workflows.

## See also

- [Architecture & patterns](patterns.md)
- [Glossary](glossary.md)
