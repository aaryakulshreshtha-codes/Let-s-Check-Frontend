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
        macos: {
          lightBg: '#F7F8FA',
          lightCard: '#FFFFFF',
          lightText: '#1D1D1F',
          lightSubtext: '#6E6E73',
          darkBg: '#111318',
          darkCard: '#1C1F26',
          darkText: '#F5F5F7',
          darkSubtext: '#A5A5AD',
          accentBlue: '#007AFF',
          darkAccentBlue: '#69A9FF',
          success: '#248A5B',
          warning: '#B66A00',
          danger: '#C83B3B',
          borderLight: '#E5E5EA',
          borderDark: '#2C2F36'
        }
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Segoe UI"',
          'Roboto',
          'Inter',
          'system-ui',
          'sans-serif',
          '"Noto Sans Devanagari"',
          '"Noto Sans Gurmukhi"'
        ],
        mono: [
          '"Courier Prime"',
          '"Space Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace'
        ],
        typewriter: [
          '"Courier Prime"',
          '"Space Mono"',
          'Courier',
          'monospace'
        ]
      },
      boxShadow: {
        'macos-sm': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.08)',
        'macos-md': '0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'macos-lg': '0 12px 30px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
