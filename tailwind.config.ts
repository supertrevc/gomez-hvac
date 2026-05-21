import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fire palette — heating, urgency, primary CTAs
        fire: {
          400: "#FF8C42",
          500: "#FF6B1A",
          600: "#E55A0F",
          700: "#C2410C",
          yellow: "#FFC53D",
        },
        // Water palette — cooling, refrigeration, secondary actions
        water: {
          400: "#4FA8FF",
          500: "#1E90FF",
          600: "#0E7AE5",
          700: "#0066CC",
        },
        // Light backgrounds (primary site body)
        cream: "#FAF8F3",
        warm: "#F4F1E8",
        bone: "#E7E5E0",
        // Dark backgrounds (hero + final CTA only)
        ink: "#0A0A0A",
        charcoal: "#1A1A1A",
        // Text colors
        graphite: "#3F3F46",
        muted: "#71717A",
        "on-dark": "#FAFAFA",
        "on-dark-2": "#D4D4D8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "fire-water-gradient":
          "linear-gradient(90deg, #FF6B1A 0%, #FFC53D 35%, #4FA8FF 65%, #1E90FF 100%)",
        "fire-glow":
          "radial-gradient(circle at center, rgba(255, 107, 26, 0.25) 0%, transparent 70%)",
        "water-glow":
          "radial-gradient(circle at center, rgba(30, 144, 255, 0.25) 0%, transparent 70%)",
      },
      boxShadow: {
        "fire-glow": "0 10px 40px -10px rgba(255, 107, 26, 0.5)",
        "fire-glow-lg": "0 20px 60px -10px rgba(255, 107, 26, 0.6)",
        "water-glow": "0 10px 40px -10px rgba(30, 144, 255, 0.5)",
      },
      animation: {
        "fade-up": "fadeUp 600ms ease-out forwards",
        "ember-rise": "emberRise 9s linear infinite",
        "droplet-fall": "dropletFall 7s linear infinite",
        "phone-pulse": "phonePulse 4s ease-in-out infinite",
        "subtle-float": "subtleFloat 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        emberRise: {
          "0%": { transform: "translateY(100vh) translateX(0)", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.3" },
          "100%": {
            transform: "translateY(-10vh) translateX(20px)",
            opacity: "0",
          },
        },
        dropletFall: {
          "0%": { transform: "translateY(-10vh) translateX(0)", opacity: "0" },
          "10%": { opacity: "0.4" },
          "90%": { opacity: "0.3" },
          "100%": {
            transform: "translateY(110vh) translateX(-10px)",
            opacity: "0",
          },
        },
        phonePulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255, 107, 26, 0.45)" },
          "50%": { boxShadow: "0 0 0 14px rgba(255, 107, 26, 0)" },
        },
        subtleFloat: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
