# Awesome AI Native [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> 一份**有观点**的精选资料集,帮助你理解和构建 **AI Native(AI 原生)** 的产品、系统与团队——在这里,大模型是地基,而不是点缀的功能。

**🌐 Language / 语言:** [English](README.md) · **简体中文** · _[帮助翻译 →](CONTRIBUTING.md#translations)_

---

## 什么是 "AI Native"?

**AI Native** 指的是从底层就把 AI(尤其是大语言模型)当作**核心构建模块**来设计的产品、系统与组织,而不是事后加上去的功能点缀。

关键区别:

| | **AI-Enabled(AI 增强)** | **AI Native(AI 原生)** |
|---|---|---|
| AI 的定位 | 在现有产品上叠加 | 没有它产品就不成立 |
| 交互 | 按钮、表单、固定流程 | 意图驱动、自然语言、生成式界面 |
| 逻辑 | 确定性代码 | 运行时的概率性推理 |
| 例子 | 文档里的"总结"按钮 | Cursor、Perplexity、Claude Code |

> 就像 Uber 和 Instagram 是*移动原生*(离开手机就不存在)而非*移动增强*(把网站套个 App 壳),AI Native 产品离开模型就无法成立。

完整概念拆解见 **[docs/concepts.md](docs/concepts.md)**(英文)。

---

## 目录

- [📖 基础与概念](#-基础与概念)
- [🏗️ 架构与模式](#️-架构与模式)
- [🤖 智能体 Agents](#-智能体-agents)
- [🧩 上下文工程、RAG 与记忆](#-上下文工程rag-与记忆)
- [📊 评估与可靠性](#-评估与可靠性)
- [🛠️ 工具、框架与 SDK](#️-工具框架与-sdk)
- [🚀 产品拆解](#-产品拆解)
- [🎓 AI Native 开发实践](#-ai-native-开发实践)
- [📚 论文与深读](#-论文与深读)
- [🎙️ 演讲、播客与简报](#️-演讲播客与简报)
- [参与贡献](#参与贡献)

---

## 📖 基础与概念

先建立心智模型。对这个词陌生的话从这里开始。

- **[什么是 AI Native(本仓库)](docs/concepts.md)** — 我们自己写的范式入门:AI-Enabled vs AI Native 的区别,以及几个核心转变。
- **[Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)** — Andrej Karpathy。神经网络是一种新软件:用数据和权重取代手写逻辑。
- **[Software 正在(再次)改变 — "Software 3.0"](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — Andrej Karpathy。"最热门的新编程语言是英语。"

---

## 🏗️ 架构与模式

AI Native 系统到底怎么搭。完整模式目录见 **[docs/patterns.md](docs/patterns.md)**(英文)。

- **模型即运行时** — 把逻辑从写死的分支挪进模型推理,代码退化为脚手架(工具、上下文、护栏)。
- **概率性设计** — 为非确定性输出做设计:重试、兜底、置信度展示、人类介入。
- **意图驱动界面** — 用户表达*想要什么*,系统规划*怎么做*。
- **[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)** — Anthropic。清晰的 Agent 模式分类法及适用场景。

---

## 🤖 智能体 Agents

能规划、调用工具、观察结果并迭代的系统。

- **[Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)** — Anthropic。最佳实践起点,主张用简单可组合的模式而非笨重框架。
- **[ReAct](https://arxiv.org/abs/2210.03629)** — Yao 等。多数 Agent 背后的"推理-行动-观察"循环。
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick 等。让模型自学调用 API。
- **[Model Context Protocol (MCP)](https://modelcontextprotocol.io/)** — 连接模型与工具/数据的开放标准。

---

## 🧩 上下文工程、RAG 与记忆

决定质量的往往不是模型本身,而是你喂给它什么。

- **[检索增强生成 (RAG)](https://arxiv.org/abs/2005.11401)** — Lewis 等。把检索与生成结合的奠基论文。
- **上下文工程** — 把对的信息(检索、记忆、工具结果)组装进上下文窗口的学问,AI Native 工作的一项核心技能。
- **[LlamaIndex](https://www.llamaindex.ai/)** — 连接 LLM 与数据的框架。

---

## 📊 评估与可靠性

因为输出是概率性的,评估不是可选项。

- **Evals** — 把模型行为当测试套件:数据集、打分器、回归追踪。
- **LLM-as-judge** — 用模型给输出打分,以及它自身的偏差与注意点。
- **[OpenAI Evals](https://github.com/openai/evals)** — 评估 LLM 的框架与注册表。

---

## 🛠️ 工具、框架与 SDK

- **[Claude Code](https://www.claude.com/product/claude-code)** — Anthropic 的终端/IDE/网页端 Agent 编码工具。
- **[Cursor](https://cursor.com/)** — AI Native 代码编辑器。
- **[LangChain](https://www.langchain.com/)** — 组合 LLM 应用的框架。
- **[LlamaIndex](https://www.llamaindex.ai/)** — 数据/RAG 框架。
- **[Model Context Protocol](https://modelcontextprotocol.io/)** — 工具/数据连接标准。

---

## 🚀 产品拆解

- **[Perplexity](https://www.perplexity.ai/)** — 答案引擎,产品本身*就是*检索 + 生成。
- **[Cursor](https://cursor.com/)** — 围绕模型重建的编辑器。
- **[v0](https://v0.app/)** — 从自然语言生成 UI。
- **[Claude Code](https://www.claude.com/product/claude-code)** — 终端里的 Agent 开发。

---

## 🎓 AI Native 开发实践

用 *AI Native 的方式* 做软件——把 prompt、eval、上下文当作一等工程产物。

- 规格驱动 / 意图驱动的开发流程。
- 把 prompt 工程与上下文工程当核心技能。
- 把 Agent 编码工具纳入日常循环。
- 人作为 AI 产出的审查者/监督者。

---

## 📚 论文与深读

- **[Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)** — Wei 等。
- **[Self-Consistency](https://arxiv.org/abs/2203.11171)** — Wang 等。
- **[ReAct](https://arxiv.org/abs/2210.03629)** — Yao 等。
- **[RAG](https://arxiv.org/abs/2005.11401)** — Lewis 等。
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick 等。

---

## 🎙️ 演讲、播客与简报

- **[Software 3.0 — Andrej Karpathy](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — 演讲。

---

## 参与贡献

让 awesome list 保持生命力的正是贡献。提 PR 前请先读 **[CONTRIBUTING.md](CONTRIBUTING.md)**。

收录门槛:
1. **它能教会人** 一些关于 AI Native 思考或构建的东西。
2. **附一句话** 说明*为什么*值得花时间。
3. **不是死链** — 可访问的权威来源。

术语见 **[glossary](docs/glossary.md)**。

---

## 许可

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE)

在法律允许范围内,贡献者已放弃本作品的全部著作权及相关权利。见 [LICENSE](LICENSE)。
