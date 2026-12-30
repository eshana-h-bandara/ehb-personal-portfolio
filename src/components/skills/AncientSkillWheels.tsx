import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { playWheelSelectSound } from '../../audio/ancientAmbientAudio'
import { SKILLS_DATA } from '../../data/portfolioData'
import { useTheme } from '../../hooks/useTheme'
import { SkillLogoIcon } from './SkillLogoIcon'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'Programming Languages': Code2,
  'Frontend Development': Layers,
  'Backend Development': Server,
  Databases: Database,
  'Tools & Technologies': Wrench,
  'Core Concepts': Cpu,
}

const SKILL_COLORS: Record<string, string> = {
  Java: '#f89820',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#4b8bbe',
  SQL: '#38bdf8',
  React: '#61dafb',
  'React Native': '#38bdf8',
  Expo: '#a78bfa',
  HTML5: '#e34f26',
  CSS3: '#2965f1',
  'Tailwind CSS': '#06b6d4',
  'Spring Boot': '#6db33f',
  'Spring Security': '#5cb85c',
  'Node.js': '#5fa04e',
  'Express.js': '#cbd5e1',
  'REST APIs': '#f59e0b',
  MySQL: '#00758f',
  MongoDB: '#47a248',
  'Firebase Firestore': '#ffca28',
  GitHub: '#e2e8f0',
  'IntelliJ IDEA': '#fe315d',
  'VS Code': '#007acc',
  Postman: '#ff6c37',
  'Object-Oriented Programming (OOP)': '#c084fc',
  'CRUD Operations': '#34d399',
  'JWT Authentication': '#fbbf24',
  'Role-Based Access Control (RBAC)': '#60a5fa',
  'Database Architecture': '#2dd4bf',
}

const SKILL_COLORS_LIGHT: Record<string, string> = {
  Java: '#c2410c',
  JavaScript: '#b45309',
  TypeScript: '#1d4ed8',
  Python: '#1e40af',
  SQL: '#0369a1',
  React: '#0284c7',
  'React Native': '#0369a1',
  Expo: '#5b21b6',
  HTML5: '#c2410c',
  CSS3: '#1d4ed8',
  'Tailwind CSS': '#0e7490',
  'Spring Boot': '#15803d',
  'Spring Security': '#166534',
  'Node.js': '#15803d',
  'Express.js': '#1e293b',
  'REST APIs': '#b45309',
  MySQL: '#0e7490',
  MongoDB: '#15803d',
  'Firebase Firestore': '#b45309',
  GitHub: '#1e293b',
  'IntelliJ IDEA': '#be123c',
  'VS Code': '#0369a1',
  Postman: '#c2410c',
  'Object-Oriented Programming (OOP)': '#6d28d9',
  'CRUD Operations': '#047857',
  'JWT Authentication': '#b45309',
  'Role-Based Access Control (RBAC)': '#1d4ed8',
  'Database Architecture': '#0f766e',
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
  hubRef?: React.RefObject<HTMLDivElement | null>
  activeInView: boolean
}

interface WaveConnection {
  key: string
  d: string
  color: string
  active: boolean
}

const WHEEL_SIZE = 280
const CENTER = WHEEL_SIZE / 2
const RADIUS = 94

function buildWavePath(x1: number, y1: number, x2: number, y2: number, index: number): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.hypot(dx, dy) || 1
  const nx = -dy / dist
  const ny = dx / dist
  const sign = index % 2 === 0 ? 1 : -1
  const amp = Math.min(34, Math.max(16, dist * 0.14)) * sign

  const p1x = x1 + dx * 0.25 + nx * amp
  const p1y = y1 + dy * 0.25 + ny * amp
  const midX = x1 + dx * 0.5
  const midY = y1 + dy * 0.5

  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${p1x.toFixed(1)} ${p1y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)} T ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

