import { pickText, t } from "./i18n.js";

/**
 * DOM rendering helpers for the SiriTech app showcase, gallery, modal, and lightbox.
 */

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getAppTitleParts(app, lang) {
  if (lang === "kn" && app.kannadaName) {
    return { primary: app.kannadaName, secondary: app.name };
  }
  return { primary: app.name, secondary: app.kannadaName || "" };
}

export function renderHeroStats(container, apps, lang) {
  const totalApps = apps.length;
  const totalShots = apps.reduce((sum, app) => sum + (app.screenshots?.length || 0), 0);
  const categories = new Set(apps.map((app) => app.categoryId || pickText(app.category, "en"))).size;

  container.innerHTML = `
    <div class="stat-card">
      <span class="stat-value">${totalApps}</span>
      <span class="stat-label">${escapeHtml(t(lang, "statApps"))}</span>
    </div>
    <div class="stat-card">
      <span class="stat-value">${categories}</span>
      <span class="stat-label">${escapeHtml(t(lang, "statCategories"))}</span>
    </div>
    <div class="stat-card">
      <span class="stat-value">${totalShots}</span>
      <span class="stat-label">${escapeHtml(t(lang, "statScreens"))}</span>
    </div>
  `;
}

export function renderFilterPills(container, items, activeValue, onSelect) {
  container.innerHTML = items
    .map(
      (item) => `
      <button
        type="button"
        class="filter-pill ${item.value === activeValue ? "active" : ""}"
        role="tab"
        aria-selected="${item.value === activeValue}"
        data-value="${escapeHtml(item.value)}"
      >
        ${escapeHtml(item.label)}
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => onSelect(btn.dataset.value));
  });
}

export function renderAppsGrid(container, emptyStateEl, apps, lang, { onOpenApp }) {
  if (!apps.length) {
    container.innerHTML = "";
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;
  container.innerHTML = apps
    .map((app) => {
      const heroShot = app.screenshots?.[0];
      const shotCount = app.screenshots?.length || 0;
      const accent = escapeHtml(app.accent || "#6366f1");
      const { primary, secondary } = getAppTitleParts(app, lang);
      const categoryLabel = pickText(app.category, lang);
      const statusLabel = pickText(app.status, lang) || (lang === "kn" ? "ಚಾಲನೆಯಲ್ಲಿದೆ" : "Live");
      const summaryText = pickText(app.summary, lang);
      const platforms = pickText(app.platforms, lang) || [];
      const shotWord = shotCount === 1 ? t(lang, "screenshotSingular") : t(lang, "screenshotPlural");

      return `
        <article class="app-card" style="--app-accent: ${accent}">
          <button
            type="button"
            class="app-preview-btn"
            data-open-app="${escapeHtml(app.id)}"
            aria-label="${escapeHtml(primary)} — ${escapeHtml(t(lang, "detailsAndGallery"))}"
          >
            <img
              src="${escapeHtml(heroShot?.src || app.icon)}"
              alt="${escapeHtml(pickText(heroShot?.title, lang) || primary)}"
              class="app-preview-img"
              loading="lazy"
            />
            <span class="app-preview-overlay">
              <span>${escapeHtml(categoryLabel)}</span>
              <span>${shotCount} ${escapeHtml(shotWord)} · ${escapeHtml(t(lang, "viewLabel"))}</span>
            </span>
          </button>

          <div class="app-card-body">
            <div class="app-card-head">
              <div class="app-identity">
                <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(primary)} icon" class="app-icon" width="48" height="48" />
                <div class="app-title-group">
                  <h3>
                    ${escapeHtml(primary)}
                    ${secondary ? `<span class="app-kannada">${escapeHtml(secondary)}</span>` : ""}
                  </h3>
                  <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="app-domain-link">
                    ${escapeHtml(app.domain)} ↗
                  </a>
                </div>
              </div>
              <span class="status-badge">${escapeHtml(statusLabel)}</span>
            </div>

            <p class="app-summary">${escapeHtml(summaryText)}</p>

            <div class="chip-row">
              ${platforms.map((p) => `<span class="chip">${escapeHtml(p)}</span>`).join("")}
            </div>

            <div class="app-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-app="${escapeHtml(app.id)}">
                ${escapeHtml(t(lang, "detailsAndGallery"))}
              </button>
              <a
                href="${escapeHtml(app.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-sm app-launch-btn"
              >
                ${escapeHtml(t(lang, "openApp"))}
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-open-app]").forEach((el) => {
    el.addEventListener("click", () => onOpenApp(el.dataset.openApp));
  });
}

