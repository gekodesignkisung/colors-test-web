/**
 * Fetch design tokens from a remote URL and generate globals.css
 *
 * Usage:
 *   node scripts/fetch-tokens.js <url>
 *   node scripts/fetch-tokens.js http://localhost:3009/share/C6kTf99E/tokens/json?space=oklch
 */

const fs = require("fs");
const path = require("path");

const TOKEN_URL =
  process.argv[2] ||
  "http://localhost:3009/share/C6kTf99E/tokens/json?space=oklch";

// ── Mapping: JSON structure → CSS variable name ──────────────────────
// Maps the nested JSON keys to our flat CSS custom property names.
// Format: { "category.subcategory.property": "--css-var-name" }

const TOKEN_MAP = {
  // Surface
  "surface.page.background-default": "--surface-page",
  "surface.subtle.background-default": "--surface-subtle",
  "surface.card.background-default": "--surface-card",
  "surface.card.background-hover": "--surface-card-hover",
  "surface.overlay.background-default": "--surface-overlay",
  "surface.inverse.background-default": "--surface-inverse",
  "surface.skeleton.background-default": "--surface-skeleton",
  "surface.backdrop.background-default": "--surface-backdrop",
  "surface.item.background-default": "--surface-item",
  "surface.item.background-hover": "--surface-item-hover",
  "surface.item.background-pressed": "--surface-item-pressed",
  "surface.item.background-selected": "--surface-item-selected",
  "surface.item.text-selected": "--surface-item-text-selected",

  // Border
  "border.subtle.border-default": "--border-subtle",
  "border.default.border-default": "--border-default",
  "border.strong.border-default": "--border-strong",
  "border.focus.border-default": "--border-focus",
  "border.inverse.border-default": "--border-inverse",

  // Text
  "text.primary.text-default": "--text-primary",
  "text.secondary.text-default": "--text-secondary",
  "text.tertiary.text-default": "--text-tertiary",
  "text.disabled.text-default": "--text-disabled",
  "text.inverse.text-default": "--text-inverse",
  "text.link.text-default": "--text-link",
  "text.link.text-hover": "--text-link-hover",
  "text.onAccent.text-default": "--text-onAccent",

  // Action Primary
  "action.primary.background-default": "--action-primary-bg",
  "action.primary.background-hover": "--action-primary-bg-hover",
  "action.primary.background-pressed": "--action-primary-bg-pressed",
  "action.primary.background-disabled": "--action-primary-bg-disabled",
  "action.primary.text-default": "--action-primary-text",
  "action.primary.text-hover": "--action-primary-text-hover",
  "action.primary.text-pressed": "--action-primary-text-pressed",
  "action.primary.text-disabled": "--action-primary-text-disabled",
  "action.primary.border-default": "--action-primary-border",

  // Action Secondary
  "action.secondary.background-default": "--action-secondary-bg",
  "action.secondary.background-hover": "--action-secondary-bg-hover",
  "action.secondary.background-pressed": "--action-secondary-bg-pressed",
  "action.secondary.background-disabled": "--action-secondary-bg-disabled",
  "action.secondary.text-default": "--action-secondary-text",
  "action.secondary.text-hover": "--action-secondary-text-hover",
  "action.secondary.text-pressed": "--action-secondary-text-pressed",
  "action.secondary.text-disabled": "--action-secondary-text-disabled",
  "action.secondary.border-default": "--action-secondary-border",

  // Action Tertiary
  "action.tertiary.background-default": "--action-tertiary-bg",
  "action.tertiary.background-hover": "--action-tertiary-bg-hover",
  "action.tertiary.background-pressed": "--action-tertiary-bg-pressed",
  "action.tertiary.background-disabled": "--action-tertiary-bg-disabled",
  "action.tertiary.text-default": "--action-tertiary-text",
  "action.tertiary.text-hover": "--action-tertiary-text-hover",
  "action.tertiary.text-pressed": "--action-tertiary-text-pressed",
  "action.tertiary.text-disabled": "--action-tertiary-text-disabled",
  "action.tertiary.border-default": "--action-tertiary-border",

  // Action Ghost
  "action.ghost.background-default": "--action-ghost-bg",
  "action.ghost.background-hover": "--action-ghost-bg-hover",
  "action.ghost.text-default": "--action-ghost-text",

  // Action Destructive
  "action.destructive.background-default": "--action-destructive-bg",
  "action.destructive.background-hover": "--action-destructive-bg-hover",
  "action.destructive.background-pressed": "--action-destructive-bg-pressed",
  "action.destructive.background-disabled": "--action-destructive-bg-disabled",
  "action.destructive.text-default": "--action-destructive-text",
  "action.destructive.text-hover": "--action-destructive-text-hover",
  "action.destructive.text-pressed": "--action-destructive-text-pressed",
  "action.destructive.text-disabled": "--action-destructive-text-disabled",

  // Input
  "input.default.background-default": "--input-bg",
  "input.default.background-focus": "--input-bg-focus",
  "input.default.background-disabled": "--input-bg-disabled",
  "input.default.border-default": "--input-border",
  "input.default.border-focus": "--input-border-focus",
  "input.default.border-error": "--input-border-error",
  "input.default.border-disabled": "--input-border-disabled",
  "input.default.text-default": "--input-text",
  "input.default.text-placeholder": "--input-text-placeholder",
  "input.default.text-disabled": "--input-text-disabled",

  // Feedback
  "feedback.info.background-default": "--feedback-info-bg",
  "feedback.info.background-bold": "--feedback-info-bold",
  "feedback.info.border-default": "--feedback-info-border",
  "feedback.info.text-default": "--feedback-info-text",

  "feedback.success.background-default": "--feedback-success-bg",
  "feedback.success.background-bold": "--feedback-success-bold",
  "feedback.success.border-default": "--feedback-success-border",
  "feedback.success.text-default": "--feedback-success-text",

  "feedback.warning.background-default": "--feedback-warning-bg",
  "feedback.warning.background-bold": "--feedback-warning-bold",
  "feedback.warning.border-default": "--feedback-warning-border",
  "feedback.warning.text-default": "--feedback-warning-text",

  "feedback.error.background-default": "--feedback-error-bg",
  "feedback.error.background-bold": "--feedback-error-bold",
  "feedback.error.border-default": "--feedback-error-border",
  "feedback.error.text-default": "--feedback-error-text",

  // Brand
  "brand.accent.background-default": "--brand-accent-bg",
  "brand.accent.background-hover": "--brand-accent-bg-hover",
  "brand.solid.background-default": "--brand-solid-bg",
  "brand.solid.background-hover": "--brand-solid-bg-hover",
  "brand.solid.text-default": "--brand-solid-text",
  "brand.subtle.text-default": "--brand-subtle-text",
  "brand.muted.text-default": "--brand-muted-text",

  // Nav
  "nav.default.background-default": "--nav-bg",
  "nav.default.border-default": "--nav-border",
  "nav.item.background-default": "--nav-item-bg",
  "nav.item.background-hover": "--nav-item-bg-hover",
  "nav.item.background-active": "--nav-item-bg-active",
  "nav.item.text-default": "--nav-item-text",
  "nav.item.text-active": "--nav-item-text-active",

  // Dataviz
  "dataviz.series1.background-default": "--dataviz-1",
  "dataviz.series2.background-default": "--dataviz-2",
  "dataviz.series3.background-default": "--dataviz-3",
  "dataviz.series4.background-default": "--dataviz-4",
  "dataviz.series5.background-default": "--dataviz-5",
  "dataviz.series6.background-default": "--dataviz-6",
};

