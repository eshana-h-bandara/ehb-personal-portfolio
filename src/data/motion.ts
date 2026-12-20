/** Length of the scene change: image, letters and panels travel over this time. */
export const TRANSITION_SECONDS = 1.1

/** Shared easing curve: gentle start, long soft landing. */
export const TRANSITION_EASE: [number, number, number, number] = [0.65, 0, 0.2, 1]

/** Text sequence: old words dissolve, then new words form one after another. */
export const TEXT_EXIT_SECONDS = 0.35
export const TEXT_ENTER_SECONDS = 0.6
export const TEXT_ENTER_DELAY = 0.45
export const TEXT_STAGGER = 0.08
export const WORD_STAGGER = 0.018
export const LETTER_STAGGER = 0.03

/** Gesture input and further changes wait this long after a section change. */
export const TRANSITION_LOCK_MS = 1250

/** A pause this long marks the end of one wheel or trackpad gesture. */
export const GESTURE_GAP_MS = 200

/** Wheel distance needed to change section. */
export const WHEEL_THRESHOLD_PX = 50

/** Finger travel needed to change section. */
export const SWIPE_THRESHOLD_PX = 50
