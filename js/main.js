(function () {
  "use strict";

  const state = {
    activeMealId: SITE_DATA.meals.categories[0].id,
    activeDishKey: "main"
  };

  /* =========================================================
     1. 静的コンテンツの描画
     ========================================================= */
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
    setText("kitchen-photo-caption", SITE_DATA.about.kitchenPhotoCaption);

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
          <div class="kpi-card tilt-card">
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
          <article class="strength-card tilt-card">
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
    setText("meal-notice", SITE_DATA.meals.notice);

    setText("flow-title", SITE_DATA.flow.title);
    setText("flow-lead", SITE_DATA.flow.lead);
    const flowGrid = document.getElementById("flow-grid");
    if (flowGrid) {
      flowGrid.innerHTML = SITE_DATA.flow.steps
        .map(
          (st) => `
          <div class="flow-step tilt-card">
            <span class="flow-step-num">${escapeHtml(st.step)}</span>
            <h3>${escapeHtml(st.title)}</h3>
            <p>${escapeHtml(st.description)}</p>
          </div>`
        )
        .join("");
    }

    setText("recruit-title", SITE_DATA.recruit.title);
    setText("recruit-lead", SITE_DATA.recruit.lead);
    setText("recruit-badge", SITE_DATA.recruit.badge);
    setText("recruit-headline", SITE_DATA.recruit.headline);
    setText("recruit-description", SITE_DATA.recruit.description);
    const recruitTable = document.getElementById("recruit-table");
    if (recruitTable) {
      recruitTable.innerHTML = SITE_DATA.recruit.rows
        .map((r) => `<div class="recruit-row"><dt>${escapeHtml(r.label)}</dt><dd>${escapeHtml(r.value)}</dd></div>`)
        .join("");
    }

    setText("company-title", SITE_DATA.company.title);
    setText("company-lead", SITE_DATA.company.lead);
    const companyTable = document.getElementById("company-table");
    if (companyTable) {
      companyTable.innerHTML = SITE_DATA.company.rows
        .map((r) => {
          const val = r.href
            ? `<a href="${escapeHtml(r.href)}">${escapeHtml(r.value)}</a>`
            : escapeHtml(r.value);
          return `<div class="info-row"><dt>${escapeHtml(r.label)}</dt><dd>${val}</dd></div>`;
        })
        .join("");
    }

    setText("contact-title", SITE_DATA.contact.title);
    setText("contact-lead", SITE_DATA.contact.lead);
    setText("contact-phone", SITE_DATA.contact.phone);
    setText("contact-hours", SITE_DATA.contact.hours);
    setText("contact-note", SITE_DATA.contact.note);
    setText("footer-copy", SITE_DATA.brand.copyright);
  }

  /* =========================================================
     2. 対応食形態タブ & 一汁三菜お膳インタラクティブ解説
     ========================================================= */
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

    renderOzenInspector(current);
  }

  function setupOzenTray() {
    const dishButtons = document.querySelectorAll(".dish-item");
    dishButtons.forEach((btn) => {
      const selectDish = () => {
        const key = btn.getAttribute("data-dish");
        if (!key) return;
        state.activeDishKey = key;
        dishButtons.forEach((b) => b.classList.toggle("is-selected", b === btn));
        const current =
          SITE_DATA.meals.categories.find((c) => c.id === state.activeMealId) ||
          SITE_DATA.meals.categories[0];
        renderOzenInspector(current);
      };

      btn.addEventListener("mouseenter", selectDish);
      btn.addEventListener("focus", selectDish);
      btn.addEventListener("click", selectDish);
    });
  }

  function renderOzenInspector(mealCategory) {
    const inspector = document.getElementById("ozen-inspector");
    if (!inspector || !mealCategory || !mealCategory.ozen) return;

    const dishInfo = mealCategory.ozen[state.activeDishKey] || mealCategory.ozen.main;
    inspector.innerHTML = `
      <div class="ozen-inspector-tags">
        <span class="ozen-tag-dish">${escapeHtml(dishInfo.dishName)}</span>
        <span class="ozen-tag-mode">${escapeHtml(mealCategory.label)}の調理基準</span>
      </div>
      <h4>${escapeHtml(dishInfo.headline)}</h4>
      <p>${escapeHtml(dishInfo.detail)}</p>
      <div class="ozen-tip-box">${escapeHtml(dishInfo.tip)}</div>
    `;
  }

  /* =========================================================
     3. HTML5 Canvas 背景演出（湯気・木漏れ日・波紋・スクロール色調変化）
     ========================================================= */
  function setupAmbientCanvas() {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 };
    const particles = [];
    const ripples = [];

    const particleCount = Math.min(46, Math.max(22, Math.floor(width / 32)));
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(width, height, true));
    }

    function createParticle(w, h, randomY) {
      const isSteam = Math.random() > 0.45;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + Math.random() * 60,
        r: isSteam ? 14 + Math.random() * 24 : 3 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 0.25,
        vy: isSteam ? -(0.22 + Math.random() * 0.35) : -(0.08 + Math.random() * 0.18),
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
        isSteam,
        alpha: isSteam ? 0.08 + Math.random() * 0.1 : 0.14 + Math.random() * 0.18
      };
    }

    function addRipple(x, y, maxR, alpha) {
      if (ripples.length > 18) ripples.shift();
      ripples.push({ x, y, r: 4, maxR, alpha });
    }

    let lastMoveRipple = 0;
    window.addEventListener(
      "mousemove",
      (e) => {
        if (mouse.lastX !== -9999) {
          mouse.vx = e.clientX - mouse.lastX;
          mouse.vy = e.clientY - mouse.lastY;
        }
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.lastX = e.clientX;
        mouse.lastY = e.clientY;

        const now = performance.now();
        if (now - lastMoveRipple > 160 && (Math.abs(mouse.vx) > 2 || Math.abs(mouse.vy) > 2)) {
          addRipple(e.clientX, e.clientY, 58, 0.13);
          lastMoveRipple = now;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "click",
      (e) => {
        addRipple(e.clientX, e.clientY, 130, 0.24);
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // スクロール連動グラデーション変化（生成り → 爽やかな緑 → 落ち着いた深緑の気配）
    function updateScrollBackground() {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));

      // 3段階のRGB補間
      // 0.0: 生成り (251, 250, 245) -> 0.5: 爽やかな淡緑 (238, 248, 241) -> 1.0: 落ち着いた深緑寄りの淡色 (224, 240, 229)
      let r, g, b;
      if (progress < 0.5) {
        const t = progress * 2;
        r = Math.round(251 + (238 - 251) * t);
        g = Math.round(250 + (248 - 250) * t);
        b = Math.round(245 + (241 - 245) * t);
      } else {
        const t = (progress - 0.5) * 2;
        r = Math.round(238 + (224 - 238) * t);
        g = Math.round(248 + (240 - 248) * t);
        b = Math.round(241 + (229 - 241) * t);
      }
      document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }

    window.addEventListener("scroll", updateScrollBackground, { passive: true });
    updateScrollBackground();

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // 粒子（湯気＆木漏れ日）
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.22;
        p.y += p.vy;

        // マウス接近時の空気の流れ（ふわっと避ける）
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.1) {
          const force = (130 - dist) / 130;
          p.x += (dx / dist) * force * 1.4;
          p.y += (dy / dist) * force * 0.9;
        }

        if (p.y < -50 || p.x < -60 || p.x > width + 60) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        if (p.isSteam) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(34, 139, 75, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 波紋（リップル）
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.6;
        rp.alpha *= 0.965;
        if (rp.r >= rp.maxR || rp.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(22, 101, 52, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      mouse.vx *= 0.9;
      mouse.vy *= 0.9;
      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  /* =========================================================
     4. 3Dチルト＋光沢カード & マグネットボタン
     ========================================================= */
  function setupInteractiveEffects() {
    // 3Dチルト＋光沢
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const rotateY = (px - 0.5) * 7; // 左右傾き
        const rotateX = (0.5 - py) * 7; // 上下傾き

        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    // マグネットボタン
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const offsetX = (x - rect.width / 2) * 0.22;
        const offsetY = (y - rect.height / 2) * 0.28;

        btn.style.setProperty("--ripple-x", `${x}px`);
        btn.style.setProperty("--ripple-y", `${y}px`);
        btn.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* =========================================================
     5. フォーム・ナビゲーションイベント
     ========================================================= */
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

    const recruitBtn = document.getElementById("recruit-apply-btn");
    if (recruitBtn) {
      recruitBtn.addEventListener("click", () => {
        const selectEl = document.getElementById("input-topic");
        if (selectEl) selectEl.value = "求人へのご応募・お問い合わせ";
        const contactEl = document.getElementById("contact");
        if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
      });
    }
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
    setupOzenTray();
    setupAmbientCanvas();
    setupInteractiveEffects();
    setupForm();
    setupEvents();
  });
})();