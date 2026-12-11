/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#120D0A",
          900: "#1D1510",
          800: "#2B1F18",
          700: "#3D2C22",
        },
        parchment: {
          50: "#FBF8F3",
          100: "#F4EFE6",
          200: "#E7DEC8",
          300: "#D5C5A5",
        },
        brass: {
          300: "#DFC392",
          400: "#C8A464",
          500: "#AE8642",
          600: "#8A662B",
        },
        terracotta: {
          500: "#B85D3B",
          600: "#964628",
        },
        sage: {
          600: "#3D6B52",
          700: "#2C523E",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        editorial: "0 10px 30px -12px rgba(18, 13, 10, 0.08)",
        brass: "0 0 0 1px rgba(200, 164, 100, 0.35), 0 12px 28px -10px rgba(18, 13, 10, 0.14)",
      },
    },
  },
  plugins: [],
};
