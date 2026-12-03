/**
 * Design tokens for Tuitx. Loaded by app/globals.css via `@config`.
 * Theme-dependent colours (bg, surface, head, muted, line) point at CSS variables
 * that switch between light and dark in globals.css.
 * @type {import('tailwindcss').Config}
 */
const config = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./hooks/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#4F46E5", 300: "#A5B4FC", 400: "#6366F1", 600: "#4338CA" },
        violet: { DEFAULT: "#A855F7" },
        green: { DEFAULT: "#16A34A" },
        gold: { DEFAULT: "#F59E0B", 300: "#FCD34D" },
        blue: { DEFAULT: "#2563EB" },
        pink: { DEFAULT: "#EC4899" },
        slate: { DEFAULT: "#475569" },
        orange: { DEFAULT: "#EA580C" },
        bg: { DEFAULT: "var(--bg)", 2: "var(--bg-2)" },
        surface: "var(--surface)",
        line: "var(--border)",
        head: "var(--head)",
        muted: "var(--muted)",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "22px",
        btn: "12px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(12,15,29,.04), 0 8px 24px -12px rgba(12,15,29,.12)",
        lift: "0 2px 4px rgba(12,15,29,.04), 0 24px 48px -20px rgba(12,15,29,.22)",
        glow: "0 18px 40px -14px rgba(79,70,229,.45)",
        "glow-lg": "0 30px 70px -20px rgba(79,70,229,.6)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #6366F1 0%, #4F46E5 55%, #4338CA 100%)",
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 3.2s ease-in-out infinite",
        flow: "flow 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        "live-dot": "live-dot 1.4s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        "blob-slow": "blob 26s ease-in-out infinite reverse",
        caret: "caret 1s steps(1) infinite",
        skeleton: "skeleton 1.8s linear infinite",
      },
    },
  },
};

export default config;
