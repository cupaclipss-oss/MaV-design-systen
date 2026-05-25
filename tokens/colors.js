// Layer 1 — Foundation colors (Fyscal_foundation + Neon collections)
// Source: live Figma file 8dGEq5WuFEitIQxYUmezTr
// No hex values here — all values are references to baseColors.fyscal.*
// Each token: { light, dark } matching Figma's Light / Dark modes.

import { baseColors } from './baseColors';

const b = baseColors.fyscal;

export const foundation = {
  // ── Core ──────────────────────────────────────────────────────────────────
  'Main/White':       { light: b.white,       dark: b.black        },
  'Main/Black':       { light: b.black,       dark: b.white        },
  'Main/Grey':        { light: b.grey,        dark: b.mono200Light },
  'Main/Transparant': { light: b.transparent, dark: b.black        },

  // ── Brand ─────────────────────────────────────────────────────────────────
  'Main/Primary':    { light: b.primaryLight, dark: b.primaryDark  },
  'Main/Secondary':  { light: b.secondary,   dark: b.primaryDark  },
  'Main/Tertiary 1': { light: b.tertiary1,   dark: b.tertiary1    },
  'Main/Tertiary 2': { light: b.tertiary2,   dark: b.primaryDark  },
  'Main/Variation':  { light: b.variation,   dark: b.variation    },

  // ── Mono scale ────────────────────────────────────────────────────────────
  'Mono/100': { light: b.mono100Light, dark: b.mono100Dark },
  'Mono/200': { light: b.mono200Light, dark: b.mono200Dark },
  'Mono/300': { light: b.mono300Light, dark: b.mono300Dark },
  'Mono/400': { light: b.mono400Light, dark: b.mono400Dark },
  'Mono/500': { light: b.mono500,      dark: b.mono500     },
  'Mono/600': { light: b.mono600Light, dark: b.mono600Dark },
  'Mono/700': { light: b.mono700Light, dark: b.mono700Dark },
  'Mono/800': { light: b.mono800Light, dark: b.mono800Dark },
  'Mono/900': { light: b.mono900Light, dark: b.mono900Dark },

  // ── System ────────────────────────────────────────────────────────────────
  'System/Danger':        { light: b.danger,       dark: b.dangerDark   },
  'System/Danger-soft':   { light: b.dangerSoft,   dark: b.dangerSoft   },
  'System/Success':       { light: b.success,      dark: b.success      },
  'System/Success-soft':  { light: b.successSoft,  dark: b.successSoft  },
  'System/Warning':       { light: b.warning,      dark: b.warning      },
  'System/Warning-soft':  { light: b.warningSoft,  dark: b.warningSoft  },
  'System/Natural':       { light: b.natural,      dark: b.natural      },
  'System/Primary':       { light: b.primaryLight, dark: b.primaryDark  }, // alias → Main/Primary
  'System/Primary-soft':  { light: b.primarySoft,  dark: b.primarySoft  },

  // ── Primary tints ─────────────────────────────────────────────────────────
  'Tint/Primary/100': { light: b.tintP100Light, dark: b.tintP100Dark },
  'Tint/Primary/200': { light: b.tintP200Light, dark: b.tintP200Dark },
  'Tint/Primary/300': { light: b.tintP300Light, dark: b.tintP300Dark },
  'Tint/Primary/400': { light: b.tintP400Light, dark: b.tintP400Dark },
  'Tint/Primary/500': { light: b.tintP500Light, dark: b.tintP500Dark },
  'Tint/Primary/600': { light: b.tintP600Light, dark: b.tintP600Dark },
  'Tint/Primary/700': { light: b.tintP700Light, dark: b.tintP700Dark },
  'Tint/Primary/800': { light: b.tintP800Light, dark: b.tintP800Dark },
  'Tint/Primary/900': { light: b.tintP900Light, dark: b.tintP900Dark },

  // ── Primary shades ────────────────────────────────────────────────────────
  'Shade/Primary/100': { light: b.shadeP100Light, dark: b.shadeP100Dark },
  'Shade/Primary/200': { light: b.shadeP200Light, dark: b.shadeP200Dark },
  'Shade/Primary/300': { light: b.shadeP300Light, dark: b.shadeP300Dark },
  'Shade/Primary/400': { light: b.shadeP400Light, dark: b.shadeP400Dark },
  'Shade/Primary/500': { light: b.shadeP500Light, dark: b.shadeP500Dark },
  'Shade/Primary/600': { light: b.shadeP600Light, dark: b.shadeP600Dark },
  'Shade/Primary/700': { light: b.shadeP700Light, dark: b.shadeP700Dark },
  'Shade/Primary/800': { light: b.shadeP800Light, dark: b.shadeP800Dark },
  'Shade/Primary/900': { light: b.shadeP900Light, dark: b.shadeP900Dark },

  // ── Secondary tints ───────────────────────────────────────────────────────
  'Tint/Secondary/100': { light: b.tintS100Light, dark: b.tintS100Dark },
  'Tint/Secondary/200': { light: b.tintS200Light, dark: b.tintS200Dark },
  'Tint/Secondary/300': { light: b.tintS300Light, dark: b.tintS300Dark },
  'Tint/Secondary/400': { light: b.tintS400Light, dark: b.tintS400Dark },
  'Tint/Secondary/500': { light: b.tintS500Light, dark: b.tintS500Dark },
  'Tint/Secondary/600': { light: b.tintS600Light, dark: b.tintS600Dark },
  'Tint/Secondary/700': { light: b.tintS700Light, dark: b.tintS700Dark },
  'Tint/Secondary/800': { light: b.tintS800Light, dark: b.tintS800Dark },
  'Tint/Secondary/900': { light: b.tintS900Light, dark: b.tintS900Dark },

  // ── Secondary shades ──────────────────────────────────────────────────────
  'Shade/Secondary/100': { light: b.shadeSec100Light, dark: b.shadeSec100Dark },
  'Shade/Secondary/200': { light: b.shadeSec200Light, dark: b.shadeSec200Dark },
  'Shade/Secondary/300': { light: b.shadeSec300Light, dark: b.shadeSec300Dark },
  'Shade/Secondary/400': { light: b.shadeSec400Light, dark: b.shadeSec400Dark },
  'Shade/Secondary/500': { light: b.shadeSec500Light, dark: b.shadeSec500Dark },
  'Shade/Secondary/600': { light: b.shadeSec600Light, dark: b.shadeSec600Dark },
  'Shade/Secondary/700': { light: b.shadeSec700Light, dark: b.shadeSec700Dark },
  'Shade/Secondary/800': { light: b.shadeSec800Light, dark: b.shadeSec800Dark },
  'Shade/Secondary/900': { light: b.shadeSec900Light, dark: b.shadeSec900Dark },

  // ── Tertiary tints ────────────────────────────────────────────────────────
  'Tint/Tertiary/100': { light: b.tintT100Light, dark: b.tintS100Dark },
  'Tint/Tertiary/200': { light: b.tintT200Light, dark: b.tintS200Dark },
  'Tint/Tertiary/300': { light: b.tintT300Light, dark: b.tintS300Dark },
  'Tint/Tertiary/400': { light: b.tintT400Light, dark: b.tintS400Dark },
  'Tint/Tertiary/500': { light: b.tintT500Light, dark: b.tintS500Dark },
  'Tint/Tertiary/600': { light: b.tintT600Light, dark: b.tintS600Dark },
  'Tint/Tertiary/700': { light: b.tintT700Light, dark: b.tintS700Dark },
  'Tint/Tertiary/800': { light: b.tintT800Light, dark: b.tintS800Dark },
  'Tint/Tertiary/900': { light: b.tintT900Light, dark: b.tintS900Dark },

  // ── Tertiary 2 tints ──────────────────────────────────────────────────────
  'Tint/Tertiary 2/100': { light: b.tintT2100Light, dark: b.tintS100Dark },
  'Tint/Tertiary 2/200': { light: b.tintT2200Light, dark: b.tintS200Dark },
  'Tint/Tertiary 2/300': { light: b.tintT2300Light, dark: b.tintS300Dark },
  'Tint/Tertiary 2/400': { light: b.tintT2400Light, dark: b.tintS400Dark },
  'Tint/Tertiary 2/500': { light: b.tintT2500Light, dark: b.tintS500Dark },
  'Tint/Tertiary 2/600': { light: b.tintT2600Light, dark: b.tintS600Dark },
  'Tint/Tertiary 2/700': { light: b.tintT2700Light, dark: b.tintS700Dark },
  'Tint/Tertiary 2/800': { light: b.tintT2800Light, dark: b.tintS800Dark },
  'Tint/Tertiary 2/900': { light: b.tintT2900Light, dark: b.tintS900Dark },

  // ── Tertiary shades ───────────────────────────────────────────────────────
  'Shade/Tertiary/100': { light: b.shadeT100Light, dark: b.tintS900Dark },
  'Shade/Tertiary/200': { light: b.shadeT200Light, dark: b.tintS800Dark },
  'Shade/Tertiary/300': { light: b.shadeT300Light, dark: b.tintS700Dark },
  'Shade/Tertiary/400': { light: b.shadeT400Light, dark: b.tintS600Dark },
  'Shade/Tertiary/500': { light: b.shadeT500Light, dark: b.tintS500Dark },
  'Shade/Tertiary/600': { light: b.shadeT600Light, dark: b.tintS400Dark },
  'Shade/Tertiary/700': { light: b.shadeT700Light, dark: b.tintS300Dark },
  'Shade/Tertiary/800': { light: b.shadeT800Light, dark: b.tintS200Dark },
  'Shade/Tertiary/900': { light: b.shadeT900Light, dark: b.tintS100Dark },

  // ── Tertiary 2 shades ─────────────────────────────────────────────────────
  'Shade/Tertiary 2/100': { light: b.shadeT2100Light, dark: b.tintS900Dark },
  'Shade/Tertiary 2/200': { light: b.shadeT2200Light, dark: b.tintS800Dark },
  'Shade/Tertiary 2/300': { light: b.shadeT2300Light, dark: b.tintS700Dark },
  'Shade/Tertiary 2/400': { light: b.shadeT2400Light, dark: b.tintS600Dark },
  'Shade/Tertiary 2/500': { light: b.shadeT2500Light, dark: b.tintS500Dark },
  'Shade/Tertiary 2/600': { light: b.shadeT2600Light, dark: b.tintS400Dark },
  'Shade/Tertiary 2/700': { light: b.shadeT2700Light, dark: b.tintS300Dark },
  'Shade/Tertiary 2/800': { light: b.shadeT2800Light, dark: b.tintS200Dark },
  'Shade/Tertiary 2/900': { light: b.shadeT2900Light, dark: b.tintS100Dark },

  // ── Line chart ────────────────────────────────────────────────────────────
  'Line Chart/line-loss':        { light: b.danger,      dark: b.danger      },
  'Line Chart/gradient-loss':    { light: b.dangerSoft,  dark: b.dangerSoft  },
  'Line Chart/line-gain':        { light: b.success,     dark: b.success     },
  'Line Chart/gradient-gain':    { light: b.successSoft, dark: b.successSoft },
  'Line Chart/line-warning':     { light: b.warning,     dark: b.warning     },
  'Line Chart/gradient-warning': { light: b.warningSoft, dark: b.warningSoft },
  'Line Chart/Natural':          { light: b.natural,     dark: b.natural     },
  'Line Chart/line-brand':       { light: b.primaryLight, dark: b.primaryDark },
  'Line Chart/gradient-brand':   { light: b.primarySoft,  dark: b.primarySoft },
};

