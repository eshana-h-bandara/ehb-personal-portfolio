import type { ThemeConfig } from './theme.types'

export const PROFESSIONAL_THEME: ThemeConfig = {
  id: 'professional',
  name: 'Professional',
  subtitle: 'Monochrome Slate & Platinum',
  description:
    'A refined, distraction-free executive presentation with crisp slate-obsidian depth, clean editorial typography, and subtle platinum glassmorphism.',
  highlights: [
    'Clean slate-graphite & ivory contrast',
    'Refined platinum & silver accents',
    'Sharp editorial typography',
    'Minimalist distraction-free surfaces',
  ],
  palette: [
    { label: 'Graphite', hex: '#0B0F17' },
    { label: 'Slate', hex: '#161E2E' },
    { label: 'Platinum', hex: '#E2E8F0' },
    { label: 'Ivory', hex: '#F8FAFC' },
  ],
  fontDisplay: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
  fontBody: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
  previewStyle: {
    background: 'radial-gradient(circle at 50% 25%, rgba(226,232,240,0.18), #0B0F17 72%)',
    surface: 'rgba(22, 30, 46, 0.72)',
    border: 'rgba(226, 232, 240, 0.34)',
    accent: '#E2E8F0',
    text: '#F8FAFC',
    muted: '#94A3B8',
  },
}
