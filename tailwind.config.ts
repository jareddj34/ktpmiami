import type { Config } from "tailwindcss";

/**
 * Single Tailwind config for the site.
 * Brand colors live as CSS variables in src/app/globals.css — change them there,
 * not here. This file only maps those tokens to Tailwind class names.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        container: {
            center: true,
            padding: { DEFAULT: "1.25rem", md: "2rem" },
            screens: { "2xl": "1440px" },
        },
        extend: {
            fontFamily: {
                sans: ["var(--font-lato)", "system-ui", "sans-serif"],
            },
            colors: {
                // KTP brand tokens
                ktp: {
                    navy: token("ktp-navy"),
                    blue: token("ktp-blue"),
                    sky: token("ktp-sky"),
                    cyan: token("ktp-cyan"),
                    ink: token("ktp-ink"),
                    paper: token("ktp-paper"),
                    line: token("ktp-line"),
                    muted: token("ktp-muted"),
                },
                // shadcn/ui tokens (used by components/ui/*)
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },
            spacing: {
                section: "var(--space-section)",
                gutter: "var(--space-gutter)",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            transitionTimingFunction: {
                "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                scroll: {
                    to: { transform: "translate(calc(-50% - 0.5rem))" },
                },
                marquee: {
                    to: { transform: "translateX(-50%)" },
                },
                blink: {
                    "0%, 49%": { opacity: "1" },
                    "50%, 100%": { opacity: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                scroll: "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
                marquee: "marquee 60s linear infinite",
                blink: "blink 1.1s steps(1) infinite",
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require("@tailwindcss/aspect-ratio")],
};

export default config;
