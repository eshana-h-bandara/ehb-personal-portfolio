import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { PROFILE } from '../../data/profile'
import { IconButton } from './IconButton'

interface SocialLinkItem {
  label: string
  href: string
  renderIcon: () => ReactNode
}

function GitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4.5">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4.5">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4.5">
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
    </svg>
  )
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4.5">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  )
}

const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: 'GitHub', href: PROFILE.github, renderIcon: () => <GitHubLogo /> },
  { label: 'LinkedIn', href: PROFILE.linkedin, renderIcon: () => <LinkedInLogo /> },
  { label: 'Facebook', href: PROFILE.facebook, renderIcon: () => <FacebookLogo /> },
  { label: 'Instagram', href: PROFILE.instagram, renderIcon: () => <InstagramLogo /> },
  {
    label: 'Email',
    href: PROFILE.email ? `mailto:${PROFILE.email}` : '',
    renderIcon: () => <Mail aria-hidden className="size-4.5" />,
  },
]

export interface SocialButtonsProps {
  /** Compact mode shows GitHub, LinkedIn, Email. Full shows all 5. */
  compact?: boolean
}

export function SocialButtons({ compact = false }: SocialButtonsProps) {
  const items = compact
    ? SOCIAL_LINKS.filter((l) => ['GitHub', 'LinkedIn', 'Email'].includes(l.label))
    : SOCIAL_LINKS

  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map(({ label, href, renderIcon }) => (
        <IconButton
          key={label}
          label={href ? label : `${label} (link not added yet)`}
          disabled={!href}
          onClick={() =>
            href.startsWith('mailto:')
              ? window.location.assign(href)
              : window.open(href, '_blank', 'noopener,noreferrer')
          }
        >
          {renderIcon()}
        </IconButton>
      ))}
    </div>
  )
}
