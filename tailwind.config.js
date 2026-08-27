/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // Brand
        primary: "#F5C518",

        // Light theme
        dark: "#FFFFFF",
        darker: "#FAFAFA",
        card: "#FFFFFF",

        // Text
        light: "#171717",
        muted: "#64748B",

        // Borders
        border: "#E5E7EB",

        // Additional light-theme colors
        surface: "#F8F8F8",
        surface2: "#F3F4F6",
        heading: "#111111",
        body: "#475569",

        // Yellow variations
        "primary-light": "#FFF8D6",
        "primary-dark": "#D9A900",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },

      animation: {
        fadeIn: "fadeIn 0.6s ease forwards",
        slideUp: "slideUp 0.6s ease forwards",
        slideDown: "slideDown 0.4s ease forwards",
      },

      keyframes: {
        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },

        slideUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        slideDown: {
          "0%": {
            opacity: "0",
            transform: "translateY(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
    },
  },

  plugins: [],
};