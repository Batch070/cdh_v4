/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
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
                chd: {
                    50: '#fef7f0',
                    100: '#fdebd6',
                    200: '#fad5a8',
                    300: '#f7b970',
                    400: '#f49636',
                    500: '#f27c14',
                    600: '#e3630a',
                    700: '#bc4c0b',
                    800: '#963d10',
                    900: '#7a3410',
                },
                brown: {
                    50: '#fdf8f4',
                    100: '#f5e6d8',
                    200: '#e8c9ad',
                    300: '#d4a373',
                    400: '#c4844a',
                    500: '#a36a32',
                    600: '#8b5528',
                    700: '#6b4020',
                    800: '#4a2c16',
                    900: '#3d1c0a',
                },
                cream: {
                    50: '#fffcf7',
                    100: '#fef9f0',
                    200: '#fdf0de',
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'Georgia', 'serif'],
                sans: ['"Inter"', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
