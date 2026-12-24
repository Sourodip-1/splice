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
          DEFAULT: "#0070F3",
          hover: "#0060DF",
          light: "#EBF5FF",
          subtle: "rgba(0, 112, 243, 0.10)",
        },
        rupee: {
          DEFAULT: "#52525B",
          light: "#F4F4F5",
          subtle: "rgba(82, 82, 91, 0.10)",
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
        serif: ["var(--font-serif)", "Geist", "Inter", "-apple-system", "sans-serif"],
        sans: ["var(--font-sans)", "Geist", "Inter", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "Geist Mono", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
