import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { playWheelSelectSound } from '../../audio/ancientAmbientAudio'
import { SKILLS_DATA } from '../../data/portfolioData'
import { SkillLogoIcon } from './SkillLogoIcon'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'Programming Languages': Code2,
  'Frontend Development': Layers,
  'Backend Development': Server,
  Databases: Database,
  'Tools & Technologies': Wrench,
  'Core Concepts': Cpu,
}

interface WheelNode {
  label: string
  renderIcon: () => ReactNode
}

interface RadialWheelProps {
  heading: string
  nodes: WheelNode[]
  selectedIndex: number
  onSelect: (index: number) => void
  wheelKey: string
  animateNodesOnChange?: boolean
}

const WHEEL_SIZE = 280
const CENTER = WHEEL_SIZE / 2
const RADIUS = 94

function RadialWheel({
  heading,
  nodes,
  selectedIndex,
  onSelect,
  wheelKey,
  animateNodesOnChange = false,
}: RadialWheelProps) {
  const reducedMotion = useReducedMotion()
  const count = nodes.length
  const selectedNode = nodes[selectedIndex] ?? nodes[0]
  const selectedAngle = (selectedIndex / count) * 360

  return (
    <div className="flex flex-col items-center">
      <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.26em] text-accent uppercase">
        {heading}
      </p>

      {/* Fixed-coordinate radial wheel so perimeter icons never misplace on hover/click */}
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
      >
        {/* Always-working ambient glowing aura */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-4 rounded-full"
          style={{
            background:
              'radial-gradient(circle, var(--glow-hover) 0%, var(--glow) 44%, transparent 72%)',
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  scale: [0.96, 1.05, 0.96],
                  opacity: [0.55, 0.92, 0.55],
                }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Slowly rotating outer ring */}
        <motion.svg
          aria-hidden
          viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
          className="pointer-events-none absolute inset-0 size-full"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx={CENTER}
            cy={CENTER}
            r="130"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r="56"
            fill="none"
            stroke="var(--glass-border)"
            strokeWidth="1.2"
          />
        </motion.svg>

        {/* Rotating glowing selector arc pointing to the active node */}
        <motion.svg
          aria-hidden
          viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
          className="pointer-events-none absolute inset-0 size-full"
          animate={{ rotate: selectedAngle }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 220, damping: 24 }
          }
        >
          <defs>
            <linearGradient id={`wedge-${wheelKey}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d={`M ${CENTER} ${CENTER} L 104 18 A 128 128 0 0 1 176 18 Z`}
            fill={`url(#wedge-${wheelKey})`}
          />
          <path
            d="M 104 18 A 128 128 0 0 1 176 18"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 8px var(--accent))' }}
          />
        </motion.svg>

        {/* Spokes connecting center to each perimeter node */}
        <svg
          aria-hidden
          viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
          className="pointer-events-none absolute inset-0 size-full"
        >
          {nodes.map((node, idx) => {
            const rad = ((idx / count) * 360 - 90) * (Math.PI / 180)
            const x1 = CENTER + Math.cos(rad) * 52
            const y1 = CENTER + Math.sin(rad) * 52
            const x2 = CENTER + Math.cos(rad) * (RADIUS - 18)
            const y2 = CENTER + Math.sin(rad) * (RADIUS - 18)
            const active = idx === selectedIndex
            return (
              <line
                key={node.label}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={active ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={active ? 1.8 : 1}
                strokeOpacity={active ? 0.92 : 0.48}
              />
            )
          })}
        </svg>

        {/* Center Hub: Name ONLY (no icon in the middle) */}
        <div className="glass-strong relative z-10 flex size-[104px] items-center justify-center rounded-full border border-accent/65 px-2.5 text-center shadow-[0_0_24px_var(--glow-hover)]">
          <AnimatePresence mode="wait">
            <motion.span
              key={`${wheelKey}-${selectedNode.label}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              className="line-clamp-3 text-xs leading-snug font-bold text-fg"
            >
              {selectedNode.label}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Perimeter Icons: positioned via wrapper left/top so hover scale never shifts coordinates */}
        {nodes.map((node, idx) => {
          const rad = ((idx / count) * 360 - 90) * (Math.PI / 180)
          const left = CENTER + Math.cos(rad) * RADIUS
          const top = CENTER + Math.sin(rad) * RADIUS
          const active = idx === selectedIndex

          return (
            <div
              key={animateNodesOnChange ? `${wheelKey}-${node.label}` : node.label}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left, top }}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={node.label}
                aria-pressed={active}
                title={node.label}
                initial={
                  animateNodesOnChange && !reducedMotion
                    ? { opacity: 0, scale: 0.7 }
                    : false
                }
                animate={{ opacity: 1, scale: 1 }}
                whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className={`flex size-11 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-200 ${
                  active
                    ? 'border-accent bg-accent text-on-accent shadow-[0_0_18px_var(--glow-hover)]'
                    : 'glass text-fg/90 hover:border-accent/70 hover:text-accent'
                }`}
              >
                {node.renderIcon()}
              </motion.button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function AncientSkillWheels() {
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [skillIndex, setSkillIndex] = useState(0)

  const categories = SKILLS_DATA.categories
  const activeCategory = categories[categoryIndex] ?? categories[0]

  const categoryNodes: WheelNode[] = categories.map((cat) => {
    const Icon = CATEGORY_ICONS[cat.category] ?? Cpu
    return {
      label: cat.category,
      renderIcon: () => <Icon aria-hidden className="size-4.5" />,
    }
  })

  const skillNodes: WheelNode[] = activeCategory.items.map((skill) => ({
    label: skill,
    renderIcon: () => <SkillLogoIcon skill={skill} className="size-5" />,
  }))

  const safeSkillIndex = skillIndex < skillNodes.length ? skillIndex : 0

  const handleSelectCategory = (nextIdx: number) => {
    playWheelSelectSound('primary')
    setCategoryIndex(nextIdx)
    setSkillIndex(0)
  }

  const handleSelectSkill = (nextIdx: number) => {
    playWheelSelectSound('secondary')
    setSkillIndex(nextIdx)
  }

  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <RadialWheel
        wheelKey="primary-categories"
        heading="Skill Categories"
        nodes={categoryNodes}
        selectedIndex={categoryIndex}
        onSelect={handleSelectCategory}
      />

      <RadialWheel
        wheelKey={`secondary-${activeCategory.category}`}
        heading="Related Skills"
        nodes={skillNodes}
        selectedIndex={safeSkillIndex}
        onSelect={handleSelectSkill}
        animateNodesOnChange
      />
    </div>
  )
}
