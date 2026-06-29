/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './src/**/*.{js,jsx,ts,tsx}',
        './public/index.html',
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: '1rem',
                sm: '1.5rem',
                lg: '2rem',
            },
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                border: 'var(--color-border)', /* slate-200 */
                input: 'var(--color-input)', /* slate-200 */
                ring: 'var(--color-ring)', /* blue-800 */
                background: 'var(--color-background)', /* slate-50 */
                foreground: 'var(--color-foreground)', /* slate-900 */
                primary: {
                    DEFAULT: 'var(--color-primary)', /* blue-800 */
                    foreground: 'var(--color-primary-foreground)', /* white */
                },
                secondary: {
                    DEFAULT: 'var(--color-secondary)', /* slate-500 */
                    foreground: 'var(--color-secondary-foreground)', /* white */
                },
                accent: {
                    DEFAULT: 'var(--color-accent)', /* sky-500 */
                    foreground: 'var(--color-accent-foreground)', /* white */
                },
                destructive: {
                    DEFAULT: 'var(--color-destructive)', /* red-600 */
                    foreground: 'var(--color-destructive-foreground)', /* white */
                },
                success: {
                    DEFAULT: 'var(--color-success)', /* emerald-600 */
                    foreground: 'var(--color-success-foreground)', /* white */
                },
                warning: {
                    DEFAULT: 'var(--color-warning)', /* amber-600 */
                    foreground: 'var(--color-warning-foreground)', /* white */
                },
                error: {
                    DEFAULT: 'var(--color-error)', /* red-600 */
                    foreground: 'var(--color-error-foreground)', /* white */
                },
                muted: {
                    DEFAULT: 'var(--color-muted)', /* slate-100 */
                    foreground: 'var(--color-muted-foreground)', /* slate-600 */
                },
                card: {
                    DEFAULT: 'var(--color-card)', /* white */
                    foreground: 'var(--color-card-foreground)', /* slate-900 */
                },
                popover: {
                    DEFAULT: 'var(--color-popover)', /* white */
                    foreground: 'var(--color-popover-foreground)', /* slate-900 */
                },
                text: {
                    primary: 'var(--color-text-primary)', /* slate-900 */
                    secondary: 'var(--color-text-secondary)', /* slate-600 */
                },
            },
            borderRadius: {
                lg: 'var(--radius-lg)', /* 12px */
                md: 'var(--radius-md)', /* 8px */
                sm: 'var(--radius-sm)', /* 6px */
            },
            fontFamily: {
                sans: ['"Inter"', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Courier New', 'monospace'],
            },
            fontSize: {
                'xs': ['0.875rem', { lineHeight: '1.25rem' }],
                'sm': ['1rem', { lineHeight: '1.5rem' }],
                'base': ['1.125rem', { lineHeight: '1.75rem' }],
                'lg': ['1.25rem', { lineHeight: '1.75rem' }],
                'xl': ['1.5rem', { lineHeight: '2rem' }],
                '2xl': ['1.875rem', { lineHeight: '2.25rem' }],
                '3xl': ['2.25rem', { lineHeight: '2.5rem' }],
                '4xl': ['3rem', { lineHeight: '1' }],
                '5xl': ['3.75rem', { lineHeight: '1' }],
            },
            boxShadow: {
                'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
                'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
                'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'shimmer': 'shimmer 1.5s infinite',
                'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-in-right': 'slide-in-right 0.3s ease-out',
                'slide-in-left': 'slide-in-left 0.3s ease-out',
                'fade-in': 'fade-in 0.3s ease-out',
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'pulse-subtle': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                },
                'slide-in-right': {
                    '0%': { transform: 'translateX(100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                'slide-in-left': {
                    '0%': { transform: 'translateX(-100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            zIndex: {
                '60': '60',
                '70': '70',
                '80': '80',
                '90': '90',
                '100': '100',
                '150': '150',
                '200': '200',
                '300': '300',
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
    ],
};