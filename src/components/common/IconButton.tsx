import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

export interface IconButtonProps extends HTMLMotionProps<'button'> {
  /** Accessible name, also shown as a tooltip. */
  label: string
}

export function IconButton({ label, className = '', type = 'button', ...props }: IconButtonProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.button
      type={type}
      aria-label={label}
      title={label}
      whileHover={reducedMotion || props.disabled ? undefined : { y: -2 }}
      whileTap={reducedMotion || props.disabled ? undefined : { scale: 0.92 }}
      className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted glass glass-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
