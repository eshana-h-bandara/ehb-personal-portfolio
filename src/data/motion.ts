/** Length of the scene change: image, letters and panels travel over this time. */
export const TRANSITION_SECONDS = 0.75

/** Shared easing curve: gentle start, long soft landing. */
export const TRANSITION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Text sequence: old words dissolve, then new words form smoothly. */
export const TEXT_EXIT_SECONDS = 0.22
export const TEXT_ENTER_SECONDS = 0.42
export const TEXT_ENTER_DELAY = 0.14
export const TEXT_STAGGER = 0.05
export const WORD_STAGGER = 0.012
export const LETTER_STAGGER = 0.02

/** Gesture input and further changes wait this long after a section change. */
export const TRANSITION_LOCK_MS = 550

/** A pause this long marks the end of one wheel or trackpad gesture. */
export const GESTURE_GAP_MS = 200

/** Wheel distance needed to change section. */
export const WHEEL_THRESHOLD_PX = 50

/** Finger travel needed to change section. */
export const SWIPE_THRESHOLD_PX = 36
