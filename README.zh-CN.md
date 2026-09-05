# Awesome AI Native [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> 一份有观点的精选集,帮助你理解和构建 AI Native(AI 原生)的产品、系统与团队。

**🌐 Language / 语言:** [English](README.md) · **简体中文** · _[help translate →](CONTRIBUTING.md#translations)_

**🌐 在线网页:** 打开 [`index.html`](index.html) 或部署到 GitHub Pages。

**🤗 数据集:** 资源列表也发布为 [Hugging Face 数据集](https://huggingface.co/datasets/cy0307/awesome-ai-native)。

---

## 什么是 AI Native?

**AI Native** 指从底层就把 AI(尤其是大语言模型)当作**核心构建模块**来设计的产品、系统与组织,而不是事后加上去的功能点缀。

|  | AI-Enabled(AI 增强) | AI Native(AI 原生) |
|---|---|---|
| **AI 的定位** | 在现有产品上叠加 | 没有它产品就不成立 |
| **交互** | 按钮、表单、固定流程 | 意图驱动、自然语言、生成式界面 |
| **逻辑** | 确定性代码 | 运行时的概率性推理 |
| **失败** | 需要修复的 bug | 预期之内,用兜底来设计 |
| **例子** | 文档里的“总结”按钮 | Cursor、Perplexity、Claude Code |

> 就像 Uber 和 Instagram 是*移动原生*(离开手机就不存在)而非*移动增强*,AI Native 产品离开模型就无法成立。

完整概念拆解见 **[docs/concepts.md](docs/concepts.md)**(英文)。

---

## 目录

- **概念与理论**
  - [📖 基础与概念](#基础与概念)
  - [🏗️ 架构与模式](#架构与模式)
- **构建模块**
  - [🤖 智能体 Agents](#智能体-agents)
  - [🧩 上下文工程、RAG 与记忆](#上下文工程rag-与记忆)
  - [✍️ 提示与推理](#提示与推理)
  - [🎨 AI 体验与界面模式](#ai-体验与界面模式)
- **质量与运维**
  - [📊 评估与可靠性](#评估与可靠性)
  - [🔭 可观测性与 LLMOps](#可观测性与-llmops)
  - [🛡️ 安全与治理](#安全与治理)
- **模型与工具**
  - [🛠️ 工具、框架与 SDK](#工具框架与-sdk)
  - [🧠 模型与 API](#模型与-api)
  - [🧬 开源模型与微调](#开源模型与微调)
  - [🎬 多模态与创意 AI](#多模态与创意-ai)
- **实践与产品**
  - [🎓 AI Native 开发实践](#ai-native-开发实践)
  - [🚀 AI Native 产品](#ai-native-产品)
- **参考与社区**
  - [📚 论文与深读](#论文与深读)
  - [🧑‍🏫 课程与学习](#课程与学习)
  - [🎙️ 演讲、播客与简报](#演讲播客与简报)

---

## 概念与理论

### 📖 基础与概念

先建立心智模型。对这个词陌生的话从这里开始。

- **[What is AI Native? (this repo)](docs/concepts.md)** — This repo. 我们自己写的范式入门:AI-Enabled vs AI Native 的区别,以及几个核心转变。
- **[Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)** — Andrej Karpathy. 奠基性论述:神经网络是一种新软件,用数据和权重取代手写逻辑。
- **[Software Is Changing (Again) — Software 3.0](https://www.youtube.com/watch?v=LCEmiRjPEtQ)** — Andrej Karpathy. 把 LLM 看作新的可编程层;最热门的新编程语言是英语。
- **[[1hr Talk] Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g)** — Andrej Karpathy. 关于 LLM 是什么、如何表现的最佳一小时讲解。
- **[Emerging Architectures for LLM Applications](https://a16z.com/emerging-architectures-for-llm-applications/)** — a16z. 被广泛引用的 LLM 应用栈参考架构(编排、检索、工具)。
- **[The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)** — Rich Sutton. 为什么靠算力的通用方法终将胜过手工知识——AI 原生这一赌注的思想根基。
- **[Generative AI Exists Because of the Transformer](https://ig.ft.com/generative-ai/)** — Financial Times. 极其精美的可视化讲解,说明 Transformer 究竟如何工作——最好的非技术入门。

### 🏗️ 架构与模式

AI Native 系统到底怎么搭。完整目录见 docs/patterns.md。

- **[Architecture & Patterns (this repo)](docs/patterns.md)** — This repo. 我们的模式目录:模型即运行时、概率性设计、Agent 模式、上下文模式、可靠性模式。
- **[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)** — Anthropic. 清晰的 Agent 模式分类法(提示链、路由、编排者-工人、评估者-优化者)及适用场景。
- **[LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)** — Lilian Weng. 关于 Agent 架构的参考级深度文章:规划、记忆与工具使用。
- **[Agentic Design Patterns](https://www.deeplearning.ai/the-batch/how-agents-can-improve-llm-performance/)** — Andrew Ng / DeepLearning.AI. 四种基础 Agent 模式:反思、工具使用、规划、多智能体协作。
- **[Patterns for Building LLM-based Systems & Products](https://eugeneyan.com/writing/llm-patterns/)** — Eugene Yan. 极其务实的实战指南:评估、RAG、微调、缓存、护栏与 UX 模式。

## 构建模块

### 🤖 智能体 Agents

能规划、调用工具、观察结果并迭代的系统。

- **[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)** — Anthropic. 最佳实践起点,主张用简单可组合的模式而非笨重框架。
- **[ReAct: Synergizing Reasoning and Acting](https://arxiv.org/abs/2210.03629)** — Yao et al. 多数 Agent 背后的“推理-行动-观察”循环。
- **[Reflexion](https://arxiv.org/abs/2303.11366)** — Shinn et al. 通过用自然语言反思过往失败来自我改进的 Agent。
- **[Toolformer](https://arxiv.org/abs/2302.04761)** — Schick et al. 让模型自学何时、如何调用 API。
- **[Generative Agents (Smallville)](https://arxiv.org/abs/2304.03442)** — Park et al. 25 个具备记忆、规划与反思的 Agent 生活在模拟小镇——Agent 可信度的里程碑。
- **[12-Factor Agents](https://github.com/humanlayer/12-factor-agents)** — HumanLayer. 构建可上生产的 LLM Agent 的原则——把“12-factor app”思想用到 Agent 上。
- **[Model Context Protocol (MCP)](https://modelcontextprotocol.io/)** — Anthropic. 连接模型与工具/数据的开放标准——AI 集成的“USB-C”。
- **[LangGraph](https://www.langchain.com/langgraph)** — LangChain. 用于有状态、多角色 Agent 工作流的底层编排框架(以图建模)。
- **[OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)** — OpenAI. 用于多智能体工作流的轻量框架,支持交接与护栏。
- **[AutoGen](https://microsoft.github.io/autogen/)** — Microsoft. 面向多智能体对话与编排的框架。
- **[CrewAI](https://www.crewai.com/)** — CrewAI. 编排“角色扮演”协作 Agent 团队的框架。
- **[smolagents](https://github.com/huggingface/smolagents)** — Hugging Face. 构建“用代码思考”的 Agent 的极简库——小而易读。
- **[Pydantic AI](https://ai.pydantic.dev/)** — Pydantic. Pydantic 团队出品的类型安全 Agent 框架,结构化输出能力强。
- **[OpenHands](https://github.com/All-Hands-AI/OpenHands)** — All Hands AI. 面向 AI 软件工程 Agent 的开源平台(前身 OpenDevin)。
- **[SWE-bench](https://www.swebench.com/)** — Princeton & Stanford. 衡量编码 Agent 能否解决真实 GitHub issue 的基准。

### 🧩 上下文工程、RAG 与记忆

决定质量的往往不是模型本身,而是你喂给它什么。

- **[Retrieval-Augmented Generation (RAG)](https://arxiv.org/abs/2005.11401)** — Lewis et al. 把检索与生成结合的奠基论文。
- **[Lost in the Middle](https://arxiv.org/abs/2307.03172)** — Liu et al. 模型会忽略长上下文中间部分的信息——上下文设计的必读。
- **[Retrieval-Augmented Generation: A Survey](https://arxiv.org/abs/2312.10997)** — Gao et al. RAG 全景综述,从朴素到进阶再到模块化。
- **[Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)** — Anthropic. 一个能大幅降低检索失败率的简单技术——务实且有基准。
- **[MemGPT / Letta](https://www.letta.com/)** — Letta. 把上下文窗口当作操作系统管理内存——具备长期记忆的 Agent。
- **[LlamaIndex](https://www.llamaindex.ai/)** — LlamaIndex. 连接 LLM 与你的数据的框架,RAG 原语强大。
- **[Chroma](https://www.trychroma.com/)** — Chroma. 开源向量数据库,把检索能力嵌入应用。
- **[Weaviate](https://weaviate.io/)** — Weaviate. 支持混合检索与内置模块的开源向量数据库。
- **[Qdrant](https://qdrant.tech/)** — Qdrant. 用 Rust 编写的高性能向量数据库。
- **[Pinecone Learn](https://www.pinecone.io/learn/)** — Pinecone. 关于嵌入、向量检索与 RAG 的高质量教程。

### ✍️ 提示与推理

把模型潜力榨出来的技巧。

- **[Prompt Engineering Guide](https://www.promptingguide.ai/)** — DAIR.AI. 全面、条理清晰的提示技巧参考。
- **[Anthropic Prompt Engineering](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)** — Anthropic. 官方的、务实的 Claude 提示指南。
- **[OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)** — OpenAI. 高效提示 GPT 模型的官方策略。
- **[Prompt Engineering (post)](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/)** — Lilian Weng. 严谨的综述式梳理:各种提示方法及其奏效原因。
- **[Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)** — Wei et al. 引导逐步推理可显著提升复杂任务表现。
- **[Self-Consistency](https://arxiv.org/abs/2203.11171)** — Wang et al. 采样多条推理路径再多数表决。
- **[Tree of Thoughts](https://arxiv.org/abs/2305.10601)** — Yao et al. 在推理步骤树上做带前瞻与回溯的搜索。
- **[The Prompt Report](https://arxiv.org/abs/2406.06608)** — Schulhoff et al. 系统性综述,梳理 58 余种提示技巧。

### 🎨 AI 体验与界面模式

为概率性、生成式、意图驱动的产品做设计。

- **[Shape of AI](https://www.shapeof.ai/)** — Emily Campbell. 面向 AI 产品的 UX 模式库——引导、信任、约束等模式。
- **[NN/g: AI](https://www.nngroup.com/topic/ai/)** — Nielsen Norman Group. 基于研究的生成式 AI 与对话界面 UX 指南。
- **[Generative UI (Vercel AI SDK)](https://sdk.vercel.ai/docs/ai-sdk-rsc/generative-ui-state)** — Vercel. 如何把模型生成的 React 组件作为界面本身进行流式渲染。

## 质量与运维

### 📊 评估与可靠性

因为输出是概率性的,评估不是可选项。

- **[Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/)** — Hamel Husain. 关于为什么以及怎么真正做 evals 的权威文章——从这里开始。
- **[OpenAI Evals](https://github.com/openai/evals)** — OpenAI. 评估 LLM 与系统的框架及开放注册表。
- **[Ragas](https://github.com/explodinggradients/ragas)** — Exploding Gradients. 专门评估 RAG 流水线的指标与工具。
- **[promptfoo](https://www.promptfoo.dev/)** — promptfoo. 测试与红队评估 prompt 和 LLM 应用的开源工具。
- **[DeepEval](https://github.com/confident-ai/deepeval)** — Confident AI. 类 pytest 的框架,用来对 LLM 输出做单元测试。
- **[Inspect](https://inspect.aisi.org.uk/)** — UK AI Safety Institute. 严谨、开源的 LLM 评估框架,为可靠性而生。
- **[HELM](https://crfm.stanford.edu/helm/)** — Stanford CRFM. 覆盖众多模型与场景的整体、透明基准。
- **[LMSYS Chatbot Arena](https://lmarena.ai/)** — LMSYS. 通过盲测人类偏好投票得到的众包模型对战排行。

### 🔭 可观测性与 LLMOps

在生产中追踪、监控并运维 LLM 系统。

- **[LangSmith](https://www.langchain.com/langsmith)** — LangChain. 面向 LLM 应用的追踪、评估与监控,框架无关。
- **[Langfuse](https://langfuse.com/)** — Langfuse. 开源 LLM 工程平台:追踪、评估、提示管理。
- **[Arize Phoenix](https://github.com/Arize-ai/phoenix)** — Arize AI. 面向 LLM/Agent 应用的开源可观测性,支持 OpenTelemetry 追踪。
- **[Helicone](https://www.helicone.ai/)** — Helicone. 通过代理即插即用的可观测性与成本监控。

### 🛡️ 安全与治理

负责任地构建:威胁、对齐与政策。

- **[OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)** — OWASP. LLM 应用的权威安全清单——提示注入、数据泄露等。
- **[Prompt Injection (series)](https://simonwillison.net/series/prompt-injection/)** — Simon Willison. 关于提示注入最权威的持续报道——该领域最棘手的未解安全难题。
- **[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)** — NIST. 被广泛引用的全生命周期 AI 风险管理框架。
- **[AI Incident Database](https://incidentdatabase.ai/)** — Responsible AI Collaborative. 可检索的真实 AI 事故记录——从已发生的失败中学习。
- **[Core Views on AI Safety](https://www.anthropic.com/news/core-views-on-ai-safety)** — Anthropic. 清晰阐述为何以及如何认真对待前沿模型安全。

## 模型与工具

### 🛠️ 工具、框架与 SDK

你用来构建的东西。

- **[LangChain](https://www.langchain.com/)** — LangChain. 使用最广的 LLM 应用组合框架。
- **[LlamaIndex](https://www.llamaindex.ai/)** — LlamaIndex. 把 LLM 接到你数据上的数据/RAG 框架。
- **[Vercel AI SDK](https://sdk.vercel.ai/)** — Vercel. 构建流式 AI 界面与 Agent 的 TypeScript 工具包。
- **[Semantic Kernel](https://github.com/microsoft/semantic-kernel)** — Microsoft. 把 LLM 集成进应用的 SDK,支持 C#、Python、Java。
- **[DSPy](https://github.com/stanfordnlp/dspy)** — Stanford NLP. 用编程而非手写 prompt:把 LLM 流水线当作可编译程序来优化。
- **[Instructor](https://python.useinstructor.com/)** — Jason Liu. 用 Pydantic 从 LLM 拿结构化输出——稳定的 JSON。
- **[Outlines](https://github.com/dottxt-ai/outlines)** — dottxt. 通过受限解码实现保证结构化的生成。
- **[LiteLLM](https://github.com/BerriAI/litellm)** — BerriAI. 用一套 OpenAI 兼容接口调用 100+ 模型厂商。
- **[Ollama](https://ollama.com/)** — Ollama. 一条命令在本地运行开源权重 LLM。
- **[Pydantic](https://docs.pydantic.dev/)** — Pydantic. 支撑 Python 中可靠结构化 LLM 输入输出的数据校验基石。

### 🧠 模型与 API

底层的引擎。

- **[Anthropic API (Claude)](https://docs.claude.com/)** — Anthropic. Claude 模型族文档;擅长编码、Agent 与长上下文。
- **[OpenAI API](https://platform.openai.com/docs)** — OpenAI. GPT 模型族与工具文档。
- **[Google Gemini API](https://ai.google.dev/)** — Google. Gemini 多模态模型族文档。
- **[DeepSeek](https://www.deepseek.com/)** — DeepSeek. 开放、强大且低价的推理模型,重塑了成本预期。
- **[Cohere](https://cohere.com/)** — Cohere. 面向企业的模型,嵌入与重排能力强。
- **[Hugging Face](https://huggingface.co/)** — Hugging Face. 开源模型、数据集与 Transformers 库的中心。
- **[OpenRouter](https://openrouter.ai/)** — OpenRouter. 横跨众多厂商的统一 API 与市场。
- **[Replicate](https://replicate.com/)** — Replicate. 通过简单 API 运行并微调开源模型。
- **[Groq](https://groq.com/)** — Groq. 面向开源模型的超低延迟推理。

### 🧬 开源模型与微调

掌握自己的权重:开源模型与微调。

- **[Llama](https://www.llama.com/)** — Meta. 催化本地/开源生态的开源权重模型族。
- **[Mistral AI](https://mistral.ai/)** — Mistral. 高效的欧洲开源权重模型,单位参数性能强。
- **[Unsloth](https://unsloth.ai/)** — Unsloth. 以 2 倍速度、远更低显存微调开源 LLM。
- **[TRL](https://github.com/huggingface/trl)** — Hugging Face. 用 SFT、DPO、RLHF 训练并对齐 transformer。
- **[vLLM](https://github.com/vllm-project/vllm)** — vLLM. 高吞吐、省显存的推理与服务引擎。
- **[QLoRA](https://arxiv.org/abs/2305.14314)** — Dettmers et al. 通过 4-bit 量化在单张 GPU 上微调大模型——具普惠意义的成果。

### 🎬 多模态与创意 AI

超越文本:图像、音频、音乐与视频生成。

- **[Midjourney](https://www.midjourney.com/)** — Midjourney. 一流的文生图,风格独特。
- **[ElevenLabs](https://elevenlabs.io/)** — ElevenLabs. 顶尖的语音合成与声音克隆。
- **[Suno](https://suno.com/)** — Suno. 从一句话生成完整歌曲——人声与乐器俱全。
- **[Runway](https://runwayml.com/)** — Runway. 用于真实影视与创意制作的生成式视频工具。

## 实践与产品

### 🎓 AI Native 开发实践

用 AI Native 的方式做软件——把 prompt、eval、上下文当作一等工程产物。

- **[Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)** — Anthropic. 如何高效使用 Agent 编码工具的实战经验。
- **[Simon Willison's Weblog](https://simonwillison.net/)** — Simon Willison. 关于 LLM 应用实战开发的最佳持续评论。
- **[The Rise of the AI Engineer](https://www.latent.space/p/ai-engineer)** — swyx / Latent Space. 为“AI 工程师”这一角色命名并定义其新兴学科的文章。
- **[What We Learned Building with LLMs (Part 1)](https://applied-llms.org/)** — Yan, Bornstein, Husain et al. 把 LLM 产品做出来过程中得来的战术、运营与战略经验。
- **[Aider](https://aider.chat/)** — Paul Gauthier. 终端里的 AI 结对编程,深度集成 git。
- **[Continue](https://www.continue.dev/)** — Continue. 可完全自定义的开源 AI 编码助手。
- **[Cline](https://cline.bot/)** — Cline. VS Code 内的自主编码 Agent。

### 🚀 AI Native 产品

真实产品,看它们“原生”在哪。尤其欢迎拆解。

- **[Perplexity](https://www.perplexity.ai/)** — Perplexity. 答案引擎;产品本身就是检索 + 生成。
- **[Cursor](https://cursor.com/)** — Anysphere. 围绕模型重建的代码编辑器。
- **[Claude Code](https://www.claude.com/product/claude-code)** — Anthropic. 终端、IDE 与网页端的 Agent 开发。
- **[v0](https://v0.app/)** — Vercel. 从自然语言生成 UI。
- **[bolt.new](https://bolt.new/)** — StackBlitz. 从一句话到全栈应用,完全在浏览器里运行。
- **[Lovable](https://lovable.dev/)** — Lovable. 用自然语言描述就能构建并上线应用。
- **[GitHub Copilot](https://github.com/features/copilot)** — GitHub. 让 AI 结对编程走向主流的产品。
- **[Devin](https://www.cognition.ai/)** — Cognition. 自主软件工程师 Agent。
- **[Harvey](https://www.harvey.ai/)** — Harvey. 面向法律工作的 AI Native 产品——垂直拆解候选。
- **[Notion AI](https://www.notion.com/product/ai)** — Notion. 把 AI 织进整个生产力套件,而非塞进侧边栏。
- **[Replit Agent](https://replit.com/)** — Replit. 在浏览器里从一句话构建并部署完整应用。
- **[Granola](https://www.granola.ai/)** — Granola. 面向会议的 AI 笔记本——AI 原生生产力工具的清爽范例。

## 参考与社区

### 📚 论文与深读

研究根基。

- **[Attention Is All You Need](https://arxiv.org/abs/1706.03762)** — Vaswani et al. Transformer——这一切的底层架构。
- **[Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)** — Kaplan et al. 为“把模型做大”提供依据的经验规律。
- **[Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165)** — Brown et al. 规模解锁了上下文内学习;LLM 成为通用工具的时刻。
- **[Training LMs to Follow Instructions (InstructGPT)](https://arxiv.org/abs/2203.02155)** — Ouyang et al. RLHF——原始模型如何变成有用的助手。
- **[Training Compute-Optimal LLMs (Chinchilla)](https://arxiv.org/abs/2203.15556)** — Hoffmann et al. 重新界定了模型大小与训练数据之间的取舍。
- **[LoRA](https://arxiv.org/abs/2106.09685)** — Hu et al. 低秩适配让微调变得廉价且模块化。
- **[Constitutional AI](https://arxiv.org/abs/2212.08073)** — Bai et al. 用一套原则而非人工标注来对齐模型的无害性。
- **[Direct Preference Optimization (DPO)](https://arxiv.org/abs/2305.18290)** — Rafailov et al. 更简单、无需 RL 的偏好对齐方法。
- **[Sparks of Artificial General Intelligence](https://arxiv.org/abs/2303.12712)** — Bubeck et al. 对 GPT-4 惊人能力的早期、引发争议的分析。
- **[The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)** — Meta. 训练前沿级开源模型的详尽、开放报告。

### 🧑‍🏫 课程与学习

更系统地深入的路径。

- **[DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/)** — DeepLearning.AI. 免费、动手的 1–2 小时课程,涵盖 Agent、RAG、评估等。
- **[Hugging Face Agents Course](https://huggingface.co/learn/agents-course)** — Hugging Face. 免费的端到端课程,讲如何构建并部署 AI Agent。
- **[Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)** — Microsoft. 免费、热门的 21 课课程,覆盖基础知识。
- **[Anthropic Courses](https://github.com/anthropics/courses)** — Anthropic. 官方 notebook,讲提示、工具使用与用 Claude 构建。
- **[LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/)** — Full Stack Deep Learning. 免费、面向生产的 LLM 应用速成课。
- **[Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html)** — Andrej Karpathy. 从零、逐行构建一个 LLM——最好的打地基课程。

### 🎙️ 演讲、播客与简报

保持更新。

- **[AI Weekly](https://aiweekly.co/)** — AI Weekly. 追踪 AI 专家正在阅读和分享的内容，并解读重要的模型、智能体、研究与政策。
- **[Latent Space](https://www.latent.space/)** — swyx & Alessio. AI 工程师的标杆播客与简报。
- **[One Useful Thing](https://www.oneusefulthing.org/)** — Ethan Mollick. 踏实、易懂地讲如何在工作与生活中真正用 AI。
- **[Interconnects](https://www.interconnects.ai/)** — Nathan Lambert. 对模型训练、RLHF 与开源模型前沿的犀利分析。
- **[Dwarkesh Podcast](https://www.dwarkesh.com/)** — Dwarkesh Patel. 与 AI 研究者和思想者的长篇深度访谈。
- **[AI Snake Oil](https://www.aisnakeoil.com/)** — Narayanan & Kapoor. 必要的对冲:把真实的 AI 能力与炒作区分开。
- **[AI Engineer](https://www.ai.engineer/)** — AI Engineer. 面向新兴“AI 工程师”学科的大会与社区,演讲在 YouTube 上。
- **[The Batch](https://www.deeplearning.ai/the-batch/)** — Andrew Ng / DeepLearning.AI. 每周一期、通俗易懂的 AI 要闻梳理。
- **[Last Week in AI](https://lastweekin.ai/)** — Last Week in AI. 可靠的每周一期 AI 要闻与研究摘要。

---

## 参与贡献

让 awesome list 保持生命力的正是贡献。提 PR 前请先读 **[CONTRIBUTING.md](CONTRIBUTING.md)**。

**所有内容由 [`data/resources.json`](data/resources.json) 生成** —— 编辑那个文件,然后运行 `node scripts/build.mjs`,不要手改本文件。

---

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE) — released under [CC0](LICENSE).

<sub>🤖 Generated from `data/resources.json` · do not edit by hand.</sub>
