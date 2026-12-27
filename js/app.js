import { DEFAULT_LANG, pickText, t } from "./i18n.js";
import {
  renderAppModal,
  renderAppsGrid,
  renderFilterPills,
  renderGalleryGrid,
} from "./render.js";

const THEME_KEY = "siritech_theme";
const LANG_KEY = "siritech_lang";

const state = {
  lang: DEFAULT_LANG,
  site: null,
  apps: [],
  searchQuery: "",
  activeCategory: "all",
  activeGalleryApp: "all",
  activeModalAppId: null,
  lightboxItems: [],
  lightboxIndex: 0,
};

const els = {
  siteTagline: document.getElementById("siteTagline"),
  aboutDescription: document.getElementById("aboutDescription"),
  searchInput: document.getElementById("searchInput"),
  categoryFilters: document.getElementById("categoryFilters"),
  appsGrid: document.getElementById("appsGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  galleryFilters: document.getElementById("galleryFilters"),
  galleryGrid: document.getElementById("galleryGrid"),
  themeToggle: document.getElementById("themeToggle"),
  langButtons: document.querySelectorAll("[data-lang-btn]"),
  openGalleryBtn: document.getElementById("openGalleryBtn"),
  openAboutBtn: document.getElementById("openAboutBtn"),
  footerAboutBtn: document.getElementById("footerAboutBtn"),
  appModal: document.getElementById("appModal"),
  modalBody: document.getElementById("modalBody"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  galleryModal: document.getElementById("galleryModal"),
  closeGalleryBtn: document.getElementById("closeGalleryBtn"),
  aboutModal: document.getElementById("aboutModal"),
  closeAboutBtn: document.getElementById("closeAboutBtn"),
  lightbox: document.getElementById("lightbox"),
  lightboxImg: document.getElementById("lightboxImg"),
  lightboxAppBadge: document.getElementById("lightboxAppBadge"),
  lightboxCounter: document.getElementById("lightboxCounter"),
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxDesc: document.getElementById("lightboxDesc"),
  lightboxClose: document.getElementById("lightboxClose"),
  lightboxPrev: document.getElementById("lightboxPrev"),
  lightboxNext: document.getElementById("lightboxNext"),
};

function syncBodyModalLock() {
  const anyOpen =
    !els.appModal.hidden ||
    !els.galleryModal.hidden ||
    !els.aboutModal.hidden ||
    !els.lightbox.hidden;
  document.body.classList.toggle("modal-open", anyOpen);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = saved === "dark" || saved === "light" ? saved : "light";
  applyTheme(preferred);

  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const icon = els.themeToggle.querySelector(".theme-icon");
  if (icon) {
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  state.lang = saved === "en" || saved === "kn" ? saved : DEFAULT_LANG;
  applyLanguageChrome();

  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.langBtn;
      if (nextLang === state.lang) return;
      state.lang = nextLang;
      localStorage.setItem(LANG_KEY, nextLang);
      applyLanguageChrome();
      rerenderAll();
    });
  });
}

function applyLanguageChrome() {
  const lang = state.lang;
  document.documentElement.lang = lang;
  document.title = t(lang, "pageTitle");
  els.themeToggle.title = t(lang, "themeToggleTitle");
  els.searchInput.placeholder = t(lang, "searchPlaceholder");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const translated = t(lang, key);
    if (translated) {
      node.textContent = translated;
    }
  });

  if (state.site?.tagline && els.siteTagline) {
    els.siteTagline.textContent = pickText(state.site.tagline, lang);
  }
  if (state.site?.description && els.aboutDescription) {
    els.aboutDescription.textContent = pickText(state.site.description, lang);
  }

  els.langButtons.forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function getCategoryKey(app) {
  return app.categoryId || pickText(app.category, "en");
}