function RadialWheel({
  heading,
  nodes,
  selectedIndex,
  onSelect,
  wheelKey,
  hubRef,
  activeInView,
}: RadialWheelProps) {
  const reducedMotion = useReducedMotion()
  const gradientId = useId()
  const count = nodes.length
  const selectedNode = nodes[selectedIndex] ?? nodes[0]
  const selectedAngle = (selectedIndex / count) * 360

  return (
    <div className="relative z-10 flex flex-col items-center">
      <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.26em] text-accent uppercase">
        {heading}
      </p>

      {/* Fixed-coordinate radial wheel so perimeter icons never misplace on hover/click */}
      <div
        ref={hubRef}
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
            reducedMotion || !activeInView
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
          animate={reducedMotion || !activeInView ? undefined : { rotate: 360 }}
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
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d={`M ${CENTER} ${CENTER} L 104 18 A 128 128 0 0 1 176 18 Z`}
            fill={`url(#${gradientId})`}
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

        {/* Center Hub: Category Name */}
        <div className="glass-strong relative z-10 flex size-[104px] items-center justify-center rounded-full border border-accent/65 px-2.5 text-center shadow-[0_0_24px_var(--glow-hover)]">
          <AnimatePresence mode="wait" initial={false}>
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

        {/* Perimeter Category Icons */}
        {nodes.map((node, idx) => {
          const rad = ((idx / count) * 360 - 90) * (Math.PI / 180)
          const left = CENTER + Math.cos(rad) * RADIUS
          const top = CENTER + Math.sin(rad) * RADIUS
          const active = idx === selectedIndex

          return (
            <div
              key={node.label}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left, top }}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={node.label}
                aria-pressed={active}
                title={node.label}
                whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className={`flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${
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
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const colorMap = isLight ? SKILL_COLORS_LIGHT : SKILL_COLORS
  const reducedMotion = useReducedMotion()
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [skillIndex, setSkillIndex] = useState(0)
  const [waves, setWaves] = useState<WaveConnection[]>([])
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })

  const stageRef = useRef<HTMLDivElement | null>(null)
  const wheelRef = useRef<HTMLDivElement | null>(null)
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([])
  const isInView = useInView(stageRef, { amount: 'some' })

  const categories = SKILLS_DATA.categories
  const activeCategory = categories[categoryIndex] ?? categories[0]
  const skills = activeCategory.items
  const safeSkillIndex = skillIndex < skills.length ? skillIndex : 0

  const categoryNodes: WheelNode[] = categories.map((cat) => {
    const Icon = CATEGORY_ICONS[cat.category] ?? Cpu
    return {
      label: cat.category,
      renderIcon: () => <Icon aria-hidden className="size-4.5" />,
    }
  })

  const measureConnections = useCallback(() => {
    const stageEl = stageRef.current
    const wheelEl = wheelRef.current
    if (!stageEl || !wheelEl) return

    const stageRect = stageEl.getBoundingClientRect()
    const wheelRect = wheelEl.getBoundingClientRect()
    const wheelCx = wheelRect.left - stageRect.left + wheelRect.width / 2
    const wheelCy = wheelRect.top - stageRect.top + wheelRect.height / 2
    const wheelRadius = Math.min(wheelRect.width, wheelRect.height) * 0.44

    const nextWaves: WaveConnection[] = []
    skills.forEach((skill, idx) => {
      const iconEl = iconRefs.current[idx]
      if (!iconEl) return
      const iconRect = iconEl.getBoundingClientRect()
      const targetX = iconRect.left - stageRect.left + iconRect.width / 2
      const targetY = iconRect.top - stageRect.top + iconRect.height / 2
      const angle = Math.atan2(targetY - wheelCy, targetX - wheelCx)
      const startX = wheelCx + Math.cos(angle) * wheelRadius
      const startY = wheelCy + Math.sin(angle) * wheelRadius

      nextWaves.push({
        key: `${activeCategory.category}-${skill}`,
        d: buildWavePath(startX, startY, targetX, targetY, idx),
        color: colorMap[skill] ?? 'var(--accent)',
        active: idx === safeSkillIndex,
      })
    })

    setStageSize({ width: stageRect.width, height: stageRect.height })
    setWaves(nextWaves)
  }, [activeCategory.category, colorMap, safeSkillIndex, skills])

  useLayoutEffect(() => {
    const rafId = window.requestAnimationFrame(measureConnections)
    return () => window.cancelAnimationFrame(rafId)
  }, [measureConnections])

  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measureConnections())
    observer.observe(stageEl)
    return () => observer.disconnect()
  }, [measureConnections])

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
    <div
      ref={stageRef}
      className="relative mx-auto mt-8 flex max-w-5xl flex-col items-center justify-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12 lg:gap-16"
    >
      {/* Background SVG Wave Line Connections from Wheel to each Circle Icon (one by one) */}
      {stageSize.width > 0 && stageSize.height > 0 && (
        <svg
          aria-hidden
          viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        >
          {waves.map((wave, idx) => (
            <g key={wave.key}>
              {/* Base wave path drawing out one-by-one from the wheel */}
              <motion.path
                d={wave.d}
                fill="none"
                stroke={wave.color}
                strokeWidth={wave.active ? 2.4 : 1.6}
                strokeLinecap="round"
                initial={
                  reducedMotion
                    ? { pathLength: 1, opacity: wave.active ? 0.92 : isLight ? 0.56 : 0.4 }
                    : { pathLength: 0, opacity: 0 }
                }
                animate={{
                  pathLength: 1,
                  opacity: wave.active ? 0.9 : isLight ? 0.56 : 0.36,
                }}
                transition={{
                  pathLength: {
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: 0.3,
                    delay: reducedMotion ? 0 : idx * 0.14,
                  },
                }}
                style={
                  wave.active
                    ? { filter: `drop-shadow(0 0 6px ${wave.color})` }
                    : undefined
                }
              />

              {/* Traveling wave signal flowing along the connection one by one */}
              {!reducedMotion && isInView && (
                <motion.path
                  d={wave.d}
                  fill="none"
                  stroke={wave.color}
                  strokeWidth={wave.active ? 3.2 : 2.2}
                  strokeLinecap="round"
                  strokeDasharray="14 68"
                  initial={{ strokeDashoffset: 82, opacity: 0 }}
                  animate={{
                    strokeDashoffset: [82, -82],
                    opacity: [0, wave.active ? 0.95 : 0.65, 0],
                  }}
                  transition={{
                    duration: 2.3,
                    delay: idx * 0.24,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ filter: `drop-shadow(0 0 8px ${wave.color})` }}
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* Left: Existing Skill Categories Wheel */}
      <RadialWheel
        wheelKey="primary-categories"
        heading="Skill Categories"
        nodes={categoryNodes}
        selectedIndex={categoryIndex}
        onSelect={handleSelectCategory}
        hubRef={wheelRef}
        activeInView={isInView}
      />

      {/* Right: Related Colored Circular Skill Icons */}
      <div className="relative z-10 flex flex-1 flex-col items-center">
        <p className="mb-5 text-center text-[11px] font-semibold tracking-[0.26em] text-accent uppercase">
          Related Skills · <span className="text-fg">{activeCategory.category}</span>
        </p>

        <div className="grid w-full max-w-xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
          {skills.map((skill, idx) => {
            const color = colorMap[skill] ?? (isLight ? '#6b4b12' : '#c5a059')
            const active = idx === safeSkillIndex

            return (
              <motion.div
                key={`${activeCategory.category}-${skill}`}
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.72, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.34,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center gap-2.5"
              >
                <motion.button
                  ref={(el) => {
                    iconRefs.current[idx] = el
                  }}
                  type="button"
                  onClick={() => handleSelectSkill(idx)}
                  aria-label={skill}
                  aria-pressed={active}
                  title={skill}
                  whileHover={reducedMotion ? undefined : { scale: 1.1, y: -3 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                  className="relative flex size-18 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 sm:size-20"
                  style={{
                    color,
                    borderColor: active
                      ? color
                      : `color-mix(in srgb, ${color} ${isLight ? '65%' : '45%'}, transparent)`,
                    background: active
                      ? `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${color} ${isLight ? '20%' : '28%'}, transparent), color-mix(in srgb, var(--bg-elevated) 92%, transparent)), var(--bg-elevated)`
                      : `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${color} ${isLight ? '12%' : '16%'}, transparent), color-mix(in srgb, var(--bg-elevated) 96%, transparent)), var(--bg-elevated)`,
                    boxShadow: active
                      ? `0 0 24px color-mix(in srgb, ${color} ${isLight ? '42%' : '55%'}, transparent), inset 0 0 12px color-mix(in srgb, ${color} 20%, transparent)`
                      : `0 10px 24px var(--shadow), 0 0 12px color-mix(in srgb, ${color} ${isLight ? '18%' : '18%'}, transparent)`,
                  }}
                >
                  <SkillLogoIcon skill={skill} className="size-8 sm:size-9" />
                </motion.button>

                <span
                  className={`max-w-[11.5rem] text-center text-xs leading-snug font-semibold transition-colors ${
                    active ? 'text-fg' : 'text-muted'
                  }`}
                >
                  {skill}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
