import type { HTMLAttributes } from 'react'

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds the hover lift and glow used by cards. */
  interactive?: boolean
}

export function GlassPanel({ interactive = false, className = '', ...props }: GlassPanelProps) {
  const hover = interactive ? 'glass-hover motion-safe:transition-transform motion-safe:hover:-translate-y-1' : ''
  return <div className={`glass rounded-(--radius-card) ${hover} ${className}`} {...props} />
}
