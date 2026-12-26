/**
 * Bilingual UI dictionary (Kannada default + English) and text-picking helper.
 */

export const DEFAULT_LANG = "kn";

export const UI_STRINGS = {
  kn: {
    pageTitle: "ಸಿರಿಟೆಕ್ (SiriTech) — siritech.cc ನಲ್ಲಿ ಹೋಸ್ಟ್ ಮಾಡಲಾದ ಆ್ಯಪ್‌ಗಳು",
    brandName: "ಸಿರಿಟೆಕ್",
    navApps: "ಆ್ಯಪ್‌ಗಳು",
    navGallery: "ಗ್ಯಾಲರಿ",
    navArchitecture: "ವಿನ್ಯಾಸ",
    themeToggleTitle: "ಬೆಳಕು / ಕತ್ತಲೆ ಥೀಮ್ ಬದಲಿಸಿ",
    heroPill: "ಸ್ವಂತ-ಹೋಸ್ಟ್ ಆ್ಯಪ್ ಸಂಗ್ರಹ · siritech.cc",
    heroTitleBefore: "ದೈನಂದಿನ ಬದುಕಿಗೆ ",
    heroTitleHighlight: "ಕಾಳಜಿಯಿಂದ ರೂಪಿಸಿದ",
    heroTitleAfter: "ಸ್ವಂತ-ಹೋಸ್ಟ್ ಆ್ಯಪ್‌ಗಳು.",
    ctaExplore: "ಆ್ಯಪ್‌ಗಳನ್ನು ನೋಡಿ",
    ctaGallery: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಗ್ಯಾಲರಿ",
    statApps: "ಹೋಸ್ಟ್ ಮಾಡಿದ ಆ್ಯಪ್‌ಗಳು",
    statCategories: "ವಿಭಾಗಗಳು",
    statScreens: "ಗ್ಯಾಲರಿ ಚಿತ್ರಗಳು",
    appsEyebrow: "ಹೋಸ್ಟ್ ಮಾಡಲಾದ ಅಪ್ಲಿಕೇಶನ್‌ಗಳು",
    appsTitle: "ಆ್ಯಪ್ ಪರಿಚಯ",
    appsNote: "ಪೂರ್ಣ ವಿವರ, ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಗ್ಯಾಲರಿಗಾಗಿ ಯಾವುದೇ ಆ್ಯಪ್ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    searchPlaceholder: "ಆ್ಯಪ್ ಹೆಸರು, ಕನ್ನಡ ಶೀರ್ಷಿಕೆ ಅಥವಾ ವೈಶಿಷ್ಟ್ಯದಿಂದ ಹುಡುಕಿ…",
    allCategories: (count) => `ಎಲ್ಲಾ (${count})`,
    allApps: "ಎಲ್ಲಾ ಆ್ಯಪ್‌ಗಳು",
    emptyMessage: "ನಿಮ್ಮ ಹುಡುಕಾಟ ಅಥವಾ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಆ್ಯಪ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    resetFilters: "ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ",
    screenshotSingular: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
    screenshotPlural: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು",
    viewLabel: "ನೋಡಿ",
    detailsAndGallery: "ವಿವರ ಮತ್ತು ಗ್ಯಾಲರಿ",
    openApp: "ಆ್ಯಪ್ ತೆರೆಯಿರಿ ↗",
    launchApp: (name) => `${name} ತೆರೆಯಿರಿ ↗`,
    galleryEyebrow: "ದೃಶ್ಯ ಪರಿಚಯ",
    galleryTitle: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಮತ್ತು ಗ್ಯಾಲರಿ",
    archEyebrow: "ದೀರ್ಘಕಾಲಿಕ ವಿನ್ಯಾಸ",
    archTitle: "ಸಿರಿಟೆಕ್ ತಂತ್ರಜ್ಞಾನ",
    archNote: "ಪ್ರತಿ ಸಬ್‌ಡೊಮೇನ್‌ನಲ್ಲೂ ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ ನೀಡುವ ಒಂದೇ ಸ್ಥಿರ ವಿನ್ಯಾಸ.",
    pillar1Title: "ಸ್ವಂತ-ಹೋಸ್ಟ್ ಮತ್ತು ಗೌಪ್ಯತೆ",
    pillar1Body: "ನಿಮ್ಮ ಎಲ್ಲಾ ಡೇಟಾ ಮನೆಯ ಕಂಪ್ಯೂಟರ್‌ನ SQLite ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ — OCI Caddy HTTPS, ರಿವರ್ಸ್ SSH ಮತ್ತು age-ಎನ್‌ಕ್ರಿಪ್ಟ್ ಬ್ಯಾಕಪ್ ಸಹಿತ.",
    pillar2Title: "ವೇಗವಾದ, ಹಗುರ ಇಂಟರ್‌ಫೇಸ್",
    pillar2Body: "Vanilla ES Modules ಆಧಾರಿತ ವೇಗದ ವೆಬ್ ಇಂಟರ್‌ಫೇಸ್ ಜೊತೆಗೆ, ಅಗತ್ಯವಿರುವೆಡೆ Kotlin ಮತ್ತು Jetpack Compose ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್‌ಗಳು.",
    pillar3Title: "ಹೊಸ ಆ್ಯಪ್ ಸೇರಿಸಲು ಸುಲಭ",
    pillar3Body: "ಈ ಪುಟವು ನೇರವಾಗಿ data/apps.json ನಿಂದ ಮಾಹಿತಿ ಪಡೆಯುತ್ತದೆ. ಹೊಸ *.siritech.cc ಆ್ಯಪ್ ಸೇರಿಸಲು ಒಂದೇ ನಮೂದು ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಫೋಲ್ಡರ್ ಸಾಕು.",
    footerMeta: "ವೈಯಕ್ತಿಕ ಸ್ವಂತ-ಹೋಸ್ಟ್ ತಂತ್ರಾಂಶ ಸಂಗ್ರಹ · ಕರ್ನಾಟಕದಲ್ಲಿ ರೂಪಿಸಲಾಗಿದೆ",
    modalOverview: "ಪರಿಚಯ",
    modalStack: "ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ವೇದಿಕೆಗಳು",
    modalHighlights: "ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು",
    clickToZoom: "ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
  },
  en: {
    pageTitle: "SiriTech — Self-Hosted Apps on siritech.cc",
    brandName: "SiriTech",
    navApps: "Apps",
    navGallery: "Gallery",
    navArchitecture: "Architecture",
    themeToggleTitle: "Toggle Light / Dark theme",
    heroPill: "Self-Hosted App Suite · siritech.cc",
    heroTitleBefore: "Everyday tools, ",
    heroTitleHighlight: "built with craft",
    heroTitleAfter: "& hosted at home.",
    ctaExplore: "Explore Apps",
    ctaGallery: "Browse Screenshots",
    statApps: "Hosted Apps",
    statCategories: "Categories",
    statScreens: "Gallery Screens",
    appsEyebrow: "Hosted Applications",
    appsTitle: "App Showcase",
    appsNote: "Click any app card for full details, feature highlights, and its screenshot gallery.",
    searchPlaceholder: "Search apps by name, Kannada title, or feature…",
    allCategories: (count) => `All (${count})`,
    allApps: "All Apps",
    emptyMessage: "No apps match your search or filter.",
    resetFilters: "Reset Filters",
    screenshotSingular: "screenshot",
    screenshotPlural: "screenshots",
    viewLabel: "View",
    detailsAndGallery: "Details & Gallery",
    openApp: "Open App ↗",
    launchApp: (name) => `Launch ${name} ↗`,
    galleryEyebrow: "Visual Tour",
    galleryTitle: "Screenshots & Gallery",
    archEyebrow: "Built to Last",
    archTitle: "The SiriTech Stack",
    archNote: "Consistent, privacy-first engineering shared across every subdomain.",
    pillar1Title: "Self-Hosted & Private",
    pillar1Body: "All data stays on home hardware in SQLite databases, fronted securely over HTTPS via OCI Caddy and reverse SSH tunnels, with age-encrypted backups.",
    pillar2Title: "Zero-Bloat Interfaces",
    pillar2Body: "Fast, responsive web frontends crafted with Vanilla ES Modules alongside native Kotlin & Jetpack Compose Android apps where mobile ergonomics matter.",
    pillar3Title: "Easy to Expand",
    pillar3Body: "This portal reads directly from data/apps.json. Launching a new app on *.siritech.cc takes one catalog entry and a folder of screenshots.",
    footerMeta: "Personal self-hosted software suite · Crafted in Karnataka",
    modalOverview: "Overview",
    modalStack: "Stack & Platforms",
    modalHighlights: "Key Highlights",
    clickToZoom: "Click to open fullscreen lightbox",
  },
};

export function t(lang, key, ...args) {
  const dict = UI_STRINGS[lang] || UI_STRINGS[DEFAULT_LANG];
  const value = dict[key] ?? UI_STRINGS.en[key] ?? "";
  return typeof value === "function" ? value(...args) : value;
}

/**
 * Picks a localized string (or array of strings) from either a plain value
 * or a `{ kn: ..., en: ... }` bilingual object.
 */
export function pickText(value, lang) {
  if (value == null) return "";
  if (typeof value === "string" || Array.isArray(value)) return value;
  if (typeof value === "object") {
    return value[lang] ?? value[DEFAULT_LANG] ?? value.en ?? Object.values(value)[0] ?? "";
  }
  return String(value);
}
