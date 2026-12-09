import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "75rem" } },
    extend: {
      fontFamily: {
        sans: ["Heebo", "system-ui", "sans-serif"],
        hand: ["KtavYad", "Heebo", "cursive"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        // Brand palette (from the original WordPress/Elementor global colors)
        peach: "hsl(var(--peach))",
        coral: "hsl(var(--coral))",
        blush: "hsl(var(--blush))",
        rose: "hsl(var(--rose))",
        sage: { DEFAULT: "hsl(var(--sage))", deep: "hsl(var(--sage-deep))" },
        sand: "hsl(var(--sand))",
        cream: "hsl(var(--cream))",
        tan: "hsl(var(--tan))",
        "rose-deep": "hsl(var(--rose-deep))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out",
        "fade-up": "fade-up 0.8s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
