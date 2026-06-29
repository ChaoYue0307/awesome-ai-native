# Contributing to Awesome AI Native

Thanks for helping build this list! Quality and curation matter more than volume.

## The bar for inclusion

Every entry must clear three checks:

1. **It teaches something** about thinking or building in an AI Native way.
2. **It has a one-line note** explaining *why* it's worth someone's time — not just a bare link.
3. **It's a working, canonical source** — no link rot, no SEO spam, no paywalled-with-no-value.

When in doubt, ask in an issue before opening a PR.

## How to add an entry

1. Fork the repo and create a branch.
2. Add your entry to the most relevant section in [`README.md`](README.md), keeping alphabetical or logical order within a list.
3. Use this format:

   ```markdown
   - **[Title](https://example.com)** — Author/Org. One sentence on why it matters.
   ```

4. If your resource introduces a new term, add it to [`docs/glossary.md`](docs/glossary.md).
5. Open a PR using the template. Explain *why* this belongs.

## Style guidelines

- Keep notes to **one sentence**. Be specific about the value.
- Prefer primary sources (original paper, official docs) over secondary coverage.
- No self-promotion without genuine, broad value to readers.
- Use `**bold**` for the linked title, em-dash `—` before the note.
- Avoid duplicates — search existing entries first.

## Translations

The default README is English ([`README.md`](README.md)). Translations live alongside it:

- `README.zh-CN.md` — Simplified Chinese
- `README.<lang>.md` — add your language (use a [BCP-47 / ISO code](https://en.wikipedia.org/wiki/IETF_language_tag))

To add a translation:

1. Copy `README.md` to `README.<lang>.md`.
2. Translate prose and section headings; **keep links and resource titles intact**.
3. Add your language to the **🌐 Language** switcher line at the top of *every* existing README.
4. Note: docs under `docs/` are English-first; translating them is welcome but optional.

## Removing or updating entries

Spotted dead links or outdated resources? PRs that *remove* cruft are as valuable as ones that add. The CI link-checker (see `.github/workflows/`) helps catch rot, but human judgment on relevance is irreplaceable.

## Code of conduct

Be kind, assume good faith, and keep discussion focused on the resources. Harassment or spam isn't tolerated.
