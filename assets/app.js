/* Awesome AI Native — site logic. Data from assets/data.js (window.AAN_DATA). */
(function () {
  "use strict";

  const DATA = window.AAN_DATA;
  if (!DATA) {
    document.getElementById("cats").innerHTML =
      '<p style="padding:40px">Could not load data. Run <code>node scripts/build.mjs</code> to generate <code>assets/data.js</code>.</p>';
    return;
  }

  // Per-category accent colors (by id), with a stable fallback palette.
  const COLORS = {
    foundations: "#7c93ff", patterns: "#4be3c0", agents: "#ff7ac6", context: "#ffb454",
    eval: "#6ee7ff", prompting: "#b78bff", tools: "#5eead4", models: "#f0a6ff",
    products: "#ff8f6b", dev: "#8ad65a", papers: "#ffd166", media: "#7aa2ff",
    learning: "#34d399", ux: "#ff9ec7", safety: "#ff6b6b", ops: "#63d2ff", "open-models": "#9be37d",
  };
  const FALLBACK = ["#7c93ff", "#4be3c0", "#ff7ac6", "#ffb454", "#6ee7ff", "#b78bff"];
  const colorOf = (cat, i) => COLORS[cat.id] || FALLBACK[i % FALLBACK.length];

  const I18N = {
    en: {
      eyebrow: "Awesome List", browse: "Browse resources", github: "Star on GitHub",
      resources: "Resources", categories: "Categories",
      searchPlaceholder: "Search 97 resources, authors, topics…",
      whatTitle: "What is AI Native?", empty: "No resources match your search.",
      footer: "Released under CC0 · Generated from data/resources.json", contribute: "Contribute",
    },
    zh: {
      eyebrow: "精选清单", browse: "浏览资源", github: "去 GitHub 点星",
      resources: "条资源", categories: "个分类",
      searchPlaceholder: "搜索 97 条资源、作者、主题…",
      whatTitle: "什么是 AI Native?", empty: "没有匹配的资源。",
      footer: "以 CC0 发布 · 由 data/resources.json 生成", contribute: "参与贡献",
    },
  };

  const prefersZh = (navigator.language || "").toLowerCase().startsWith("zh");
  let lang = localStorage.getItem("aan-lang") || (prefersZh ? "zh" : "en");
  if (!["en", "zh"].includes(lang)) lang = "en";
  let theme = localStorage.getItem("aan-theme") || "dark";
  let query = "";

  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = (k) => I18N[lang][k];
  const catName = (c) => (lang === "zh" && c.name_zh ? c.name_zh : c.name);
  const catDesc = (c) => (lang === "zh" && c.description_zh ? c.description_zh : c.description);
  const entryNote = (e) => (lang === "zh" && e.note_zh ? e.note_zh : e.note);
  const groups = DATA.meta.groups || [];
  const groupName = (id) => { const g = groups.find((x) => x.id === id); return g ? (lang === "zh" && g.name_zh ? g.name_zh : g.name) : ""; };

  const total = DATA.categories.reduce((n, c) => n + c.entries.length, 0);
  I18N.en.searchPlaceholder = `Search ${total} resources, authors, topics…`;
  I18N.zh.searchPlaceholder = `搜索 ${total} 条资源、作者、主题…`;

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const b = $("#theme-btn");
    if (b) b.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function highlight(text) {
    const safe = esc(text);
    if (!query) return safe;
    try {
      const re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      return safe.replace(re, "<mark>$1</mark>");
    } catch { return safe; }
  }

  function comparisonHTML() {
    const c = DATA.meta.comparison;
    const headers = lang === "zh" ? c.headers_zh : c.headers;
    const rows = lang === "zh" ? c.rows_zh : c.rows;
    let h = "<table><thead><tr>";
    headers.forEach((x) => (h += `<th>${esc(x)}</th>`));
    h += "</tr></thead><tbody>";
    rows.forEach((r) => { h += "<tr>"; r.forEach((cell, i) => (h += i === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`)); h += "</tr>"; });
    return h + "</tbody></table>";
  }

  function renderChrome() {
    const m = DATA.meta;
    const intro = (lang === "zh" ? m.intro_zh : m.intro).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    const tagline = lang === "zh" ? m.tagline_zh : m.tagline;
    const analogy = lang === "zh"
      ? "就像 Uber 是<em>移动原生</em>而非<em>移动增强</em>,AI Native 产品离开模型就无法成立。"
      : "Like Uber was <em>mobile-native</em>, not just <em>mobile-enabled</em>, AI Native products can't exist without the model at their core.";

    $("#hero").innerHTML = `
      <span class="eyebrow"><span class="pulse"></span> ${esc(t("eyebrow"))}</span>
      <h1>Awesome <span class="grad">AI&nbsp;Native</span></h1>
      <p class="lede">${esc(tagline)}</p>
      <div class="cta-row">
        <a class="btn primary" href="#${DATA.categories[0].id}">${esc(t("browse"))} ↓</a>
        <a class="btn ghost" href="${esc(m.repo)}" target="_blank" rel="noopener">★ ${esc(t("github"))}</a>
      </div>
      <div class="stats">
        <div class="stat"><div class="num">${total}</div><div class="lbl">${esc(t("resources"))}</div></div>
        <div class="stat"><div class="num">${DATA.categories.length}</div><div class="lbl">${esc(t("categories"))}</div></div>
      </div>
      <div class="explain">
        <div>
          <h2>${esc(t("whatTitle"))}</h2>
          <p class="intro">${intro}</p>
          <p class="analogy">${analogy}</p>
        </div>
        <div class="compare">${comparisonHTML()}</div>
      </div>`;

    const s = $("#search");
    s.placeholder = t("searchPlaceholder");
    s.value = query;
  }

  function renderSidebar() {
    const nav = $("#sidenav");
    const chips = $("#chips");
    nav.innerHTML = "";
    chips.innerHTML = "";
    let lastGroup = null;
    DATA.categories.forEach((c, i) => {
      const color = colorOf(c, i);
      if (c.group && c.group !== lastGroup) {
        nav.appendChild(el("div", "side-group", esc(groupName(c.group))));
        lastGroup = c.group;
      }
      const link = el("a", "side-link", `<span class="se">${c.emoji}</span><span class="sn">${esc(catName(c))}</span><span class="sc">${c.entries.length}</span>`);
      link.href = "#" + c.id;
      link.style.setProperty("--cat", color);
      link.dataset.cat = c.id;
      nav.appendChild(link);

      const chip = el("button", "chip", `${c.emoji} ${esc(catName(c))}`);
      chip.dataset.cat = c.id;
      chip.style.setProperty("--cat", color);
      chip.onclick = () => document.getElementById(c.id).scrollIntoView({ behavior: "smooth", block: "start" });
      chips.appendChild(chip);
    });
  }

  function matches(e, c) {
    if (!query) return true;
    const q = query.toLowerCase();
    return e.title.toLowerCase().includes(q) || (e.author || "").toLowerCase().includes(q) ||
      (e.note || "").toLowerCase().includes(q) || (e.note_zh || "").includes(query) ||
      catName(c).toLowerCase().includes(q);
  }

  function cardHTML(e) {
    const ext = /^https?:/.test(e.url);
    const target = ext ? ' target="_blank" rel="noopener"' : "";
    const author = e.author ? `<span class="author">${highlight(e.author)}</span>` : "";
    // The card is a <div> (not a single big <a>) and the author/note live OUTSIDE
    // the link, so external arXiv link-preview extensions can't blank the card.
    return `<div class="card reveal" data-url="${esc(e.url)}"${ext ? ' data-ext="1"' : ""}>
        <a class="title" href="${esc(e.url)}"${target}>${highlight(e.title)}</a>${author}
        <span class="note">${highlight(entryNote(e))}</span>
        <span class="arrow" aria-hidden="true">↗</span></div>`;
  }

  function renderCats() {
    const main = $("#cats");
    main.innerHTML = "";
    let shown = 0;
    let lastGroup = null;
    DATA.categories.forEach((c, i) => {
      const entries = c.entries.filter((e) => matches(e, c));
      if (!entries.length) return;
      shown += entries.length;
      if (c.group && c.group !== lastGroup) {
        main.appendChild(el("div", "group-head", `<span class="gtitle">${esc(groupName(c.group))}</span>`));
        lastGroup = c.group;
      }
      const sec = el("section", "cat");
      sec.id = c.id;
      sec.style.setProperty("--cat", colorOf(c, i));
      sec.innerHTML = `
        <div class="cat-head">
          <span class="cat-badge">${c.emoji}</span>
          <h2>${esc(catName(c))}</h2>
          <span class="count">${entries.length}</span>
        </div>
        <p class="cat-desc">${esc(catDesc(c))}</p>
        <div class="grid">${entries.map(cardHTML).join("")}</div>`;
      main.appendChild(sec);
    });
    if (!shown) main.innerHTML = `<div class="empty">${esc(t("empty"))}</div>`;
    observeReveal();
    observeSpy();
  }

  function renderFooter() {
    $("#footer").innerHTML = `<div class="wrap foot-row">
        <span>${esc(DATA.meta.title)} — ${esc(t("footer"))}</span>
        <span><a href="${esc(DATA.meta.repo)}" target="_blank" rel="noopener">GitHub</a> · <a href="${esc(DATA.meta.repo)}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">${esc(t("contribute"))}</a></span>
      </div>`;
  }

  // Scroll reveal
  let revealObs;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((n) => n.classList.add("in"));
      return;
    }
    if (revealObs) revealObs.disconnect();
    revealObs = new IntersectionObserver((es) => {
      es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach((n, idx) => {
      n.style.transitionDelay = Math.min(idx % 12, 8) * 22 + "ms";
      revealObs.observe(n);
    });
  }

  // Scrollspy for sidebar
  let spyObs;
  function observeSpy() {
    if (spyObs) spyObs.disconnect();
    const links = Array.from(document.querySelectorAll(".side-link"));
    if (!links.length) return;
    const setActive = (id) => links.forEach((l) => l.classList.toggle("active", l.dataset.cat === id));
    spyObs = new IntersectionObserver((es) => {
      const visible = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-160px 0px -65% 0px", threshold: 0 });
    document.querySelectorAll(".cat").forEach((s) => spyObs.observe(s));
  }

  function renderLangButtons() { document.querySelectorAll(".lang-toggle button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang)); }

  function renderAll() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    renderChrome(); renderSidebar(); renderCats(); renderFooter(); renderLangButtons();
  }

  function init() {
    applyTheme();
    $("#theme-btn").onclick = () => { theme = theme === "dark" ? "light" : "dark"; localStorage.setItem("aan-theme", theme); applyTheme(); };
    document.querySelectorAll(".lang-toggle button").forEach((b) => { b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("aan-lang", lang); renderAll(); }; });

    let deb;
    const search = $("#search");
    search.addEventListener("input", (ev) => { query = ev.target.value.trim(); clearTimeout(deb); deb = setTimeout(renderCats, 110); });

    // Whole-card click (delegated). Real links inside still work natively.
    $("#cats").addEventListener("click", (ev) => {
      if (ev.target.closest("a")) return;
      if (window.getSelection && String(window.getSelection())) return;
      const card = ev.target.closest(".card");
      if (!card || !card.dataset.url) return;
      if (card.dataset.ext) window.open(card.dataset.url, "_blank", "noopener");
      else location.href = card.dataset.url;
    });

    // "/" focuses search, Esc clears
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== search) { e.preventDefault(); search.focus(); }
      else if (e.key === "Escape" && document.activeElement === search) { search.value = ""; query = ""; renderCats(); search.blur(); }
    });

    // Back to top
    const toTop = $("#totop");
    window.addEventListener("scroll", () => { toTop.classList.toggle("show", window.scrollY > 600); }, { passive: true });
    toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

    renderAll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
