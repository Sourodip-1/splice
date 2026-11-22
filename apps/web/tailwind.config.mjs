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
        border: "var(--border)",
        accent: "var(--accent)",
        saffron: {
          DEFAULT: "#E85D2A",
          hover: "#D24F1F",
          light: "#FDF0EB",
          subtle: "rgba(232, 93, 42, 0.12)",
        },
        alabaster: {
          bg: "#FAF9F6",
          surface: "#FFFFFF",
          subtle: "#F3F1EC",
          border: "#E7E5E0",
          ink: "#111111",
          muted: "#666560",
        },
        achromatic: {
          bg: "#000000",
          surface: "#0A0A0A",
          elevated: "#121212",
          border: "#262626",
          ink: "#FAFAFA",
          muted: "#8A8A8A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Instrument Serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
