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
        // New divino color variants
        'bg-divino-50',
        'bg-divino-100',
        'bg-divino-500',
        'bg-divino-600',
        'text-divino-600',
        'text-divino-700',
        'border-divino-300',
        'border-divino-500',
        // Cyan accent variants
        'bg-cyan-accent-50',
        'bg-cyan-accent-100',
        'bg-cyan-accent-500',
        'text-cyan-accent-600',
        'text-cyan-accent-700',
        'border-cyan-accent-300',
        // Exact Astro color classes
        'bg-divino-blue',
        'text-divino-blue',
        'text-divino-cyan',
        'bg-divino-dark-blue',
        'hover:bg-divino-dark-blue',
        'hover:text-divino-blue',
        'border-divino-blue',
        'hover:border-divino-blue',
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
                // Brand colors - Updated with new É Divino colors
                primary: {
                    50: '#f0f8ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#001b52', // New divino-blue as primary
                    600: '#001647',
                    700: '#001340',
                    800: '#001038',
                    900: '#000d30',
                },
                // Updated navy blue with new divino-blue color
                navy: {
                    DEFAULT: '#001b52', // New divino-blue
                    light: '#001b5280', // 50% opacity
                    lighter: '#001b5233', // 20% opacity
                    dark: '#001541', // divino-dark-blue for hover states
                },
                // New divino blue palette for comprehensive usage
                divino: {
                    DEFAULT: '#001b52', // divino-blue
                    50: '#f0f5ff',
                    100: '#e0ebff',
                    200: '#c7d8ff',
                    300: '#a3bdff',
                    400: '#8299ff',
                    500: '#001b52', // Main divino-blue
                    600: '#001647',
                    700: '#001340',
                    800: '#001038',
                    900: '#000d30',
                    dark: '#001541', // divino-dark-blue
                },
                // New cyan accent color from Astro design
                'cyan-accent': {
                    DEFAULT: '#00bfb2', // divino-cyan
                    50: '#f0fffe',
                    100: '#ccfffe',
                    200: '#99fffd',
                    300: '#5efdfa',
                    400: '#2cebf0',
                    500: '#00bfb2', // Main divino-cyan
                    600: '#009e94',
                    700: '#007d76',
                    800: '#006359',
                    900: '#005049',
                },
                // Exact Astro color mappings for compatibility
                'divino-blue': '#001b52',
                'divino-cyan': '#00bfb2', 
                'divino-dark-blue': '#001541',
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
                // Impact green for sustainability, growth, and positive impact indicators
                impact: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#00b050', // Primary impact green
                    600: '#009a44',
                    700: '#008a3a',
                    800: '#007a30',
                    900: '#006a26',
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
                'brand-gradient': 'linear-gradient(135deg, #001b52 0%, #00bfb2 100%)', // Updated with new colors
                'brand-gradient-reverse': 'linear-gradient(135deg, #00bfb2 0%, #001b52 100%)', // Updated with new colors
                'brand-gradient-light': 'linear-gradient(135deg, #f0f5ff 0%, #e0ebff 100%)', // Updated with new colors
                'hero-gradient': 'linear-gradient(rgba(0, 29, 90, 0.85), rgba(0, 29, 90, 0.95))', // From Astro design
            },
            boxShadow: {
                'brand': '0 10px 25px -3px rgba(0, 27, 82, 0.1), 0 4px 6px -2px rgba(0, 27, 82, 0.05)', // Updated with new color
                'brand-lg': '0 20px 25px -5px rgba(0, 27, 82, 0.1), 0 10px 10px -5px rgba(0, 27, 82, 0.04)', // Updated with new color
                'brand-xl': '0 25px 50px -12px rgba(0, 27, 82, 0.25)', // Updated with new color
                'accent': '0 10px 25px -3px rgba(0, 191, 178, 0.1), 0 4px 6px -2px rgba(0, 191, 178, 0.05)', // Updated with cyan accent
            }
        },
    },
    plugins: [],
} satisfies Config