function getFilteredApps() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.apps.filter((app) => {
    const matchesCategory = state.activeCategory === "all" || getCategoryKey(app) === state.activeCategory;
    if (!matchesCategory) return false;
    if (!q) return true;

    const haystack = [
      app.name,
      app.kannadaName,
      app.domain,
      pickText(app.category, "kn"),
      pickText(app.category, "en"),
      pickText(app.tagline, "kn"),
      pickText(app.tagline, "en"),
      pickText(app.summary, "kn"),
      pickText(app.summary, "en"),
      ...(pickText(app.platforms, "kn") || []),
      ...(pickText(app.platforms, "en") || []),
      ...(app.stack || []),
      ...(pickText(app.highlights, "kn") || []),
      ...(pickText(app.highlights, "en") || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function getGalleryItems() {
  const items = [];
  for (const app of state.apps) {
    if (state.activeGalleryApp !== "all" && app.id !== state.activeGalleryApp) continue;
    for (const shot of app.screenshots || []) {
      items.push({
        ...shot,
        appId: app.id,
        appName: app.name,
        kannadaName: app.kannadaName,
        accent: app.accent,
      });
    }
  }
  return items;
}

function refreshApps() {
  const categoryMap = new Map();
  for (const app of state.apps) {
    const key = getCategoryKey(app);
    if (!categoryMap.has(key)) {
      categoryMap.set(key, pickText(app.category, state.lang));
    }
  }

  const pills = [
    { value: "all", label: t(state.lang, "allCategories", state.apps.length) },
    ...[...categoryMap.entries()].map(([value, label]) => ({ value, label })),
  ];

  renderFilterPills(els.categoryFilters, pills, state.activeCategory, (value) => {
    state.activeCategory = value;
    refreshApps();
  });

  renderAppsGrid(els.appsGrid, els.emptyState, getFilteredApps(), state.lang, {
    onOpenApp: openAppModal,
  });
}

function refreshGallery() {
  const pills = [
    { value: "all", label: t(state.lang, "allApps") },
    ...state.apps.map((app) => ({
      value: app.id,
      label: state.lang === "kn" && app.kannadaName ? app.kannadaName : app.name,
    })),
  ];

  renderFilterPills(els.galleryFilters, pills, state.activeGalleryApp, (value) => {
    state.activeGalleryApp = value;
    refreshGallery();
  });

  renderGalleryGrid(els.galleryGrid, getGalleryItems(), state.lang, {
    onOpenLightbox: openLightbox,
  });
}

function rerenderAll() {
  refreshApps();
  refreshGallery();

  if (!els.appModal.hidden && state.activeModalAppId) {
    const app = state.apps.find((a) => a.id === state.activeModalAppId);
    if (app) {
      renderAppModal(els.modalBody, app, state.lang, { onOpenLightbox: openLightbox });
    }
  }
  if (!els.lightbox.hidden) {
    updateLightboxView();
  }
}

function openAppModal(appId) {
  const app = state.apps.find((a) => a.id === appId);
  if (!app) return;

  state.activeModalAppId = appId;
  renderAppModal(els.modalBody, app, state.lang, { onOpenLightbox: openLightbox });
  els.appModal.hidden = false;
  syncBodyModalLock();
  els.closeModalBtn.focus();
}

function closeAppModal() {
  els.appModal.hidden = true;
  state.activeModalAppId = null;
  syncBodyModalLock();
}

function openGalleryModal() {
  refreshGallery();
  els.galleryModal.hidden = false;
  syncBodyModalLock();
  els.closeGalleryBtn.focus();
}

function closeGalleryModal() {
  els.galleryModal.hidden = true;
  syncBodyModalLock();
}

function openAboutModal() {
  els.aboutModal.hidden = false;
  syncBodyModalLock();
  els.closeAboutBtn.focus();
}

function closeAboutModal() {
  els.aboutModal.hidden = true;
  syncBodyModalLock();
}

function openLightbox(items, index = 0) {
  if (!items.length) return;
  state.lightboxItems = items;
  state.lightboxIndex = index;
  updateLightboxView();
  els.lightbox.hidden = false;
  syncBodyModalLock();
  els.lightboxClose.focus();
}

function closeLightbox() {
  els.lightbox.hidden = true;
  syncBodyModalLock();
}

function stepLightbox(delta) {
  if (!state.lightboxItems.length) return;
  const total = state.lightboxItems.length;
  state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
  updateLightboxView();
}

function updateLightboxView() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;

  const lang = state.lang;
  const title = pickText(item.title, lang);
  const desc = pickText(item.caption, lang);
  const badgeText =
    lang === "kn" && item.kannadaName
      ? `${item.kannadaName} · ${item.appName}`
      : item.kannadaName
        ? `${item.appName} · ${item.kannadaName}`
        : item.appName;

  els.lightboxImg.src = item.src;
  els.lightboxImg.alt = title || item.appName;
  els.lightboxAppBadge.textContent = badgeText;
  els.lightboxAppBadge.style.setProperty("--app-accent", item.accent || "#6366f1");
  els.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
  els.lightboxTitle.textContent = title || "";
  els.lightboxDesc.textContent = desc || "";

  const single = state.lightboxItems.length <= 1;
  els.lightboxPrev.hidden = single;
  els.lightboxNext.hidden = single;
}

function wireEvents() {
  els.searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    refreshApps();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.searchQuery = "";
    state.activeCategory = "all";
    els.searchInput.value = "";
    refreshApps();
  });

  els.openGalleryBtn.addEventListener("click", openGalleryModal);
  els.closeGalleryBtn.addEventListener("click", closeGalleryModal);
  els.galleryModal.addEventListener("click", (event) => {
    if (event.target === els.galleryModal) closeGalleryModal();
  });

  els.openAboutBtn.addEventListener("click", openAboutModal);
  els.footerAboutBtn.addEventListener("click", openAboutModal);
  els.closeAboutBtn.addEventListener("click", closeAboutModal);
  els.aboutModal.addEventListener("click", (event) => {
    if (event.target === els.aboutModal) closeAboutModal();
  });

  els.closeModalBtn.addEventListener("click", closeAppModal);
  els.appModal.addEventListener("click", (event) => {
    if (event.target === els.appModal) closeAppModal();
  });

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  els.lightboxNext.addEventListener("click", () => stepLightbox(1));
  els.lightbox.addEventListener("click", (event) => {
    if (event.target === els.lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!els.lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (!els.appModal.hidden && event.key === "Escape") {
      closeAppModal();
      return;
    }
    if (!els.galleryModal.hidden && event.key === "Escape") {
      closeGalleryModal();
      return;
    }
    if (!els.aboutModal.hidden && event.key === "Escape") {
      closeAboutModal();
    }
  });
}

async function init() {
  initTheme();
  initLanguage();
  wireEvents();

  try {
    const response = await fetch("data/apps.json", { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`Failed to load app catalog (${response.status})`);
    }
    const catalog = await response.json();
    state.site = catalog.site || null;
    state.apps = Array.isArray(catalog.apps) ? catalog.apps : [];
    applyLanguageChrome();
    rerenderAll();
  } catch (error) {
    console.error(error);
    els.appsGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p>Unable to load <code>data/apps.json</code>. Serve this directory over HTTP (for example, <code>python3 -m http.server 8088</code>).</p>
      </div>
    `;
  }
}

init();
