import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary'

export interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant
}

export interface LinkButtonProps extends HTMLMotionProps<'a'> {
  variant?: ButtonVariant
  /** Leave empty while the address is not known: a disabled button is shown. */
  href?: string
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'glass-accent hover:brightness-110',
  secondary: 'glass glass-hover text-fg',
}

const buttonClass = (variant: ButtonVariant, className: string) =>
  `inline-flex min-h-(--control-height) cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`

function useLift(disabled?: boolean) {
  const still = useReducedMotion() || disabled
  return still ? {} : { whileHover: { y: -3 }, whileTap: { scale: 0.96 } }
}

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  ...props
}: ButtonProps) {
  const lift = useLift(disabled)

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={buttonClass(variant, className)}
      {...lift}
      {...props}
    />
  )
}

/** Looks like Button, behaves like a link (CV download, email, profiles). */
export function LinkButton({
  variant = 'primary',
  className = '',
  href,
  children,
  ...props
}: LinkButtonProps) {
  const lift = useLift()

  if (!href) {
    return (
      <Button variant={variant} className={className} disabled title="Link not added yet">
        {children as ReactNode}
      </Button>
    )
  }

  return (
    <motion.a href={href} className={buttonClass(variant, className)} {...lift} {...props}>
      {children}
    </motion.a>
  )
}
