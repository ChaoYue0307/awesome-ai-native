---
license: cc0-1.0
language:
  - en
  - zh
pretty_name: Awesome AI Native
size_categories:
  - n<1K
tags:
  - ai-native
  - llm
  - agents
  - rag
  - awesome-list
  - curated
configs:
  - config_name: default
    data_files:
      - split: train
        path: resources.jsonl
---

# Awesome AI Native — Dataset

A curated, structured dataset of **137 resources** across **18 categories** and **6 themes** for understanding and building **AI Native** products, systems, and teams — where large models are the foundation, not a feature.

This is the machine-readable companion to the [Awesome AI Native](https://github.com/ChaoYue0307/awesome-ai-native) list and its [website](https://chaoyue0307.github.io/awesome-ai-native/).

## Columns

| Field | Description |
|---|---|
| `category` | Category id (e.g. `agents`, `eval`) |
| `category_name` | Human-readable category name |
| `group` | Theme id grouping related categories |
| `group_name` | Human-readable theme (e.g. `Building Blocks`) |
| `title` | Resource title |
| `url` | Canonical link to the resource |
| `author` | Author or organization |
| `note` | One-line English description of why it matters |
| `note_zh` | One-line Simplified Chinese description (may be empty) |

## Usage

```python
from datasets import load_dataset

ds = load_dataset("cy0307/awesome-ai-native", split="train")
print(ds[0])
```

## Themes

- **Concepts & Theory** — Foundations & Concepts, Architecture & Patterns
- **Building Blocks** — Agents, Context Engineering, RAG & Memory, Prompting & Reasoning, AI UX & Interface Patterns
- **Quality & Operations** — Evaluation & Reliability, Observability & LLMOps, Safety, Security & Governance
- **Models & Tooling** — Tools, Frameworks & SDKs, Models & APIs, Open Models & Fine-tuning, Multimodal & Creative AI
- **Practice & Products** — AI Native Development, AI Native Products
- **Reference & Community** — Papers & Deep Reads, Courses & Learning, Talks, Podcasts & Newsletters

## Source & maintenance

Generated from [`data/resources.json`](https://github.com/ChaoYue0307/awesome-ai-native/blob/main/data/resources.json) in the source repo via `node scripts/build.mjs`. To suggest a resource, open a PR there.

## License

[CC0 1.0](https://github.com/ChaoYue0307/awesome-ai-native/blob/main/LICENSE) — public domain. Links point to third-party resources owned by their respective authors.
