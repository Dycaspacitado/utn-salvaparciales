/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        salva: {
          // Warm Amber Dark Mode
          darkBg: '#0d0f12',
          darkSurface: '#12151a',
          darkCard: '#171a21',
          darkBorder: '#262a34',
          amber: '#f59e0b',
          amberHover: '#d97706',
          amberGlow: '#fbbf24',
          
          // Editorial Crisp Light Mode (Figma Spec)
          blue: '#0066cc',
          blueHover: '#0052a3',
          blueLight: '#eff6ff',
          blueBorder: '#bfdbfe',
          blueDark: '#1d4ed8',
          lightBg: '#ffffff',
          lightSurface: '#ffffff',
          lightCard: '#ffffff',
          lightBorder: '#e2e8f0',
          navy: '#0f172a',
          navyMuted: '#334155',
        },
        physics: {
          cyan: '#38bdf8',
          emerald: '#34d399',
          amber: '#fbbf24',
          rose: '#f43f5e',
          purple: '#c084fc',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
