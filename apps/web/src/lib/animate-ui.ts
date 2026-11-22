import { spring } from '@animate-ui/react/utils/motion';

/**
 * Animate UI Spring Physics Presets
 * Custom tuned spring curves for rubbery, bouncy, and fluid physical motion across Splice.
 */

// Super rubbery / elastic spring for interactive micro-actions (buttons, pills, icons)
export const rubberySpring = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 14,
  mass: 0.7,
};

// Bouncy spring for cards, drawer dialogs, and prominent objects
export const bouncySpring = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 16,
  mass: 0.8,
};

// Gentle, organic spring for layout shifts, tabs, and page headers
export const smoothSpring = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 20,
  mass: 1,
};

// Subtle spring for continuous micro-motions
export const subtleSpring = {
  type: 'spring' as const,
  stiffness: 180,
  damping: 18,
};

// Card motion variants for staggered grid loading and rubbery hover response
export const plinthCardVariants = {
  initial: {
    opacity: 0,
    y: 18,
    scale: 0.97,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: smoothSpring,
  },
  hover: {
    y: -5,
    scale: 1.018,
    transition: rubberySpring,
  },
  tap: {
    scale: 0.98,
    transition: { type: 'spring' as const, stiffness: 500, damping: 14 },
  },
};

// Button press & hover spring
export const rubberyButtonVariants = {
  hover: {
    scale: 1.04,
    y: -1.5,
    transition: rubberySpring,
  },
  tap: {
    scale: 0.94,
    transition: { type: 'spring' as const, stiffness: 600, damping: 12 },
  },
};

// Filter chip bounce
export const filterChipVariants = {
  hover: {
    scale: 1.06,
    y: -2,
    transition: rubberySpring,
  },
  tap: {
    scale: 0.93,
    transition: { type: 'spring' as const, stiffness: 600, damping: 10 },
  },
};

// Staggered list container
export const staggerContainerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};