// ── Flatten JSON tokens ──────────────────────────────────────────────

function flattenTokens(obj, prefix = "") {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && value.$type === "color") {
      result[path] = { light: value.$value, dark: value.$valueDark || value.$value };
    } else if (typeof value === "object" && value !== null) {
      Object.assign(result, flattenTokens(value, path));
    }
  }
  return result;
}

// ── Build CSS ────────────────────────────────────────────────────────

function buildCSS(flatTokens) {
  const lightVars = [];
  const darkVars = [];
  const missing = [];

  for (const [jsonPath, cssVar] of Object.entries(TOKEN_MAP)) {
    const token = flatTokens[jsonPath];
    if (!token) {
      missing.push(jsonPath);
      continue;
    }
    lightVars.push(`  ${cssVar}: ${token.light};`);
    darkVars.push(`  ${cssVar}: ${token.dark};`);
  }

  if (missing.length > 0) {
    console.warn(`⚠ Missing tokens (${missing.length}):`);
    missing.forEach((m) => console.warn(`  - ${m}`));
  }

  return { lightVars, darkVars };
}

// ── Static CSS (animations, utilities, etc.) ─────────────────────────

const STATIC_CSS = `
html,
body {
  background-color: var(--surface-page);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  font-feature-settings: "ss01", "ss02", "cv01", "cv03";
  letter-spacing: -0.01em;
  overflow-x: hidden;
}

.scrollbar-hide {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

* {
  border-color: var(--border-subtle);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-up {
  animation: fadeUp 0.8s ease-out forwards;
}

.gradient-text {
  background: linear-gradient(
    135deg,
    var(--brand-solid-bg) 0%,
    var(--action-primary-bg-pressed) 50%,
    var(--brand-subtle-text) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-bg {
  background:
    radial-gradient(
      ellipse 80% 50% at 20% 20%,
      color-mix(in srgb, var(--brand-solid-bg) 28%, transparent),
      transparent 60%
    ),
    radial-gradient(
      ellipse 60% 50% at 80% 60%,
      color-mix(in srgb, var(--brand-subtle-text) 60%, transparent),
      transparent 60%
    ),
    radial-gradient(
      ellipse 50% 40% at 50% 100%,
      color-mix(in srgb, var(--action-primary-bg) 18%, transparent),
      transparent 60%
    ),
    var(--surface-inverse);
  color: var(--text-inverse);
}

.hero-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(
    ellipse 80% 60% at 50% 30%,
    black 40%,
    transparent 80%
  );
  -webkit-mask-image: radial-gradient(
    ellipse 80% 60% at 50% 30%,
    black 40%,
    transparent 80%
  );
}

.hero-text-gradient {
  background: linear-gradient(
    135deg,
    #ffffff 0%,
    color-mix(in srgb, var(--brand-solid-bg-hover) 40%, white) 40%,
    var(--brand-subtle-text) 80%,
    var(--brand-solid-bg) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

@keyframes floatOrb1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -40px) scale(1.05); }
  66% { transform: translate(-20px, 30px) scale(0.97); }
}

@keyframes floatOrb2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-40px, 30px) scale(1.08); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.orb-1 { animation: floatOrb1 18s ease-in-out infinite; }
.orb-2 { animation: floatOrb2 22s ease-in-out infinite; }

.hero-badge-shimmer {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05) 0%,
    color-mix(in srgb, var(--text-link) 18%, transparent) 50%,
    rgba(255, 255, 255, 0.05) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}

@keyframes ticker {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.ticker-track {
  animation: ticker 30s linear infinite;
}

@keyframes skeletonPulse {
  0%, 100% { background-color: var(--surface-skeleton); }
  50% { background-color: var(--surface-card-hover); }
}

.skeleton {
  animation: skeletonPulse 1.6s ease-in-out infinite;
}

.focus-ring:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}`;

// ── Main ─────────────────────────────────────────────────────────────

async function main() {
  console.log(`🔗 Fetching tokens from: ${TOKEN_URL}`);

  const res = await fetch(TOKEN_URL);
  if (!res.ok) {
    console.error(`❌ Failed to fetch: ${res.status} ${res.statusText}`);
    process.exit(1);
  }

  const json = await res.json();
  const flat = flattenTokens(json);
  const { lightVars, darkVars } = buildCSS(flat);

  const css = `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
${lightVars.join("\n")}
}

.dark {
${darkVars.join("\n")}
}
${STATIC_CSS}
`;

  const outPath = path.resolve(__dirname, "../app/globals.css");
  fs.writeFileSync(outPath, css, "utf-8");

  console.log(`✅ Generated ${outPath}`);
  console.log(`   Light: ${lightVars.length} tokens, Dark: ${darkVars.length} tokens`);
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
