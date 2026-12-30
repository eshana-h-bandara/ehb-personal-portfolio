import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'

export interface DustTypewriterProps {
  sentences: readonly string[]
  /** Delay in ms before starting the first sentence (waits for hero name). */
  startDelayMs?: number
  className?: string
}

type Phase = 'waiting' | 'typing' | 'holding' | 'erasing'

interface WordToken {
  word: string
  startIndex: number
  trailingSpace: boolean
}

function tokenizeSentence(text: string): WordToken[] {
  const words = text.split(' ')
  let cursor = 0
  return words.map((word, idx) => {
    const token: WordToken = {
      word,
      startIndex: cursor,
      trailingSpace: idx < words.length - 1,
    }
    cursor += word.length + (idx < words.length - 1 ? 1 : 0)
    return token
  })
}

/**
 * Types sentences character-by-character with proper word spacing, then sweeps
 * across them so letters scatter away like wind-blown dust before cycling.
 */
export function DustTypewriter({
  sentences,
  startDelayMs = 480,
  className = '',
}: DustTypewriterProps) {
  const reducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(containerRef, { amount: 'some' })
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>(reducedMotion ? 'holding' : 'waiting')
  const [typedCount, setTypedCount] = useState(0)
  const [erasedCount, setErasedCount] = useState(0)

  const currentSentence = sentences[sentenceIndex] ?? ''
  const tokens = useMemo(() => tokenizeSentence(currentSentence), [currentSentence])

  useEffect(() => {
    if (!reducedMotion || !isInView) return
    const timer = window.setInterval(() => {
      setSentenceIndex((prev) => (prev + 1) % sentences.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [isInView, reducedMotion, sentences.length])

  useEffect(() => {
    if (reducedMotion || !isInView || phase !== 'waiting') return
    const timer = window.setTimeout(() => {
      setPhase('typing')
    }, startDelayMs)
    return () => window.clearTimeout(timer)
  }, [isInView, phase, reducedMotion, startDelayMs])

  useEffect(() => {
    if (reducedMotion || !isInView || phase === 'waiting') return

    if (phase === 'typing') {
      if (typedCount >= currentSentence.length) {
        const holdTimer = window.setTimeout(() => {
          setPhase('holding')
        }, 80)
        return () => window.clearTimeout(holdTimer)
      }
      const ch = currentSentence[typedCount]
      const delay = ch === ',' || ch === '.' ? 50 : 22
      const timer = window.setTimeout(() => {
        setTypedCount((c) => c + 1)
      }, delay)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'holding') {
      const timer = window.setTimeout(() => {
        setErasedCount(0)
        setPhase('erasing')
      }, 3000)
      return () => window.clearTimeout(timer)
    }

    if (phase === 'erasing') {
      if (erasedCount >= currentSentence.length) {
        const nextTimer = window.setTimeout(() => {
          setSentenceIndex((prev) => (prev + 1) % sentences.length)
          setTypedCount(0)
          setErasedCount(0)
          setPhase('typing')
        }, 440)
        return () => window.clearTimeout(nextTimer)
      }
      const timer = window.setTimeout(() => {
        setErasedCount((c) => Math.min(currentSentence.length, c + 2))
      }, 18)
      return () => window.clearTimeout(timer)
    }
  }, [currentSentence, erasedCount, isInView, phase, reducedMotion, sentences.length, typedCount])

  if (reducedMotion) {
    return (
      <div ref={containerRef} className={`min-h-[4.5rem] sm:min-h-[4.75rem] ${className}`}>
        <AnimatePresence mode="wait">
          <motion.p
            key={sentenceIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm leading-relaxed text-muted sm:text-base"
          >
            {currentSentence}
          </motion.p>
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={`relative min-h-[4.75rem] sm:min-h-[5rem] ${className}`}>
      <span className="sr-only">{currentSentence}</span>
      <p aria-hidden className="text-sm leading-relaxed text-muted sm:text-base">
        {tokens.map((token, wordIdx) => {
          const wordTyped = typedCount > token.startIndex
          if (!wordTyped) return null
          const showSpace =
            token.trailingSpace && typedCount > token.startIndex + token.word.length

          return (
            <Fragment key={`${sentenceIndex}-${wordIdx}`}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(token.word, (char, offset) => {
                  const charIndex = token.startIndex + offset
                  if (charIndex >= typedCount) return null
                  const isErased = phase === 'erasing' && charIndex < erasedCount
                  const dustX = 18 + ((charIndex * 11) % 26)
                  const dustY = -12 - ((charIndex * 7) % 18)
                  const dustRot = ((charIndex % 5) - 2) * 14

                  return (
                    <span
                      key={charIndex}
                      className={`dust-char ${isErased ? 'dust-char-erased' : ''}`}
                      style={
                        isErased
                          ? ({
                              '--dust-x': `${dustX}px`,
                              '--dust-y': `${dustY}px`,
                              '--dust-rot': `${dustRot}deg`,
                            } as CSSProperties)
                          : undefined
                      }
                    >
                      {char}
                    </span>
                  )
                })}
              </span>
              {showSpace ? ' ' : null}
            </Fragment>
          )
        })}
        {(phase === 'typing' || phase === 'holding') && (
          <motion.span
            aria-hidden
            animate={{ opacity: [1, 0.15, 1] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
            className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.16em] rounded-full bg-accent shadow-[0_0_8px_var(--glow-hover)]"
          />
        )}
      </p>
    </div>
  )
}
