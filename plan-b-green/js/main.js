(function () {
  "use strict";

  const state = { activeCategory: "すべて" };

  function render() {
    setText("brand-name", SITE_DATA.brand.name);
    setText("brand-en", SITE_DATA.brand.en);

    setText("hero-en-tag", SITE_DATA.hero.enTag);
    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) {
      heroTitle.innerHTML = escapeHtml(SITE_DATA.hero.title).replace(/\n/g, "<br>");
    }
    setText("hero-subtitle", SITE_DATA.hero.subtitle);
    setText("hero-primary-cta", SITE_DATA.hero.primaryCta);
    setText("hero-secondary-cta", SITE_DATA.hero.secondaryCta);
    setText("hero-photo-caption", SITE_DATA.hero.photoCaption);

    const aboutTitle = document.getElementById("about-title");
    if (aboutTitle) {
      aboutTitle.innerHTML = escapeHtml(SITE_DATA.about.title).replace(/\n/g, "<br>");
    }
    setText("about-lead", SITE_DATA.about.lead);

    const aboutBody = document.getElementById("about-body");
    if (aboutBody) {
      aboutBody.innerHTML = SITE_DATA.about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    const statsEl = document.getElementById("about-stats");
    if (statsEl) {
      statsEl.innerHTML = SITE_DATA.about.stats
        .map(
          (s) => `
          <div class="kpi-card">
            <span class="kpi-value">${escapeHtml(s.value)}</span>
            <span class="kpi-label">${escapeHtml(s.label)}</span>
          </div>`
        )
        .join("");
    }

    setText("features-title", SITE_DATA.features.title);
    setText("features-lead", SITE_DATA.features.lead);
    const featEl = document.getElementById("features-grid");
    if (featEl) {
      featEl.innerHTML = SITE_DATA.features.items
        .map(
          (item) => `
          <article class="file-card">
            <div class="file-num">
              <strong><span>file.</span>${escapeHtml(item.num)}</strong>
              <span class="file-tag">${escapeHtml(item.tag)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }

    setText("facility-title", SITE_DATA.facility.title);
    setText("facility-lead", SITE_DATA.facility.lead);
    const facTable = document.getElementById("facility-table");
    if (facTable) {
      facTable.innerHTML = SITE_DATA.facility.rows
        .map((r) => {
          const val = r.href
            ? `<a href="${escapeHtml(r.href)}">${escapeHtml(r.value)}</a>`
            : escapeHtml(r.value);
          return `<div class="info-row"><dt>${escapeHtml(r.label)}</dt><dd>${val}</dd></div>`;
        })
        .join("");
    }
    const facSrc = document.getElementById("facility-source");
    if (facSrc) {
      facSrc.innerHTML = `基本情報の参照元：<a href="${escapeHtml(
        SITE_DATA.facility.sourceUrl
      )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
        SITE_DATA.facility.sourceLabel
      )}</a>`;
    }

    setText("news-title", SITE_DATA.news.title);
    setText("contact-title", SITE_DATA.contact.title);
    setText("contact-lead", SITE_DATA.contact.lead);
    setText("contact-phone", SITE_DATA.contact.phone);
    setText("contact-hours", SITE_DATA.contact.hours);
    setText("contact-note", SITE_DATA.contact.note);
    setText("footer-copy", SITE_DATA.brand.copyright);
  }

  function renderNewsFilters() {
    const el = document.getElementById("news-filters");
    if (!el) return;
    el.innerHTML = SITE_DATA.news.categories
      .map(
        (cat) => `
        <button type="button" class="filter-tab ${cat === state.activeCategory ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");
    el.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-cat") || "すべて";
        renderNewsFilters();
        renderNewsList();
      });
    });
  }

  function renderNewsList() {
    const el = document.getElementById("news-list");
    if (!el) return;
    const items =
      state.activeCategory === "すべて"
        ? SITE_DATA.news.items
        : SITE_DATA.news.items.filter((n) => n.category === state.activeCategory);

    el.innerHTML = items
      .map(
        (item) => `
        <button type="button" class="news-item" data-id="${escapeHtml(item.id)}">
          <div>
            <div class="news-meta">
              <span class="news-date">${escapeHtml(item.date)}</span>
              <span class="news-badge">${escapeHtml(item.category)}</span>
            </div>
            <div class="news-item-title">${escapeHtml(item.title)}</div>
          </div>
          <span class="news-arrow" aria-hidden="true">→</span>
        </button>`
      )
      .join("");

    el.querySelectorAll(".news-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = SITE_DATA.news.items.find((n) => n.id === btn.getAttribute("data-id"));
        if (found) openModal(found);
      });
    });
  }

  function openModal(item) {
    const modal = document.getElementById("news-modal");
    if (!modal) return;
    setText("modal-date", item.date);
    setText("modal-category", item.category);
    setText("modal-title", item.title);
    setText("modal-body", item.body);
    modal.hidden = false;
  }

  function closeModal() {
    const modal = document.getElementById("news-modal");
    if (modal) modal.hidden = true;
  }

  function setupForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("input-name").value.trim();
      const email = document.getElementById("input-email").value.trim();
      const msg = document.getElementById("input-message").value.trim();
      let ok = true;
      setText("error-name", name ? "" : "お名前を入力してください。");
      if (!name) ok = false;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setText("error-email", emailOk ? "" : "正しいメールアドレスを入力してください。");
      if (!emailOk) ok = false;
      setText("error-message", msg ? "" : "お問い合わせ内容を入力してください。");
      if (!msg) ok = false;
      if (!ok) return;
      form.reset();
      showToast("送信テスト完了：入力内容を受け付けました。");
    });
  }

  function setupEvents() {
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
    const closeBtn = document.getElementById("modal-close");
    const backdrop = document.getElementById("news-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3500);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    renderNewsFilters();
    renderNewsList();
    setupForm();
    setupEvents();
  });
})();
