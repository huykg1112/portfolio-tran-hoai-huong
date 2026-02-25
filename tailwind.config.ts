import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2D6A4F",
          50: "#E8F5EE",
          100: "#C8E6D5",
          200: "#95CEB0",
          300: "#62B68B",
          400: "#3D9068",
          500: "#2D6A4F",
          600: "#245540",
          700: "#1A3F30",
          800: "#112A20",
          900: "#091510",
        },
        accent: {
          DEFAULT: "#F5C518",
          50: "#FFFBEA",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F5C518",
          600: "#D97706",
          700: "#B45309",
          800: "#92400E",
          900: "#78350F",
        },
        earth: {
          DEFAULT: "#8B5E3C",
          light: "#C4956A",
          dark: "#5C3D24",
        },
        water: {
          DEFAULT: "#4A90A4",
          light: "#7BB8CB",
          dark: "#2D6577",
        },
        cream: {
          DEFAULT: "#F8F4E9",
          dark: "#EDE8D5",
        },
        forest: "#1A3C2B",
      },
      fontFamily: {
        sans: ["Be Vietnam Pro", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      backgroundImage: {
        "rice-pattern": "url('/rice-pattern.svg')",
        "hero-gradient":
          "linear-gradient(135deg, #1A3C2B 0%, #2D6A4F 50%, #4A9068 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
