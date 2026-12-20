import type { ThemeConfig } from './theme.types'

export const FUTURISTIC_THEME: ThemeConfig = {
  id: 'futuristic',
  name: 'Futuristic Tech',
  subtitle: 'Deep Navy, Electric Blue & Cyan',
  description:
    'A precision-engineered modern interface featuring deep space navy, crisp geometric typography, subtle circuit grids, and electric cyan glassmorphism.',
  highlights: [
    'Deep black & midnight navy canvas',
    'Electric blue & cyan accents',
    'Geometric tech typography & mono tags',
    'Animated digital grid & circuit pulses',
  ],
  palette: [
    { label: 'Void Black', hex: '#040711' },
    { label: 'Deep Navy', hex: '#0A1328' },
    { label: 'Electric Blue', hex: '#3B82F6' },
    { label: 'Cyan Glow', hex: '#22D3EE' },
  ],
  fontDisplay: "'Space Grotesk', 'Inter', ui-sans-serif, system-ui, sans-serif",
  fontBody: "'Inter', ui-sans-serif, system-ui, sans-serif",
  previewStyle: {
    background: 'radial-gradient(circle at 80% 20%, rgba(34,211,238,0.22), #040711 72%)',
    surface: 'rgba(10, 19, 40, 0.72)',
    border: 'rgba(56, 189, 248, 0.38)',
    accent: '#22D3EE',
    text: '#EFF6FF',
    muted: '#94A3B8',
  },
}
