/**
 * ─────────────────────────────────────────────
 *  SAMOON TECHNOLOGY — CENTRAL THEME CONFIG
 *  Change anything here and it propagates everywhere.
 * ─────────────────────────────────────────────
 */

export const theme = {
  colors: {
    /** Primary brand navy — used for navbar, buttons, headings */
    primary: "#101351",
    /** Slightly lighter navy for hover states / gradients */
    primaryLight: "#1a1f7a",
    /** Deep navy for footer / dark sections */
    primaryDark: "#0a0d38",
    /** Accent gold — CTAs, badges, highlights */
    accent: "#F5A623",
    /** Accent hover */
    accentHover: "#e09415",
    /** Page background */
    background: "#F7F8FC",
    /** Card / surface white */
    surface: "#FFFFFF",
    /** Subtle border */
    border: "#E8EAF2",
    /** Body text */
    textPrimary: "#0F1132",
    /** Muted / secondary text */
    textMuted: "#6B7280",
    /** Success green */
    success: "#16A34A",
    /** Error red */
    error: "#DC2626",
  },

  font: {
    /** Primary font — change here to swap globally */
    sans: "Manrope",
    /** RTL fallback */
    rtl: "Noto Naskh Arabic",
  },

  radius: {
    card: "1rem",       // rounded-2xl
    button: "0.625rem", // rounded-lg
    input: "0.625rem",
    badge: "9999px",    // rounded-full
  },

  shadow: {
    card: "0 1px 3px 0 rgb(16 19 81 / 0.06), 0 4px 16px -2px rgb(16 19 81 / 0.08)",
    cardHover: "0 8px 32px -4px rgb(16 19 81 / 0.18)",
    nav: "0 2px 16px 0 rgb(16 19 81 / 0.12)",
  },
} as const;

export type Theme = typeof theme;
