import { pickText, t } from "./i18n.js";

/**
 * DOM rendering helpers for the SiriTech poster wall, gallery modal, app detail modal, and lightbox.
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
      const posterSrc = app.poster || app.screenshots?.[0]?.src || app.icon;
      const accent = escapeHtml(app.accent || "#6366f1");
      const { primary, secondary } = getAppTitleParts(app, lang);
      const tagline = pickText(app.tagline, lang) || pickText(app.summary, lang);
      const categoryLabel = pickText(app.category, lang);

      return `
        <article class="poster-card" style="--app-accent: ${accent}">
          <div class="poster-art-wrap">
            <button
              type="button"
              class="poster-trigger"
              data-open-app="${escapeHtml(app.id)}"
              aria-label="${escapeHtml(primary)} — ${escapeHtml(t(lang, "detailsAndGallery"))}"
            >
              <img
                src="${escapeHtml(posterSrc)}"
                alt="${escapeHtml(primary)}"
                class="poster-art-img"
                loading="lazy"
              />
            </button>
            <span class="poster-cat-pill">${escapeHtml(categoryLabel)}</span>
            <a
              href="${escapeHtml(app.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="poster-open-pill"
              aria-label="${escapeHtml(t(lang, "launchApp", primary))}"
            >
              ${escapeHtml(t(lang, "openShort"))}
            </a>
          </div>

          <button
            type="button"
            class="poster-meta-btn"
            data-open-app="${escapeHtml(app.id)}"
          >
            <div class="poster-title-row">
              <img src="${escapeHtml(app.icon)}" alt="" class="poster-mini-icon" width="28" height="28" />
              <h2 class="poster-title">
                <span>${escapeHtml(primary)}</span>
                ${secondary ? `<span class="poster-secondary">${escapeHtml(secondary)}</span>` : ""}
              </h2>
            </div>
            <p class="poster-tagline">${escapeHtml(tagline)}</p>
          </button>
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
            <h2 id="modalTitle" class="modal-app-title">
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
          <p class="modal-overview-text">
            ${escapeHtml(description)}
          </p>
          <h3 class="modal-section-title">${escapeHtml(t(lang, "modalStack"))}</h3>
          <div class="chip-row">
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
