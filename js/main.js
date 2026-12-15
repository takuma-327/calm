(function () {
  "use strict";

  const state = {
    activeMealId: SITE_DATA.meals.categories[0].id,
    activeNewsCategory: "すべて"
  };

  function renderStatic() {
    document.title = `${SITE_DATA.brand.name} | ${SITE_DATA.brand.sub}`;
    setText("brand-mark", SITE_DATA.brand.mark);
    setText("brand-name", SITE_DATA.brand.name);
    setText("brand-sub", SITE_DATA.brand.sub);

    setText("hero-badge", SITE_DATA.hero.badge);
    setHtmlBreaks("hero-title", SITE_DATA.hero.title);
    setText("hero-subtitle", SITE_DATA.hero.subtitle);
    setText("hero-primary-cta", SITE_DATA.hero.primaryCta);
    setText("hero-secondary-cta", SITE_DATA.hero.secondaryCta);
    setText("hero-photo-caption", SITE_DATA.hero.photoCaption);

    setHtmlBreaks("about-title", SITE_DATA.about.title);
    setText("about-lead", SITE_DATA.about.lead);

    const aboutBody = document.getElementById("about-body");
    if (aboutBody) {
      aboutBody.innerHTML = SITE_DATA.about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    const aboutPoints = document.getElementById("about-points");
    if (aboutPoints) {
      aboutPoints.innerHTML = SITE_DATA.about.points
        .map(
          (pt) => `
          <div class="kpi-card">
            <span class="kpi-value">${escapeHtml(pt.value)}</span>
            <span class="kpi-label">${escapeHtml(pt.label)}</span>
          </div>`
        )
        .join("");
    }

    setText("strengths-title", SITE_DATA.strengths.title);
    setText("strengths-lead", SITE_DATA.strengths.lead);
    const strengthsGrid = document.getElementById("strengths-grid");
    if (strengthsGrid) {
      strengthsGrid.innerHTML = SITE_DATA.strengths.items
        .map(
          (item) => `
          <article class="strength-card">
            <div class="strength-head">
              <span class="strength-num">${escapeHtml(item.num)}</span>
              <span class="strength-tag">${escapeHtml(item.tag)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }

    setText("meals-title", SITE_DATA.meals.title);
    setText("meals-lead", SITE_DATA.meals.lead);

    setText("flow-title", SITE_DATA.flow.title);
    setText("flow-lead", SITE_DATA.flow.lead);
    const flowGrid = document.getElementById("flow-grid");
    if (flowGrid) {
      flowGrid.innerHTML = SITE_DATA.flow.steps
        .map(
          (st) => `
          <div class="flow-step">
            <span class="flow-step-num">${escapeHtml(st.step)}</span>
            <h3>${escapeHtml(st.title)}</h3>
            <p>${escapeHtml(st.description)}</p>
          </div>`
        )
        .join("");
    }

    setText("company-title", SITE_DATA.company.title);
    setText("company-lead", SITE_DATA.company.lead);
    const companyTable = document.getElementById("company-table");
    if (companyTable) {
      companyTable.innerHTML = SITE_DATA.company.rows
        .map(
          (r) => `<div class="info-row"><dt>${escapeHtml(r.label)}</dt><dd>${escapeHtml(r.value)}</dd></div>`
        )
        .join("");
    }

    setText("news-title", SITE_DATA.news.title);
    setText("contact-title", SITE_DATA.contact.title);
    setText("contact-lead", SITE_DATA.contact.lead);
    setText("contact-phone", SITE_DATA.contact.phone);
    setText("contact-hours", SITE_DATA.contact.hours);
    setText("contact-note", SITE_DATA.contact.note);
    setText("footer-copy", SITE_DATA.brand.copyright);
  }

  function renderMeals() {
    const tabsEl = document.getElementById("meal-tabs");
    const detailEl = document.getElementById("meal-detail-card");
    if (!tabsEl || !detailEl) return;

    tabsEl.innerHTML = SITE_DATA.meals.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="meal-tab ${cat.id === state.activeMealId ? "is-active" : ""}"
          data-meal-id="${escapeHtml(cat.id)}"
          role="tab"
          aria-selected="${cat.id === state.activeMealId ? "true" : "false"}"
        >${escapeHtml(cat.label)}</button>`
      )
      .join("");

    tabsEl.querySelectorAll(".meal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeMealId = btn.getAttribute("data-meal-id") || SITE_DATA.meals.categories[0].id;
        renderMeals();
      });
    });

    const current =
      SITE_DATA.meals.categories.find((c) => c.id === state.activeMealId) ||
      SITE_DATA.meals.categories[0];

    detailEl.innerHTML = `
      <div>
        <span class="meal-badge">${escapeHtml(current.badge)}</span>
        <h3>${escapeHtml(current.title)}</h3>
        <p>${escapeHtml(current.description)}</p>
      </div>
      <div class="meal-points-box">
        <h4>対応・配慮のポイント</h4>
        <ul class="meal-points-list">
          ${current.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderNewsFilters() {
    const el = document.getElementById("news-filters");
    if (!el) return;
    el.innerHTML = SITE_DATA.news.categories
      .map(
        (cat) => `
        <button type="button" class="filter-tab ${cat === state.activeNewsCategory ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");
    el.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeNewsCategory = btn.getAttribute("data-cat") || "すべて";
        renderNewsFilters();
        renderNewsList();
      });
    });
  }

  function renderNewsList() {
    const el = document.getElementById("news-list");
    if (!el) return;
    const items =
      state.activeNewsCategory === "すべて"
        ? SITE_DATA.news.items
        : SITE_DATA.news.items.filter((n) => n.category === state.activeNewsCategory);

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
      const facility = document.getElementById("input-facility").value.trim();
      const name = document.getElementById("input-name").value.trim();
      const email = document.getElementById("input-email").value.trim();
      const msg = document.getElementById("input-message").value.trim();

      let ok = true;
      setText("error-facility", facility ? "" : "施設名・法人名を入力してください。");
      if (!facility) ok = false;
      setText("error-name", name ? "" : "ご担当者様名を入力してください。");
      if (!name) ok = false;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setText("error-email", emailOk ? "" : "正しいメールアドレスを入力してください。");
      if (!emailOk) ok = false;
      setText("error-message", msg ? "" : "ご相談内容を入力してください。");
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

  function setHtmlBreaks(id, val) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = escapeHtml(val).replace(/\n/g, "<br>");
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
    renderStatic();
    renderMeals();
    renderNewsFilters();
    renderNewsList();
    setupForm();
    setupEvents();
  });
})();
