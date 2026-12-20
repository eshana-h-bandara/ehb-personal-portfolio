import type { ThemeConfig } from './theme.types'

export const ANCIENT_THEME: ThemeConfig = {
  id: 'ancient',
  name: 'Ancient Cinematic',
  subtitle: 'Obsidian, Parchment & Antique Gold',
  description:
    'A timeless, atmospheric experience inspired by carved stone, warm candlelight, antique gold filigree, and classical serif typography.',
  highlights: [
    'Deep charcoal & obsidian depth',
    'Antique gold & warm ivory accents',
    'Classical serif display typography',
    'Atmospheric lightbeam & drifting embers',
  ],
  palette: [
    { label: 'Obsidian', hex: '#080706' },
    { label: 'Charcoal', hex: '#181410' },
    { label: 'Antique Gold', hex: '#C5A059' },
    { label: 'Warm Ivory', hex: '#F5EEDF' },
  ],
  fontDisplay: "'Cormorant Garamond', Georgia, serif",
  fontBody: "'Inter', ui-sans-serif, system-ui, sans-serif",
  previewStyle: {
    background: 'radial-gradient(circle at 75% 20%, rgba(197,160,89,0.22), #080706 70%)',
    surface: 'rgba(32, 26, 18, 0.72)',
    border: 'rgba(197, 160, 89, 0.36)',
    accent: '#C5A059',
    text: '#F5EEDF',
    muted: '#BCB19B',
  },
}
