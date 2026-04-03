// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EDIT THIS FILE TO CHANGE THEME
// - Colors: modify the `colors` section
// - Typography: modify the `fontFamily` section
// - Spacing/Radii: modify `borderRadius` and `spacing`
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── FONT FAMILIES ──────────────────────────────────
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },

      // ── BRAND COLORS ───────────────────────────────────
      // ONE accent color system — change `accent` to update entire theme.
      colors: {
        // Backgrounds
        canvas: "#F8F9FB",        // Page background
        surface: "#FFFFFF",       // Card/panel background
        "surface-raised": "#F3F4F7", // Elevated surface

        // Text
        "ink-primary": "#0D0E12",   // Primary text
        "ink-secondary": "#525866", // Secondary / muted text
        "ink-tertiary": "#9AA1B2",  // Placeholder / disabled

        // Borders
        "border-subtle": "#E8EAF0",  // Subtle dividers
        "border-default": "#D1D5E0", // Default borders

        // ── ACCENT COLOR (Blue) ─────────────────────────
        // To switch to purple: change these to purple hues
        accent: {
          DEFAULT: "#2563EB",   // Primary accent
          50:  "#EFF4FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#2563EB",       // Main
          600: "#1D4ED8",
          700: "#1E3A8A",
          800: "#1E3A8A",
          900: "#172554",
          foreground: "#FFFFFF",
        },

        // State colors
        success: {
          DEFAULT: "#16A34A",
          light: "#F0FDF4",
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#D97706",
          light: "#FFFBEB",
          foreground: "#FFFFFF",
        },
        danger: {
          DEFAULT: "#DC2626",
          light: "#FEF2F2",
          foreground: "#FFFFFF",
        },
      },

      // ── BORDER RADIUS ──────────────────────────────────
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "10px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
      },

      // ── SHADOWS ────────────────────────────────────────
      boxShadow: {
        "xs":  "0 1px 2px 0 rgb(0 0 0 / 0.04)",
        "sm":  "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
        "md":  "0 4px 6px -1px rgb(0 0 0 / 0.06), 0 2px 4px -2px rgb(0 0 0 / 0.06)",
        "lg":  "0 10px 15px -3px rgb(0 0 0 / 0.06), 0 4px 6px -4px rgb(0 0 0 / 0.06)",
        "xl":  "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.08)",
        "card": "0 0 0 1px rgb(0 0 0 / 0.04), 0 2px 8px rgb(0 0 0 / 0.06)",
        "card-hover": "0 0 0 1px rgb(37 99 235 / 0.15), 0 4px 16px rgb(0 0 0 / 0.08)",
        "panel": "0 0 0 1px rgb(0 0 0 / 0.06), 0 4px 24px rgb(0 0 0 / 0.08)",
      },

      // ── ANIMATION ──────────────────────────────────────
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "shimmer": {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out",
        "slide-in-left": "slide-in-left 0.25s ease-out",
        "shimmer": "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};

export default config;
