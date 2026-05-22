// Spacing, border-radius, and border-width tokens
// Source: fyscalToken namespace (tokensModularApp.json)
// All values in px (numeric). Light/dark are identical for all spacing tokens.

// ─── Spacing scale ─────────────────────────────────────────────────────────
export const spacing = {
  0:  0,
  4:  4,
  8:  8,
  10: 10,
  12: 12,
  14: 14,
  16: 16,
  18: 18,
  20: 20,
  24: 24,
  28: 28,
  32: 32,
  38: 38,
  44: 44,
  48: 48,
  54: 54,
};

// Convenience aliases matching Figma spacing token names
export const space = {
  none:  spacing[0],
  xs:    spacing[4],
  sm:    spacing[8],
  md:    spacing[16],
  lg:    spacing[24],
  xl:    spacing[32],
  '2xl': spacing[48],
};

// ─── Border radius ─────────────────────────────────────────────────────────
export const borderRadius = {
  xs:  2,
  sm:  4,
  md:  8,
  md2: 16,
};

// ─── Border width ──────────────────────────────────────────────────────────
export const borderWidth = {
  xs: 1,
  sm: 2,
  md: 4,
};

// ─── Divider height ────────────────────────────────────────────────────────
export const dividerSize = {
  xs: 1,
  sm: 2,
};

// ─── OTP slot dimensions (fixed, do not scale) ─────────────────────────────
export const otpSlot = {
  width:         48,
  height:        48,
  paddingH:      16,
  paddingV:      14,
  gap:           8,
  focusRingBlur: 3,
  focusRingSpread: 0,
};

// ─── Layout ────────────────────────────────────────────────────────────────
export const layout = {
  headerSpacingNone: 0,
  headerSpacingXs:   4,
  containerPadding:  20,
  otpRootGap:        32,
  otpFieldGap:       16,
  maxContentWidth:   343,
};

// ─── CSS custom-property map (Figma canonical names) ───────────────────────
export const cssVars = {
  '--Spacing/0':           `${spacing[0]}px`,
  '--Spacing/8':           `${spacing[8]}px`,
  '--Spacing/20':          `${spacing[20]}px`,
  '--spacing/header/none': `${layout.headerSpacingNone}px`,
  '--spacing/header/xs':   `${layout.headerSpacingXs}px`,
  '--border/border-radius/sm': `${borderRadius.sm}px`,
};

export default { spacing, space, borderRadius, borderWidth, dividerSize, otpSlot, layout, cssVars };
