// Shared animation settings so every section moves with the same timing and feel.

// Smooth ease-out: quick start, soft landing.
export const EASE = [0.22, 1, 0.36, 1];

// Fade + slight rise. Use for headings, paragraphs and cards.
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// Parent that reveals its `fadeUp` children one after another.
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Spread onto a motion element to play its "visible" variant once, as soon as
// its top edge is 10% above the bottom of the screen (works for tall grids too).
export const revealOnScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "0px 0px -10% 0px" },
};

// The line under a heading's highlighted words, drawn in from the left.
// Use on an absolutely positioned motion.span inside a heading that uses `fadeUp`.
export const underline = {
  hidden: { width: 0 },
  visible: { width: "100%", transition: { duration: 0.7, ease: EASE } },
};
