/* Awesome AI Native — website logic. Data comes from assets/data.js (window.AAN_DATA). */
(function () {
  "use strict";

  const DATA = window.AAN_DATA;
  if (!DATA) {
    document.getElementById("app").innerHTML =
      '<p style="padding:40px">Could not load data. Run <code>node scripts/build.mjs</code> to generate <code>assets/data.js</code>.</p>';
    return;
  }

  // ---- i18n strings ----
  const I18N = {
    en: {
      lede: DATA.meta.tagline,
      browse: "Browse resources",
      github: "GitHub",
      resources: "Resources",
      categories: "Categories",
      curated: "Curated",
      searchPlaceholder: "Search resources, authors, topics…",
      all: "All",
      whatTitle: 'What is "AI Native"?',
      empty: "No resources match your search.",
      footer: "Released under CC0 · Generated from data/resources.json",
      contribute: "Contribute",
    },
    zh: {
      lede: DATA.meta.tagline_zh,
      browse: "浏览资源",
      github: "GitHub",
      resources: "条资源",
      categories: "个分类",
      curated: "精选",
      searchPlaceholder: "搜索资源、作者、主题…",
      all: "全部",
      whatTitle: '什么是 "AI Native"?',
      empty: "没有匹配的资源。",
      footer: "以 CC0 发布 · 由 data/resources.json 生成",
      contribute: "参与贡献",
    },
  };

  let lang = localStorage.getItem("aan-lang") || (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  if (!["en", "zh"].includes(lang)) lang = "en";
  let theme = localStorage.getItem("aan-theme") || "dark";
  let activeCat = "all";
  let query = "";

  const $ = (sel, el = document) => el.querySelector(sel);
  const create = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = (k) => I18N[lang][k];
  const catName = (c) => (lang === "zh" && c.name_zh ? c.name_zh : c.name);
  const catDesc = (c) => (lang === "zh" && c.description_zh ? c.description_zh : c.description);
  const entryNote = (e) => (lang === "zh" && e.note_zh ? e.note_zh : e.note);

  const totalCount = DATA.categories.reduce((n, c) => n + c.entries.length, 0);

  // ---- Theme ----
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = $("#theme-btn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // ---- Render comparison table ----
  function comparisonHTML() {
    const c = DATA.meta.comparison;
    const headers = lang === "zh" ? c.headers_zh : c.headers;
    const rows = lang === "zh" ? c.rows_zh : c.rows;
    let html = "<table><thead><tr>";
    headers.forEach((h) => (html += `<th>${esc(h)}</th>`));
    html += "</tr></thead><tbody>";
    rows.forEach((r) => {
      html += "<tr>";
      r.forEach((cell, i) => (html += i === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`));
      html += "</tr>";
    });
    html += "</tbody></table>";
    return html;
  }

  // ---- Render static chrome (hero, controls) ----
  function renderChrome() {
    const m = DATA.meta;
    const intro = lang === "zh" ? m.intro_zh : m.intro;
    const introHTML = intro.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    $("#hero").innerHTML = `
      <h1>Awesome <span class="grad">AI Native</span></h1>
      <p class="lede">${esc(t("lede"))}</p>
      <div class="cta-row">
        <a class="btn primary" href="#${DATA.categories[0].id}">${esc(t("browse"))} ↓</a>
        <a class="btn ghost" href="${esc(m.repo)}" target="_blank" rel="noopener">★ ${esc(t("github"))}</a>
      </div>
      <div class="stats">
        <div class="stat"><div class="num">${totalCount}</div><div class="lbl">${esc(t("resources"))}</div></div>
        <div class="stat"><div class="num">${DATA.categories.length}</div><div class="lbl">${esc(t("categories"))}</div></div>
        <div class="stat"><div class="num">100%</div><div class="lbl">${esc(t("curated"))}</div></div>
      </div>
      <h2 style="margin:48px 0 6px;font-size:22px;letter-spacing:-0.02em">${esc(t("whatTitle"))}</h2>
      <p class="intro">${introHTML}</p>
      <div class="compare">${comparisonHTML()}</div>
    `;

    const search = $("#search");
    search.placeholder = t("searchPlaceholder");
    search.value = query;

    // chips
    const chips = $("#chips");
    chips.innerHTML = "";
    const allChip = create("button", "chip" + (activeCat === "all" ? " active" : ""), `${t("all")} · ${totalCount}`);
    allChip.onclick = () => { activeCat = "all"; renderCats(); syncChips(); };
    chips.appendChild(allChip);
    DATA.categories.forEach((c) => {
      const chip = create("button", "chip" + (activeCat === c.id ? " active" : ""), `${c.emoji} ${esc(catName(c))}`);
      chip.dataset.cat = c.id;
      chip.onclick = () => {
        activeCat = c.id;
        syncChips();
        document.getElementById(c.id).scrollIntoView({ behavior: "smooth", block: "start" });
      };
      chips.appendChild(chip);
    });
  }

  function syncChips() {
    document.querySelectorAll("#chips .chip").forEach((ch) => {
      const id = ch.dataset.cat || "all";
      ch.classList.toggle("active", id === activeCat);
    });
  }

  // ---- Render category sections ----
  function matches(e, c) {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      e.title.toLowerCase().includes(q) ||
      (e.author || "").toLowerCase().includes(q) ||
      (e.note || "").toLowerCase().includes(q) ||
      (e.note_zh || "").includes(query) ||
      catName(c).toLowerCase().includes(q)
    );
  }

  function cardHTML(e) {
    const isExternal = /^https?:/.test(e.url);
    const target = isExternal ? ' target="_blank" rel="noopener"' : "";
    const author = e.author ? `<span class="author">${esc(e.author)}</span>` : "";
    return `
      <div class="card">
        <a class="title" href="${esc(e.url)}"${target}>${esc(e.title)}</a>
        ${author}
        <p class="note">${esc(entryNote(e))}</p>
        <span class="arrow">↗</span>
      </div>`;
  }

  function renderCats() {
    const main = $("#cats");
    main.innerHTML = "";
    let shown = 0;
    DATA.categories.forEach((c) => {
      const entries = c.entries.filter((e) => matches(e, c));
      if (entries.length === 0) return;
      shown += entries.length;
      const sec = create("section", "cat");
      sec.id = c.id;
      sec.innerHTML = `
        <div class="cat-head">
          <span class="emoji">${c.emoji}</span>
          <h2>${esc(catName(c))}</h2>
          <span class="count">${entries.length}</span>
        </div>
        <p class="cat-desc">${esc(catDesc(c))}</p>
        <div class="grid">${entries.map(cardHTML).join("")}</div>`;
      main.appendChild(sec);
    });
    if (shown === 0) main.innerHTML = `<div class="empty">${esc(t("empty"))}</div>`;
  }

  // ---- Footer ----
  function renderFooter() {
    $("#footer").innerHTML = `
      <div class="wrap foot-row">
        <span>${esc(DATA.meta.title)} — ${esc(t("footer"))}</span>
        <span><a href="${esc(DATA.meta.repo)}" target="_blank" rel="noopener">${esc(t("github"))}</a> · <a href="${esc(DATA.meta.repo)}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">${esc(t("contribute"))}</a></span>
      </div>`;
  }

  function renderLangButtons() {
    document.querySelectorAll(".lang-toggle button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  }

  function renderAll() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    renderChrome();
    renderCats();
    renderFooter();
    renderLangButtons();
  }

  // ---- Wire up controls ----
  function init() {
    applyTheme();

    $("#theme-btn").onclick = () => {
      theme = theme === "dark" ? "light" : "dark";
      localStorage.setItem("aan-theme", theme);
      applyTheme();
    };

    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.onclick = () => {
        lang = b.dataset.lang;
        localStorage.setItem("aan-lang", lang);
        renderAll();
      };
    });

    let debounce;
    $("#search").addEventListener("input", (ev) => {
      query = ev.target.value.trim();
      clearTimeout(debounce);
      debounce = setTimeout(renderCats, 120);
    });

    renderAll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
