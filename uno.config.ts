import { defineConfig } from 'unocss'

export default defineConfig({
  theme: {
    colors: {
      primary: {
        purple: '#9333ea',
        green: '#10b981',
        yellow: '#fbbf24',
      },
      dark: {
        bg: '#0f0f0f',
        sidebar: '#1a1a1a',
        card: '#2a2a2a',
        border: '#3a3a3a',
      },
      text: {
        primary: '#fff',
        secondary: '#ccc',
        muted: '#888',
        dim: '#666',
      },
      network: {
        blue: '#3b82f6',
        yellow: '#fbbf24',
        orange: '#f97316',
        green: '#10b981',
        red: '#ef4444',
        purple: '#9333ea',
        white: '#fff',
      },
    },
  },
  shortcuts: {
    'gradient-primary': 'bg-gradient-to-br from-primary-purple to-primary-green',
    'gradient-slider': 'bg-gradient-to-r from-primary-purple to-primary-green',
    'gradient-slider-pixel': 'bg-gradient-to-r from-network-orange via-network-orange to-network-green',
    'pixel-font': 'font-mono',
    'pixel-border': 'border-2 border-current',
  },
  rules: [
    ['pixel-crisp', { 'image-rendering': 'pixelated' }],
  ],
})