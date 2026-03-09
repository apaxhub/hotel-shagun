import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1F2937",
                accent: "#C9A66B",
                "accent-hover": "#B8935A",
                "accent-light": "#F5EDD8",
                background: "#FAF7F2",
                cream: "#FAF7F2",
                "border-warm": "#E8E0D0",
                surface: "#FFFFFF",
                "text-primary": "#1F2937",
                "text-on-dark": "#FAF7F2",
                "text-muted": "#6B7280"
            },
            fontFamily: {
                display: ["var(--font-cormorant)", "serif"],
                sans: ["var(--font-jakarta)", "sans-serif"],
            },
            boxShadow: {
                card: "0 4px 24px rgba(31,41,55,0.07)",
                "card-hover": "0 12px 40px rgba(31,41,55,0.14)",
                "gold-glow": "0 0 0 2px rgba(201,166,107,0.5)",
                "sticky-bar": "0 -4px 20px rgba(31,41,55,0.12)",
            },
        },
    },
    plugins: [],
};
export default config;
