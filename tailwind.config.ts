import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        linen: "#F4EFE8",
        "linen-soft": "#FAF7F2",
        charcoal: "#111111",
        "charcoal-muted": "#525252",
        brass: "#B08D57",
        "brass-dark": "#8D6E3F",
        hairline: "#E4DDD3",
        stone: "#EBE5DC",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      spacing: {
        section: "9rem",
        "section-sm": "7rem",
      },
      borderRadius: {
        gallery: "2px",
        subtle: "4px",
      },
      maxWidth: {
        gallery: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
