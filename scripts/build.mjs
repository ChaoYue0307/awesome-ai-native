#!/usr/bin/env node
// Single source of truth → generated artifacts.
// Reads data/resources.json and writes:
//   - README.md            (English)
//   - README.zh-CN.md      (Simplified Chinese)
//   - assets/data.js       (embedded data for the website; works from file://)
//
// Usage: node scripts/build.mjs

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(await readFile(join(root, "data", "resources.json"), "utf8"));

const langSwitcher = (active) => {
  const en = active === "en" ? "**English**" : "[English](README.md)";
  const zh = active === "zh" ? "**简体中文**" : "[简体中文](README.zh-CN.md)";
  return `**🌐 Language / 语言:** ${en} · ${zh} · _[help translate →](CONTRIBUTING.md#translations)_`;
};

function comparisonTable(meta, zh) {
  const c = meta.comparison;
  const headers = zh ? c.headers_zh : c.headers;
  const rows = zh ? c.rows_zh : c.rows;
  const head = `| ${headers.join(" | ")} |`;
  const sep = `|${headers.map(() => "---").join("|")}|`;
  const body = rows.map((r) => `| ${r.map((cell, i) => (i === 0 ? `**${cell}**` : cell)).join(" | ")} |`).join("\n");
  return [head, sep, body].join("\n");
}

const anchorFor = (text) =>
  text.toLowerCase().replace(/[^\w\s一-鿿-]/g, "").trim().replace(/\s+/g, "-");

const groupName = (g, zh) => (zh && g.name_zh ? g.name_zh : g.name);

// Categories belonging to a group, in array order.
const catsInGroup = (gid) => data.categories.filter((c) => c.group === gid);

function toc(zh) {
  return data.meta.groups
    .map((g) => {
      const items = catsInGroup(g.id)
        .map((cat) => {
          const name = zh ? cat.name_zh : cat.name;
          return `  - [${cat.emoji} ${name}](#${anchorFor(`${cat.emoji} ${name}`)})`;
        })
        .join("\n");
      return `- **${groupName(g, zh)}**\n${items}`;
    })
    .join("\n");
}

function entryLine(e, zh) {
  const note = zh && e.note_zh ? e.note_zh : e.note;
  const author = e.author ? `${e.author.replace(/\.$/, "")}. ` : "";
  return `- **[${e.title}](${e.url})** — ${author}${note}`;
}

function categorySection(cat, zh) {
  const name = zh ? cat.name_zh : cat.name;
  const desc = zh && cat.description_zh ? cat.description_zh : cat.description;
  const entries = cat.entries.map((e) => entryLine(e, zh)).join("\n");
  return `### ${cat.emoji} ${name}\n\n${desc}\n\n${entries}\n`;
}

function renderSections(zh) {
  return data.meta.groups
    .map((g) => {
      const body = catsInGroup(g.id).map((c) => categorySection(c, zh)).join("\n");
      return `## ${groupName(g, zh)}\n\n${body}`;
    })
    .join("\n");
}

function buildReadme(zh) {
  const m = data.meta;
  const tagline = zh ? m.tagline_zh : m.tagline;
  const intro = zh ? m.intro_zh : m.intro;
  const concepts = zh
    ? "完整概念拆解见 **[docs/concepts.md](docs/concepts.md)**(英文)。"
    : "For the full conceptual breakdown, see **[docs/concepts.md](docs/concepts.md)**.";
  const whatHeading = zh ? "什么是 AI Native?" : "What is AI Native?";
  const contentsHeading = zh ? "目录" : "Contents";
  const analogy = zh
    ? "> 就像 Uber 和 Instagram 是*移动原生*(离开手机就不存在)而非*移动增强*,AI Native 产品离开模型就无法成立。"
    : "> The same way Uber and Instagram were *mobile-native* (impossible without a smartphone) rather than *mobile-enabled*, AI Native products are impossible without the model at their core.";
  const contribHeading = zh ? "参与贡献" : "Contributing";
  const contribBody = zh
    ? "让 awesome list 保持生命力的正是贡献。提 PR 前请先读 **[CONTRIBUTING.md](CONTRIBUTING.md)**。\n\n**所有内容由 [`data/resources.json`](data/resources.json) 生成** —— 编辑那个文件,然后运行 `node scripts/build.mjs`,不要手改本文件。"
    : "Contributions keep an awesome list alive. Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a PR.\n\n**All content is generated from [`data/resources.json`](data/resources.json)** — edit that file and run `node scripts/build.mjs`. Do not hand-edit this file.";
  const siteLine = zh
    ? "**🌐 在线网页:** 打开 [`index.html`](index.html) 或部署到 GitHub Pages。"
    : "**🌐 Website:** open [`index.html`](index.html) locally or deploy it to GitHub Pages.";
  const dataLine = m.dataset
    ? zh
      ? `**🤗 数据集:** 资源列表也发布为 [Hugging Face 数据集](${m.dataset})。`
      : `**🤗 Dataset:** also published as a [Hugging Face dataset](${m.dataset}).`
    : "";

  const sections = renderSections(zh);

  return `# ${m.title} [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> ${tagline}

${langSwitcher(zh ? "zh" : "en")}

${siteLine}
${dataLine ? "\n" + dataLine + "\n" : ""}
---

## ${whatHeading}

${intro}

${comparisonTable(m, zh)}

${analogy}

${concepts}

---

## ${contentsHeading}

${toc(zh)}

---

${sections}
---

## ${contribHeading}

${contribBody}

---

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE) — released under [CC0](LICENSE).

<sub>🤖 Generated from \`data/resources.json\` · do not edit by hand.</sub>
`;
}

