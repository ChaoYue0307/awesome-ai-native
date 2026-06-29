# Contributing to Awesome AI Native

Thanks for helping build this list! Quality and curation matter more than volume.

## ⚙️ How this repo works

This project has a **single source of truth**: [`data/resources.json`](data/resources.json).

Everything else is **generated** from it:

- `README.md` (English)
- `README.zh-CN.md` (Simplified Chinese)
- `assets/data.js` (the data the website renders)

**Never hand-edit the READMEs or `assets/data.js`** — your change would be overwritten. Edit the JSON, then regenerate:

```bash
node scripts/build.mjs
```

(Node 18+ required, no dependencies.)

## The bar for inclusion

Every entry must clear three checks:

1. **It teaches something** about thinking or building in an AI Native way.
2. **It has a one-line note** explaining *why* it's worth someone's time.
3. **It's a working, canonical source** — no link rot, no SEO spam.

## How to add an entry

1. Fork and create a branch.
2. Open [`data/resources.json`](data/resources.json) and find the right category.
3. Add an entry object to that category's `entries` array:

   ```json
   {
     "title": "Resource Title",
     "url": "https://example.com",
     "author": "Author or Org",
     "note": "One sentence on why it matters.",
     "note_zh": "(optional) 中文一句话点评。"
   }
   ```

4. Run `node scripts/build.mjs` to regenerate the READMEs and site data.
5. Commit **all** changed files (JSON + generated output) and open a PR.

### Adding a whole category

Add a new object to the `categories` array with `id`, `emoji`, `name`, `name_zh`, `description`, `description_zh`, and `entries`. The `id` becomes the website anchor — keep it short and kebab-case.

## Style guidelines

- Keep notes to **one sentence**. Be specific about the value.
- Prefer primary sources (original paper, official docs) over secondary coverage.
- No self-promotion without genuine, broad value to readers.
- Avoid duplicates — search the JSON first.
- `note_zh` is optional; when absent, the Chinese README and site fall back to English.

## Translations

The default language is English. Each entry can carry a `note_zh`; categories carry `name_zh` / `description_zh`. To add **a new language** (e.g. Japanese):

1. Add `note_ja` / `name_ja` / `description_ja` fields in `data/resources.json`.
2. Extend `scripts/build.mjs` to emit `README.ja.md` from those fields (copy the `buildReadme` path).
3. Add the language to the **🌐 Language** switcher and to the website's `I18N` map in `assets/app.js`.

Open an issue first if you want to add a language — we'll help wire up the generator.

## The website

`index.html` + `assets/` is a zero-dependency static site. Preview it locally:

```bash
# any static server works; or just open index.html directly
python3 -m http.server 8000   # then visit http://localhost:8000
```

It's deployed automatically to GitHub Pages on push to `main` (see `.github/workflows/pages.yml`).

## Removing or updating entries

PRs that *remove* dead links or outdated resources are as valuable as ones that add. The CI link-checker catches rot, but human judgment on relevance is irreplaceable.

## Code of conduct

Be kind, assume good faith, keep discussion focused on the resources. Harassment or spam isn't tolerated.
