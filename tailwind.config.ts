/** @type {import('tailwindcss').Config} */
import type { Config } from 'tailwindcss'

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    // Safelist commonly used classes for production
    safelist: [
        'animate-spin',
        'animate-pulse',
        'animate-bounce',
        'bg-primary-50',
        'bg-primary-100',
        'bg-primary-500',
        'bg-primary-600',
        'text-primary-600',
        'text-primary-700',
        'border-primary-300',
        'border-primary-500',
        // Impact color variants
        'bg-impact-50',
        'bg-impact-100',
        'bg-impact-200',
        'bg-impact-500',
        'bg-impact-600',
        'text-impact-600',
        'text-impact-700',
        'text-impact-800',
        'border-impact-200',
        'border-impact-300',
        // impacta color variants
        'bg-impacta-50',
        'bg-impacta-100',
        'bg-impacta-500',
        'bg-impacta-600',
        'text-impacta-600',
        'text-impacta-700',
        'border-impacta-300',
        'border-impacta-500',
        // Cyan accent variants
        'bg-cyan-accent-50',
        'bg-cyan-accent-100',
        'bg-cyan-accent-500',
        'text-cyan-accent-600',
        'text-cyan-accent-700',
        'border-cyan-accent-300',
        // impacta semantic classes
        'bg-impacta-blue',
        'text-impacta-blue',
        'text-impacta-cyan',
        'bg-impacta-dark-blue',
        'hover:bg-impacta-dark-blue',
        'hover:text-impacta-blue',
        'border-impacta-blue',
        'hover:border-impacta-blue',
        // Palette: alabaster & taupe
        'bg-alabaster',
        'text-taupe',
        'border-taupe',
        'border-taupe/30',
        'text-taupe/90',
    ],
    theme: {
        screens: {
            'xs': '475px',
            'sm': '640px',
            'md': '768px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1536px',
        },
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
            },
            colors: {
                // impacta palette: onyx, jungle teal, celadon, alabaster, taupe
                primary: {
                    50: '#f0f7f4',
                    100: '#e8f2ee',
                    200: '#c8e4d8',
                    300: '#a3d2be',
                    400: '#7abfa0',
                    500: '#5B9279', // jungle teal - main brand
                    600: '#4a7a63',
                    700: '#3d634f',
                    800: '#304c3d',
                    900: '#25352b',
                },
                navy: {
                    DEFAULT: '#5B9279', // jungle teal
                    light: '#5B927980', // 50% opacity
                    lighter: '#5B927933', // 20% opacity
                    dark: '#12130F', // onyx - dark sections
                },
                // Main brand palette
                impacta: {
                    DEFAULT: '#5B9279', // jungle teal
                    50: '#f0f7f4',
                    100: '#e8f2ee',
                    200: '#c8e4d8',
                    300: '#a3d2be',
                    400: '#7abfa0',
                    500: '#5B9279', // jungle teal
                    600: '#4a7a63',
                    700: '#3d634f',
                    800: '#304c3d',
                    900: '#12130F', // onyx
                    dark: '#12130F', // onyx
                },
                // Celadon accent
                'cyan-accent': {
                    DEFAULT: '#8FCB9B', // celadon
                    50: '#f4faf6',
                    100: '#e8f5ec',
                    200: '#d1ebdb',
                    300: '#b3ddc4',
                    400: '#8FCB9B',
                    500: '#8FCB9B', // celadon
                    600: '#73b083',
                    700: '#5a8f68',
                    800: '#456e51',
                    900: '#2d4a36',
                },
                // Semantic mappings
                'impacta-blue': '#5B9279', // jungle teal
                'impacta-cyan': '#8FCB9B', // celadon
                'impacta-dark-blue': '#12130F', // onyx
                // New palette tokens
                onyx: '#12130F',
                'jungle-teal': '#5B9279',
                celadon: '#8FCB9B',
                alabaster: '#EAE6E5',
                taupe: '#8F8073',
                secondary: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                },
                // Accent colors for highlights and calls-to-action
                accent: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
                // Success, warning, error states
                success: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                },
                warning: {
                    50: '#fffbeb',
                    100: '#fef3c7',
                    200: '#fde68a',
                    300: '#fcd34d',
                    400: '#fbbf24',
                    500: '#f59e0b',
                    600: '#d97706',
                    700: '#b45309',
                    800: '#92400e',
                    900: '#78350f',
                },
                error: {
                    50: '#fef2f2',
                    100: '#fee2e2',
                    200: '#fecaca',
                    300: '#fca5a5',
                    400: '#f87171',
                    500: '#ef4444',
                    600: '#dc2626',
                    700: '#b91c1c',
                    800: '#991b1b',
                    900: '#7f1d1d',
                },
                // Impact green - aligned with celadon
                impact: {
                    50: '#f4faf6',
                    100: '#e8f5ec',
                    200: '#d1ebdb',
                    300: '#b3ddc4',
                    400: '#8FCB9B', // celadon
                    500: '#5B9279', // jungle teal
                    600: '#4a7a63',
                    700: '#3d634f',
                    800: '#304c3d',
                    900: '#25352b',
                },
            },
            animation: {
                blob: "blob 7s infinite",
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'fadeIn': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0px)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(100%)' },
                    '100%': { transform: 'translateY(0%)' },
                },
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'brand-gradient': 'linear-gradient(135deg, #5B9279 0%, #8FCB9B 100%)', // jungle teal to celadon
                'brand-gradient-reverse': 'linear-gradient(135deg, #8FCB9B 0%, #5B9279 100%)',
                'brand-gradient-light': 'linear-gradient(135deg, #f0f7f4 0%, #e8f5ec 100%)',
                'hero-gradient': 'linear-gradient(rgba(18, 19, 15, 0.85), rgba(18, 19, 15, 0.95))', // onyx overlay
            },
            boxShadow: {
                'brand': '0 10px 25px -3px rgba(91, 146, 121, 0.15), 0 4px 6px -2px rgba(91, 146, 121, 0.08)',
                'brand-lg': '0 20px 25px -5px rgba(91, 146, 121, 0.15), 0 10px 10px -5px rgba(91, 146, 121, 0.08)',
                'brand-xl': '0 25px 50px -12px rgba(91, 146, 121, 0.2)',
                'accent': '0 10px 25px -3px rgba(143, 203, 155, 0.15), 0 4px 6px -2px rgba(143, 203, 155, 0.08)',
            }
        },
    },
    plugins: [],
} satisfies Config
