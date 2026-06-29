# Architecture & Patterns

A catalog of recurring patterns in AI Native systems. Each entry: what it is, when to use it, and what to watch out for.

## Foundational patterns

### Model as runtime
Move logic out of hard-coded branches and into model reasoning. Code provides the scaffolding — tools, context, guardrails — while the model decides the path.
- **Use when:** the space of inputs is open-ended and writing exhaustive rules is infeasible.
- **Watch out:** non-determinism; you trade control for flexibility. Pin behavior with evals.

### Probabilistic design
Design the system assuming outputs vary. Build retries, fallbacks, confidence signals, and human-in-the-loop checkpoints.
- **Use when:** always, in production.
- **Watch out:** silent failure. Surface uncertainty instead of hiding it.

### Intent-driven interface
Let users express goals; the system plans and executes.
- **Use when:** the underlying task has many steps or tools.
- **Watch out:** discoverability — users may not know what's possible. Offer affordances and examples.

## Agent patterns

These follow Anthropic's [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) taxonomy.

### Prompt chaining
Decompose a task into a fixed sequence of LLM calls, each building on the last.
- **Use when:** the task cleanly splits into ordered subtasks.

### Routing
Classify input, then dispatch to a specialized prompt/tool.
- **Use when:** inputs fall into distinct categories needing different handling.

### Orchestrator–workers
A central LLM breaks work into subtasks and delegates to worker calls, then synthesizes.
- **Use when:** subtasks aren't known in advance and need dynamic decomposition.

### Evaluator–optimizer
One model generates, another critiques; loop until the critique passes.
- **Use when:** quality has clear criteria and iteration measurably helps.

### Autonomous agent
The model runs a reason → act → observe loop with tools until done.
- **Use when:** the path is open-ended and the environment gives feedback.
- **Watch out:** cost, runaway loops, and error compounding. Bound steps and add checkpoints.

> **Rule of thumb:** start with the simplest pattern that works. Reach for autonomy only when fixed workflows can't express the task.

## Context patterns

### Retrieval-Augmented Generation (RAG)
Retrieve relevant documents and inject them into the prompt before generating.
- **Watch out:** retrieval quality dominates. Bad chunks = bad answers, confidently.

### Memory
Persist and retrieve state across turns/sessions so the system accumulates knowledge.
- **Watch out:** stale or wrong memories poison future reasoning. Make memory verifiable and prunable.

### Context window management
Decide what to include, summarize, or drop as context grows.
- **Watch out:** "lost in the middle" — important content buried in a long context gets ignored.

## Reliability patterns

### Evals as a test suite
Datasets + graders + regression tracking for model behavior.

### LLM-as-judge
Use a model to grade outputs at scale.
- **Watch out:** position bias, verbosity bias, self-preference. Calibrate against human labels.

### Guardrails
Validate inputs/outputs against rules or classifiers before they reach users or tools.

## See also

- [Concepts](concepts.md)
- [Glossary](glossary.md)
