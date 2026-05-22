// Effect tokens — shadows, blurs, and gradients
// Source: figmaTokens.json (Figma effect styles)

// ─── Drop shadows ──────────────────────────────────────────────────────────
export const shadow = {
  // Figma token: Shadow/xs - y: 2
  xs: '0px 2px 4px 0px rgba(16,16,19,0.16)',

  // Figma token: Shadow/sm - y: 16
  sm: '0px 2px 4px 0px rgba(16,16,19,0.04), 0px 16px 32px -4px rgba(16,16,19,0.10)',

  // Figma token: Shadow/md - y: 24
  md: '0px 2px 4px 0px rgba(16,16,19,0.04), 0px 24px 48px -8px rgba(16,16,19,0.12)',

  // Figma token: Shadow/lg - y: 40
  lg: '0px 2px 4px 0px rgba(16,16,19,0.04), 0px 40px 80px -16px rgba(16,16,19,0.16)',

  // Figma token: Shadow/xl - y: 56
  xl: '0px 2px 4px 0px rgba(0,0,0,0.04), 0px 56px 112px -20px rgba(16,16,19,0.18)',

  // Figma token: Shadow/Custom
  custom: '0px 1px 8px 0px rgba(16,16,19,0.08), 0px 0px 1px 0px rgba(16,16,19,0.04)',

  // Figma token: --shadow/sm (OTP / input component 4-layer shadow)
  inputSm: [
    '0px  1px 0px -1px rgba(0,0,0,0.05)',
    '0px  1px 2px -1px rgba(0,0,0,0.05)',
    '0px  2px 4px -2px rgba(0,0,0,0.05)',
    '0px  3px 6px -3px rgba(0,0,0,0.05)',
  ].join(', '),

  // OTP focus ring (same in both themes — never override with dark accent)
  focusRing: '0 0 0 3px rgba(53,46,255,0.4)',
};

// ─── Background blur (backdrop-filter) ────────────────────────────────────
export const blur = {
  // Figma token: Blur/xs - b: 8
  xs: 'blur(4px)',

  // Figma token: Blur/sm - b: 16
  sm: 'blur(8px)',

  // Figma token: Blur/md - b: 32
  md: 'blur(16px)',

  // Figma token: Blur/lg - b: 48
  lg: 'blur(24px)',

  // Figma token: Blur/xl - b: 64
  xl: 'blur(32px)',
};

// ─── Gradients ────────────────────────────────────────────────────────────
export const gradient = {
  // Figma plain style: "Bubble From Bot" (20% opacity linear)
  bubbleFromBot: 'linear-gradient(142deg, rgba(181,210,243,0.10) 0%, #1a5896 100%)',
};

export default { shadow, blur, gradient };