export function renderGalleryGrid(container, galleryItems, lang, { onOpenLightbox }) {
  container.innerHTML = galleryItems
    .map((item, index) => {
      const badgeLabel =
        lang === "kn" && item.kannadaName
          ? `${item.kannadaName} · ${item.appName}`
          : item.kannadaName
            ? `${item.appName} · ${item.kannadaName}`
            : item.appName;
      const title = pickText(item.title, lang);
      const caption = pickText(item.caption, lang);
      const device = pickText(item.device, lang);

      return `
        <button
          type="button"
          class="gallery-item"
          style="--app-accent: ${escapeHtml(item.accent || "#6366f1")}"
          data-gallery-index="${index}"
          aria-label="${escapeHtml(title)} — ${escapeHtml(badgeLabel)}"
        >
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(title)}" class="gallery-thumb" loading="lazy" />
          <div class="gallery-meta">
            <div class="gallery-meta-top">
              <span class="badge">${escapeHtml(badgeLabel)}</span>
              ${device ? `<span class="device-tag">${escapeHtml(device)}</span>` : ""}
            </div>
            <h3 class="gallery-title">${escapeHtml(title)}</h3>
            <p class="gallery-caption">${escapeHtml(caption)}</p>
          </div>
        </button>
      `;
    })
    .join("");

  container.querySelectorAll("[data-gallery-index]").forEach((btn) => {
    btn.addEventListener("click", () => onOpenLightbox(galleryItems, Number(btn.dataset.galleryIndex)));
  });
}

export function renderAppModal(modalBody, app, lang, { onOpenLightbox }) {
  const accent = escapeHtml(app.accent || "#6366f1");
  const { primary, secondary } = getAppTitleParts(app, lang);
  const description = pickText(app.description, lang) || pickText(app.summary, lang);
  const platforms = pickText(app.platforms, lang) || [];
  const highlights = pickText(app.highlights, lang) || [];

  const shots = (app.screenshots || []).map((shot) => ({
    ...shot,
    appName: app.name,
    kannadaName: app.kannadaName,
    accent: app.accent,
  }));

  let activeShotIndex = 0;

  modalBody.innerHTML = `
    <div style="--app-accent: ${accent}">
      <div class="modal-header">
        <div class="app-identity">
          <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(primary)} icon" class="app-icon" width="52" height="52" />
          <div class="app-title-group">
            <h2 id="modalTitle" style="margin:0; font-size:1.5rem; font-weight:800;">
              ${escapeHtml(primary)}
              ${secondary ? `<span class="app-kannada">${escapeHtml(secondary)}</span>` : ""}
            </h2>
            <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="app-domain-link">
              ${escapeHtml(app.domain)} ↗
            </a>
          </div>
        </div>
        <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm app-launch-btn">
          ${escapeHtml(t(lang, "launchApp", primary))}
        </a>
      </div>

      ${
        shots.length
          ? `
        <div class="modal-hero-shot" id="modalHeroShot" title="${escapeHtml(t(lang, "clickToZoom"))}">
          <img id="modalHeroImg" src="${escapeHtml(shots[0].src)}" alt="${escapeHtml(pickText(shots[0].title, lang))}" />
          <div class="modal-shot-caption">
            <strong id="modalShotTitle">${escapeHtml(pickText(shots[0].title, lang))}</strong> —
            <span id="modalShotDesc">${escapeHtml(pickText(shots[0].caption, lang))}</span>
          </div>
        </div>
        ${
          shots.length > 1
            ? `
          <div class="modal-thumbs" id="modalThumbs">
            ${shots
              .map(
                (shot, idx) => `
                <button
                  type="button"
                  class="modal-thumb-btn ${idx === 0 ? "active" : ""}"
                  data-shot-idx="${idx}"
                  aria-label="${escapeHtml(pickText(shot.title, lang))}"
                >
                  <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(pickText(shot.title, lang))}" />
                </button>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }
      `
          : ""
      }

      <div class="modal-grid">
        <div>
          <h3 class="modal-section-title">${escapeHtml(t(lang, "modalOverview"))}</h3>
          <p style="margin:0 0 1rem; color:var(--text-secondary); font-size:0.95rem;">
            ${escapeHtml(description)}
          </p>
          <h3 class="modal-section-title">${escapeHtml(t(lang, "modalStack"))}</h3>
          <div class="chip-row" style="margin-bottom:0;">
            ${platforms.map((p) => `<span class="chip">${escapeHtml(p)}</span>`).join("")}
            ${(app.stack || []).map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>
        <div>
          <h3 class="modal-section-title">${escapeHtml(t(lang, "modalHighlights"))}</h3>
          <ul class="highlights-list">
            ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;

  if (shots.length) {
    const heroShotEl = modalBody.querySelector("#modalHeroShot");
    const heroImg = modalBody.querySelector("#modalHeroImg");
    const shotTitle = modalBody.querySelector("#modalShotTitle");
    const shotDesc = modalBody.querySelector("#modalShotDesc");

    heroShotEl?.addEventListener("click", () => onOpenLightbox(shots, activeShotIndex));

    modalBody.querySelectorAll("[data-shot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeShotIndex = Number(btn.dataset.shotIdx);
        const current = shots[activeShotIndex];
        heroImg.src = current.src;
        heroImg.alt = pickText(current.title, lang);
        shotTitle.textContent = pickText(current.title, lang);
        shotDesc.textContent = pickText(current.caption, lang);
        modalBody.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }
}