export const neon = {
  // ── Main ──────────────────────────────────────────────────────────────────
  'Main - Neon/White':       { light: b.white,        dark: b.white        },
  'Main - Neon/Black':       { light: b.neonBlack,    dark: b.neonBlack    },
  'Main - Neon/Grey':        { light: b.grey,         dark: b.grey         },
  'Main - Neon/Primary':     { light: b.neonPrimary,  dark: b.neonPrimary  },
  'Main - Neon/Secondary':   { light: b.neonSecondary,dark: b.neonSecondary},
  'Main - Neon/Tertiary 1':  { light: b.neonTertiary1,dark: b.neonTertiary1},
  'Main - Neon/Tertiary 2':  { light: b.neonTertiary2,dark: b.neonTertiary2},
  'Main - Neon/Variation':   { light: b.neonVariation, dark: b.neonVariation},
  'Main - Neon/Variation 2': { light: b.neonVariation2,dark: b.neonVariation2},

  // ── Mono (invariant — same light & dark) ──────────────────────────────────
  'Mono/100': { light: b.mono100Light, dark: b.mono100Light },
  'Mono/200': { light: b.mono200Light, dark: b.mono200Light },
  'Mono/300': { light: b.mono300Light, dark: b.mono300Light },
  'Mono/400': { light: b.mono400Light, dark: b.mono400Light },
  'Mono/500': { light: b.mono500,      dark: b.mono500      },
  'Mono/600': { light: b.mono600Light, dark: b.mono600Light },
  'Mono/700': { light: b.mono700Light, dark: b.mono700Light },
  'Mono/800': { light: b.mono800Light, dark: b.mono800Light },
  'Mono/900': { light: b.mono900Light, dark: b.mono900Light },

  // ── Tint/Primary ──────────────────────────────────────────────────────────
  'Tint/Primary/100': { light: b.neonTintP100, dark: b.white },
  'Tint/Primary/200': { light: b.neonTintP200, dark: b.white },
  'Tint/Primary/300': { light: b.neonTintP300, dark: b.white },
  'Tint/Primary/400': { light: b.neonTintP400, dark: b.white },
  'Tint/Primary/500': { light: b.neonTintP500, dark: b.white },
  'Tint/Primary/600': { light: b.neonTintP600, dark: b.white },
  'Tint/Primary/700': { light: b.neonTintP700, dark: b.white },
  'Tint/Primary/800': { light: b.neonTintP800, dark: b.white },
  'Tint/Primary/900': { light: b.neonTintP900, dark: b.white },

  // ── Shade/Primary ─────────────────────────────────────────────────────────
  'Shade/Primary/100': { light: b.neonShadeP100, dark: b.white },
  'Shade/Primary/200': { light: b.neonShadeP200, dark: b.white },
  'Shade/Primary/300': { light: b.neonShadeP300, dark: b.white },
  'Shade/Primary/400': { light: b.neonShadeP400, dark: b.white },
  'Shade/Primary/500': { light: b.neonShadeP500, dark: b.white },
  'Shade/Primary/600': { light: b.neonShadeP600, dark: b.white },
  'Shade/Primary/700': { light: b.neonShadeP700, dark: b.white },
  'Shade/Primary/800': { light: b.neonShadeP800, dark: b.white },
  'Shade/Primary/900': { light: b.neonShadeP900, dark: b.white },

  // ── Tint/Secondary ────────────────────────────────────────────────────────
  'Tint/Secondary/100': { light: b.neonTintSec100, dark: b.white },
  'Tint/Secondary/200': { light: b.neonTintSec200, dark: b.white },
  'Tint/Secondary/300': { light: b.neonTintSec300, dark: b.white },
  'Tint/Secondary/400': { light: b.neonTintSec400, dark: b.white },
  'Tint/Secondary/500': { light: b.neonTintSec500, dark: b.white },
  'Tint/Secondary/600': { light: b.neonTintSec600, dark: b.white },
  'Tint/Secondary/700': { light: b.neonTintSec700, dark: b.white },
  'Tint/Secondary/800': { light: b.neonTintSec800, dark: b.white },
  'Tint/Secondary/900': { light: b.neonTintSec900, dark: b.white },

  // ── Shade (secondary) ─────────────────────────────────────────────────────
  'Shade/100': { light: b.neonShade100, dark: b.white },
  'Shade/200': { light: b.neonShade200, dark: b.white },

  // ── System (invariant) ────────────────────────────────────────────────────
  'System/Danger':  { light: b.danger,  dark: b.danger  },
  'System/Success': { light: b.success, dark: b.success },
  'System/Warning': { light: b.warning, dark: b.warning },
  'System/Natural': { light: b.natural, dark: b.natural },
};

export default { foundation, neon };
