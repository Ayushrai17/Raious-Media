/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-dark': '#0b0e14',
                'bg-card': '#151820',
                'primary-blue': '#fbbf24',
                'accent-glow': 'rgba(251, 191, 36, 0.5)',
                'text-main': '#ffffff',
                'text-muted': '#9ca3af',
            },
            fontFamily: {
                main: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
