// Design token barrel export
// Figma source: 8dGEq5WuFEitIQxYUmezTr (Modular App Visualizer)
//
// Layer 0 — primitives  →  baseColors
// Layer 1 — foundation  →  colors (foundation, neon)
// Layer 2 — semantic    →  colorTokens
// Cross-cutting         →  typography, spacing, effects

export { default as baseColors } from './baseColors.js';
export { foundation, neon } from './colors.js';
export {
  background,
  text,
  icon,
  button,
  inputField,
  otp,
  checkbox,
  toggle,
  alert,
  badgeChip,
  toast,
  divider,
  border,
  navBar,
  menu,
  tags,
  search,
  loader,
  coachmark,
  bubble,
  balance,
  gainLoss,
} from './colorTokens.js';
export { fontFamily, fontWeight, fontSize, heading, body, medium, bold } from './typography.js';
export { spacing, space, borderRadius, borderWidth, dividerSize, otpSlot, layout } from './spacing.js';
export { shadow, blur, gradient } from './effects.js';
