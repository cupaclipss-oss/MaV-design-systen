// Typography tokens
// Source: Typography collection + text styles, Figma file 8dGEq5WuFEitIQxYUmezTr
// Collection modes: Plus Jakarta Sans | Inter | Poppins
// Primary font for all UI components: Plus Jakarta Sans

export const fontFamily = {
  plusJakartaSans: 'Plus Jakarta Sans',
  inter:   'Inter',
  poppins: 'Poppins',
  core: "'Plus Jakarta Sans', sans-serif", // CSS custom property alias
};

// Figma stores weights as strings; numeric equivalents for style usage
export const fontWeight = {
  regular:  400, // "Regular"
  medium:   500, // "Medium"
  semiBold: 600, // "Semi Bold"
  bold:     700, // "Bold"
};

// Raw px values from Typography collection (core/rem/* variables)
// rem multiples: 0.625→10, 0.75→12, 0.875→14, 1.00→16, 1.125→18,
//                1.25→20, 1.50→24, 2.00→32, 2.5→40, 2.625→42, 2.75→44, 3→48, 4→64
export const fontSize = {
  xs:   10, // core/rem/0,625
  sm:   12, // core/rem/0,75
  md:   14, // core/rem/0,875
  base: 16, // core/rem/1,00
  lg:   18, // core/rem/1,125
  xl:   20, // core/rem/1,25
  xl2:  24, // core/rem/1,50
  xl3:  32, // core/rem/2,00
  xl4:  40, // core/rem/2,5
  xl5:  42, // core/rem/2,625
  xl6:  44, // core/rem/2,75
  xl7:  48, // core/rem/3
  xl8:  64, // core/rem/4
};

// ─── Heading text styles (Plus Jakarta Sans, Bold) ────────────────────────────
export const heading = {
  hero:           { fontSize: 64, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  xl3:            { fontSize: 48, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  xl2:            { fontSize: 44, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  xl:             { fontSize: 32, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  headerMobileXl: { fontSize: 32, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  headerMobileLg: { fontSize: 24, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  headerMobileMd: { fontSize: 16, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
  headerMobileSm: { fontSize: 14, fontWeight: fontWeight.bold,   fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold'   },
};

// ─── Body text styles — Regular weight ────────────────────────────────────────
export const body = {
  xl2: { fontSize: 20, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
  xl:  { fontSize: 18, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
  lg:  { fontSize: 16, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
  md:  { fontSize: 14, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
  sm:  { fontSize: 12, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
  xs:  { fontSize: 10, fontWeight: fontWeight.regular, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Regular' },
};

// ─── Body text styles — Medium weight (used in buttons, labels) ──────────────
export const medium = {
  xl2: { fontSize: 20, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
  xl:  { fontSize: 18, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
  lg:  { fontSize: 16, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
  md:  { fontSize: 14, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
  sm:  { fontSize: 12, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
  xs:  { fontSize: 10, fontWeight: fontWeight.medium, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Medium' },
};

// ─── Body text styles — Bold weight ───────────────────────────────────────────
export const bold = {
  xl2: { fontSize: 20, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
  xl:  { fontSize: 18, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
  lg:  { fontSize: 16, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
  md:  { fontSize: 14, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
  sm:  { fontSize: 12, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
  xs:  { fontSize: 10, fontWeight: fontWeight.bold, fontFamily: fontFamily.plusJakartaSans, fontStyle: 'Bold' },
};

// ─── CSS custom-property map (Figma canonical names) ─────────────────────────
export const cssVars = {
  '--core/font-family':          fontFamily.core,
  '--core/font-weight/Regular':  fontWeight.regular,
  '--core/font-weight/Medium':   fontWeight.medium,
  '--core/font-weight/Semi Bold':fontWeight.semiBold,
  '--core/font-weight/Bold':     fontWeight.bold,
  '--medium/sm':  `${fontSize.sm}px`,
  '--medium/md':  `${fontSize.md}px`,
  '--medium/lg':  `${fontSize.base}px`,
  '--medium/xl':  `${fontSize.lg}px`,
  '--medium/xl2': `${fontSize.xl}px`,
  '--body/xs':    `${fontSize.xs}px`,
  '--body/sm':    `${fontSize.sm}px`,
  '--body/md':    `${fontSize.md}px`,
  '--body/lg':    `${fontSize.base}px`,
  '--body/xl':    `${fontSize.lg}px`,
  '--body/xl2':   `${fontSize.xl}px`,
};

export default { fontFamily, fontWeight, fontSize, heading, body, medium, bold, cssVars };
