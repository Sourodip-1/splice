/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          subtle: "var(--card-subtle)",
          border: "var(--card-border)",
        },
        surface: "var(--card)",
        elevated: "var(--card-subtle)",
        border: "var(--border)",
        muted: "var(--muted)",
        ink: "var(--foreground)",
        saffron: {
          DEFAULT: "#E85D2A",
          hover: "#D24F1F",
          light: "#FDF0EB",
          subtle: "rgba(232, 93, 42, 0.12)",
        },
        rupee: {
          DEFAULT: "#652817",
          light: "#FDE68A",
          subtle: "rgba(101, 40, 23, 0.1)",
        },
        // Dynamic achromatic palette mapping directly to CSS custom properties
        achromatic: {
          bg: "var(--background)",
          surface: "var(--card)",
          elevated: "var(--card-subtle)",
          border: "var(--border)",
          ink: "var(--foreground)",
          muted: "var(--muted)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Instrument Serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