// Write READMEs
await writeFile(join(root, "README.md"), buildReadme(false));
await writeFile(join(root, "README.zh-CN.md"), buildReadme(true));

// Write embedded site data (works without a server, i.e. from file://)
const dataJs = `// AUTO-GENERATED by scripts/build.mjs — do not edit by hand.
window.AAN_DATA = ${JSON.stringify(data, null, 2)};
`;
await writeFile(join(root, "assets", "data.js"), dataJs);

// ---- Hugging Face dataset artifacts ----
// Flatten resources into one row each, ordered by group then category.
const repoBlob = data.meta.repo.replace(/\/$/, "") + "/blob/main/";
const rows = [];
for (const g of data.meta.groups) {
  for (const c of data.categories.filter((x) => x.group === g.id)) {
    for (const e of c.entries) {
      rows.push({
        category: c.id,
        category_name: c.name,
        group: g.id,
        group_name: g.name,
        title: e.title,
        url: /^https?:/.test(e.url) ? e.url : repoBlob + e.url,
        author: e.author || "",
        note: e.note,
        note_zh: e.note_zh || "",
      });
    }
  }
}
const jsonl = rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
await writeFile(join(root, "data", "dataset.jsonl"), jsonl);

const count = rows.length;
const nCats = data.categories.length;
const nGroups = data.meta.groups.length;
const datasetCard = `---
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

A curated, structured dataset of **${count} resources** across **${nCats} categories** and **${nGroups} themes** for understanding and building **AI Native** products, systems, and teams — where large models are the foundation, not a feature.

This is the machine-readable companion to the [Awesome AI Native](${data.meta.repo}) list and its [website](https://chaoyue0307.github.io/awesome-ai-native/).

## Columns

| Field | Description |
|---|---|
| \`category\` | Category id (e.g. \`agents\`, \`eval\`) |
| \`category_name\` | Human-readable category name |
| \`group\` | Theme id grouping related categories |
| \`group_name\` | Human-readable theme (e.g. \`Building Blocks\`) |
| \`title\` | Resource title |
| \`url\` | Canonical link to the resource |
| \`author\` | Author or organization |
| \`note\` | One-line English description of why it matters |
| \`note_zh\` | One-line Simplified Chinese description (may be empty) |

## Usage

\`\`\`python
from datasets import load_dataset

ds = load_dataset("cy0307/awesome-ai-native", split="train")
print(ds[0])
\`\`\`

## Themes

${data.meta.groups.map((g) => `- **${g.name}** — ${catsInGroup(g.id).map((c) => c.name).join(", ")}`).join("\n")}

## Source & maintenance

Generated from [\`data/resources.json\`](${data.meta.repo}/blob/main/data/resources.json) in the source repo via \`node scripts/build.mjs\`. To suggest a resource, open a PR there.

## License

[CC0 1.0](${data.meta.repo}/blob/main/LICENSE) — public domain. Links point to third-party resources owned by their respective authors.
`;
await writeFile(join(root, "data", "DATASET_CARD.md"), datasetCard);

console.log(`✓ Generated README.md, README.zh-CN.md, assets/data.js, data/dataset.jsonl, data/DATASET_CARD.md`);
console.log(`  ${nCats} categories · ${count} resources`);
