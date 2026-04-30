import type { Config } from "tailwindcss";
import { theme } from "./lib/theme";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand palette (sourced from lib/theme.ts) ──────────────
        primary:      theme.colors.primary,
        "primary-light": theme.colors.primaryLight,
        "primary-dark":  theme.colors.primaryDark,
        accent:       theme.colors.accent,
        "accent-hover":  theme.colors.accentHover,
        surface:      theme.colors.surface,
        "page-bg":    theme.colors.background,
        "text-base":  theme.colors.textPrimary,
        "text-muted": theme.colors.textMuted,
        border:       theme.colors.border,
      },

      fontFamily: {
        sans: [theme.font.sans, "system-ui", "sans-serif"],
      },

      borderRadius: {
        card:   theme.radius.card,
        btn:    theme.radius.button,
        input:  theme.radius.input,
      },

      boxShadow: {
        card:       theme.shadow.card,
        "card-hover": theme.shadow.cardHover,
        nav:        theme.shadow.nav,
      },

      backgroundImage: {
        "hero-gradient":
          `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryLight} 60%, #2d3494 100%)`,
        "card-shine":
          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%)",
      },

      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
