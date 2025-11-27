// Easing curves
export const easings = {
  // Ease out - for elements entering
  easeOutQuad: [0.25, 0.46, 0.45, 0.94],
  easeOutCubic: [0.215, 0.61, 0.355, 1],
  easeOutQuart: [0.165, 0.84, 0.44, 1],
  easeOutQuint: [0.23, 1, 0.32, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeOutCirc: [0.075, 0.82, 0.165, 1],

  // Ease in-out - for elements moving within screen
  easeInOutQuad: [0.455, 0.03, 0.515, 0.955],
  easeInOutCubic: [0.645, 0.045, 0.355, 1],
  easeInOutQuart: [0.77, 0, 0.175, 1],
  easeInOutQuint: [0.86, 0, 0.07, 1],
  easeInOutExpo: [1, 0, 0, 1],
  easeInOutCirc: [0.785, 0.135, 0.15, 0.86],
};

// Default spring config (non-bouncy)
export const springDefault = {
  type: "spring",
  stiffness: 400,
  damping: 30,
};

// Gentle spring for subtle movements
export const springGentle = {
  type: "spring",
  stiffness: 300,
  damping: 25,
};

// Quick spring for snappy interactions
export const springSnappy = {
  type: "spring",
  stiffness: 500,
  damping: 35,
};

// Standard durations
export const duration = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
};

// Reusable Framer Motion variants
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: duration.normal, ease: easings.easeOutCubic },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
  transition: { duration: duration.normal, ease: easings.easeOutCubic },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: duration.normal, ease: easings.easeOutCubic },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: { duration: duration.normal, ease: easings.easeOutCubic },
};

export const slideInRight = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 16 },
  transition: { duration: duration.normal, ease: easings.easeOutCubic },
};

// Hover states (for whileHover)
export const hoverScale = {
  scale: 1.02,
  transition: springSnappy,
};

export const hoverLift = {
  y: -2,
  transition: springDefault,
};

// Tap states (for whileTap)
export const tapScale = {
  scale: 0.98,
};

// Stagger children
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

// For reduced motion
export const reducedMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.01 },
};
