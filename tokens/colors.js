// Layer 1 — Foundation colors (Fyscal_foundation + Neon collections)
// Source: live Figma file 8dGEq5WuFEitIQxYUmezTr
// Each token: { light, dark } matching Figma's Light / Dark modes.

export const foundation = {
  // ── Core ──────────────────────────────────────────────────────────────────
  'Main/White':       { light: '#ffffff', dark: '#171717' },
  'Main/Black':       { light: '#171717', dark: '#ffffff' },
  'Main/Grey':        { light: '#efefef', dark: '#cccccc' },
  'Main/Transparant': { light: '#ffffff00', dark: '#171717' },

  // ── Brand ─────────────────────────────────────────────────────────────────
  'Main/Primary':    { light: '#352eff', dark: '#a1ff5b' },
  'Main/Secondary':  { light: '#0053ff', dark: '#a1ff5b' },
  'Main/Tertiary 1': { light: '#7c9dff', dark: '#7c9dff' },
  'Main/Tertiary 2': { light: '#030192', dark: '#a1ff5b' },
  'Main/Variation':  { light: '#ff00ff', dark: '#ff00ff' },

  // ── Mono scale ────────────────────────────────────────────────────────────
  'Mono/100': { light: '#e5e5e5', dark: '#242424' },
  'Mono/200': { light: '#cccccc', dark: '#484848' },
  'Mono/300': { light: '#b2b2b2', dark: '#6a6a6a' },
  'Mono/400': { light: '#999999', dark: '#666666' },
  'Mono/500': { light: '#7f7f7f', dark: '#7f7f7f' },
  'Mono/600': { light: '#666666', dark: '#999999' },
  'Mono/700': { light: '#4c4c4c', dark: '#b2b2b2' },
  'Mono/800': { light: '#333333', dark: '#cccccc' },
  'Mono/900': { light: '#191919', dark: '#e5e5e5' },

  // ── System ────────────────────────────────────────────────────────────────
  'System/Danger':        { light: '#ff0000', dark: '#e93a2a' },
  'System/Danger-soft':   { light: '#ff00001a', dark: '#ff00001a' },
  'System/Success':       { light: '#629c28', dark: '#629c28' },
  'System/Success-soft':  { light: '#629c281a', dark: '#629c281a' },
  'System/Warning':       { light: '#ff8400', dark: '#ff8400' },
  'System/Warning-soft':  { light: '#ff84001a', dark: '#ff84001a' },
  'System/Natural':       { light: '#d9d9d9', dark: '#d9d9d9' },
  'System/Primary':       { light: '#352eff', dark: '#a1ff5b' },  // alias → Main/Primary
  'System/Primary-soft':  { light: '#352eff1a', dark: '#352eff1a' },

  // ── Primary tints ─────────────────────────────────────────────────────────
  'Tint/Primary/100': { light: '#eaeaff', dark: '#e1e5ef' },
  'Tint/Primary/200': { light: '#d6d5ff', dark: '#c3cce0' },
  'Tint/Primary/300': { light: '#c2c0ff', dark: '#8a9ac0' },
  'Tint/Primary/400': { light: '#aeabff', dark: '#556aa0' },
  'Tint/Primary/500': { light: '#9a96ff', dark: '#3c538f' },
  'Tint/Primary/600': { light: '#8581ff', dark: '#253b7f' },
  'Tint/Primary/700': { light: '#716cff', dark: '#10226e' },
  'Tint/Primary/800': { light: '#5d57ff', dark: '#0a1b61' },
  'Tint/Primary/900': { light: '#4942ff', dark: '#060070' },

  // ── Primary shades ────────────────────────────────────────────────────────
  'Shade/Primary/100': { light: '#2f29e5', dark: '#040050' },
  'Shade/Primary/200': { light: '#2a24cc', dark: '#05005e' },
  'Shade/Primary/300': { light: '#2520b2', dark: '#040050' },
  'Shade/Primary/400': { light: '#1f1b99', dark: '#030043' },
  'Shade/Primary/500': { light: '#1a177f', dark: '#020037' },
  'Shade/Primary/600': { light: '#151266', dark: '#01002a' },
  'Shade/Primary/700': { light: '#0f0d4c', dark: '#01001f' },
  'Shade/Primary/800': { light: '#0a0933', dark: '#000014' },
  'Shade/Primary/900': { light: '#050419', dark: '#010111' },

  // ── Secondary tints ───────────────────────────────────────────────────────
  'Tint/Secondary/100': { light: '#e6edff', dark: '#f6fff1' },
  'Tint/Secondary/200': { light: '#ccddff', dark: '#edffe3' },
  'Tint/Secondary/300': { light: '#b2cbff', dark: '#e4ffd5' },
  'Tint/Secondary/400': { light: '#9abaff', dark: '#d2ffb7' },
  'Tint/Secondary/500': { light: '#6697ff', dark: '#c9ffa7' },
  'Tint/Secondary/600': { light: '#4c86ff', dark: '#bfff96' },
  'Tint/Secondary/700': { light: '#3276ff', dark: '#b5ff85' },
  'Tint/Secondary/800': { light: '#1964ff', dark: '#aeff79' },
  'Tint/Secondary/900': { light: '#0053ff', dark: '#a3ff68' },

  // ── Secondary shades ──────────────────────────────────────────────────────
  'Shade/Secondary/100': { light: '#004ae6', dark: '#8bde4e' },
  'Shade/Secondary/200': { light: '#0042cc', dark: '#76be41' },
  'Shade/Secondary/300': { light: '#003ab2', dark: '#629e35' },
  'Shade/Secondary/400': { light: '#003199', dark: '#4e8029' },
  'Shade/Secondary/500': { light: '#00297f', dark: '#3c631e' },
  'Shade/Secondary/600': { light: '#002166', dark: '#2a4813' },
  'Shade/Secondary/700': { light: '#00184c', dark: '#233c10' },
  'Shade/Secondary/800': { light: '#000f33', dark: '#1c300d' },
  'Shade/Secondary/900': { light: '#000819', dark: '#010300' },

  // ── Tertiary tints ────────────────────────────────────────────────────────
  'Tint/Tertiary/100': { light: '#f1f5ff', dark: '#f6fff1' },
  'Tint/Tertiary/200': { light: '#e4ebff', dark: '#edffe3' },
  'Tint/Tertiary/300': { light: '#d7e1ff', dark: '#e4ffd5' },
  'Tint/Tertiary/400': { light: '#cbd7ff', dark: '#d2ffb7' },
  'Tint/Tertiary/500': { light: '#b0c5ff', dark: '#c9ffa7' },
  'Tint/Tertiary/600': { light: '#a4bbff', dark: '#bfff96' },
  'Tint/Tertiary/700': { light: '#96b0ff', dark: '#b5ff85' },
  'Tint/Tertiary/800': { light: '#89a6ff', dark: '#aeff79' },
  'Tint/Tertiary/900': { light: '#7c9dff', dark: '#a3ff68' },

  // ── Tertiary 2 tints ──────────────────────────────────────────────────────
  'Tint/Tertiary 2/100': { light: '#e5e5f4', dark: '#f6fff1' },
  'Tint/Tertiary 2/200': { light: '#cccce9', dark: '#edffe3' },
  'Tint/Tertiary 2/300': { light: '#b3b2de', dark: '#e4ffd5' },
  'Tint/Tertiary 2/400': { light: '#9a99d3', dark: '#d2ffb7' },
  'Tint/Tertiary 2/500': { light: '#8180c8', dark: '#c9ffa7' },
  'Tint/Tertiary 2/600': { light: '#6766bd', dark: '#bfff96' },
  'Tint/Tertiary 2/700': { light: '#4e4db2', dark: '#b5ff85' },
  'Tint/Tertiary 2/800': { light: '#3533a7', dark: '#aeff79' },
  'Tint/Tertiary 2/900': { light: '#1c1a9c', dark: '#a3ff68' },

  // ── Tertiary shades ───────────────────────────────────────────────────────
  'Shade/Tertiary/100': { light: '#6f8de5', dark: '#a3ff68' },
  'Shade/Tertiary/200': { light: '#637dcc', dark: '#aeff79' },
  'Shade/Tertiary/300': { light: '#566db2', dark: '#b5ff85' },
  'Shade/Tertiary/400': { light: '#4a5f99', dark: '#bfff96' },
  'Shade/Tertiary/500': { light: '#3e4e7f', dark: '#c9ffa7' },
  'Shade/Tertiary/600': { light: '#313e66', dark: '#d2ffb7' },
  'Shade/Tertiary/700': { light: '#252f4c', dark: '#e4ffd5' },
  'Shade/Tertiary/800': { light: '#171f34', dark: '#edffe3' },
  'Shade/Tertiary/900': { light: '#0b0f19', dark: '#f6fff1' },

  // ── Tertiary 2 shades ─────────────────────────────────────────────────────
  'Shade/Tertiary 2/100': { light: '#020084', dark: '#a3ff68' },
  'Shade/Tertiary 2/200': { light: '#020074', dark: '#aeff79' },
  'Shade/Tertiary 2/300': { light: '#020066', dark: '#b5ff85' },
  'Shade/Tertiary 2/400': { light: '#010057', dark: '#bfff96' },
  'Shade/Tertiary 2/500': { light: '#010049', dark: '#c9ffa7' },
  'Shade/Tertiary 2/600': { light: '#01003a', dark: '#d2ffb7' },
  'Shade/Tertiary 2/700': { light: '#00002b', dark: '#e4ffd5' },
  'Shade/Tertiary 2/800': { light: '#00001d', dark: '#edffe3' },
  'Shade/Tertiary 2/900': { light: '#00000e', dark: '#f6fff1' },

  // ── Line chart ────────────────────────────────────────────────────────────
  'Line Chart/line-loss':        { light: '#ff0000', dark: '#ff0000' },
  'Line Chart/gradient-loss':    { light: '#ff00001a', dark: '#ff00001a' },
  'Line Chart/line-gain':        { light: '#629c28', dark: '#629c28' },
  'Line Chart/gradient-gain':    { light: '#629c281a', dark: '#629c281a' },
  'Line Chart/line-warning':     { light: '#ff8400', dark: '#ff8400' },
  'Line Chart/gradient-warning': { light: '#ff84001a', dark: '#ff84001a' },
  'Line Chart/Natural':          { light: '#d9d9d9', dark: '#d9d9d9' },
  'Line Chart/line-brand':       { light: '#352eff', dark: '#a1ff5b' },
  'Line Chart/gradient-brand':   { light: '#352eff1a', dark: '#352eff1a' },
};

export const neon = {
  'Main - Neon/White':      { light: '#f9f9f9', dark: '#ffffff' },
  'Main - Neon/Black':      { light: '#101010', dark: '#101010' },
  'Main - Neon/Grey':       { light: '#efefef', dark: '#efefef' },
  'Main - Neon/Primary':    { light: '#05005d', dark: '#05005d' },
  'Main - Neon/Secondary':  { light: '#a1ff5b', dark: '#a1ff5b' },
  'Main - Neon/Tertiary 1': { light: '#4af482', dark: '#4af482' },
  'Main - Neon/Tertiary 2': { light: '#00ffff', dark: '#00ffff' },
  'Main - Neon/Variation':  { light: '#ff0090', dark: '#ff0090' },
  'Main - Neon/Variation 2':{ light: '#2d34ef', dark: '#2d34ef' },

  'Mono/100': { light: '#e5e5e5', dark: '#e5e5e5' },
  'Mono/200': { light: '#cccccc', dark: '#cccccc' },
  'Mono/300': { light: '#b2b2b2', dark: '#b2b2b2' },
  'Mono/400': { light: '#999999', dark: '#999999' },
  'Mono/500': { light: '#7f7f7f', dark: '#7f7f7f' },
  'Mono/600': { light: '#666666', dark: '#666666' },
  'Mono/700': { light: '#4c4c4c', dark: '#4c4c4c' },
  'Mono/800': { light: '#333333', dark: '#333333' },
  'Mono/900': { light: '#191919', dark: '#191919' },

  'Tint/Primary/100': { light: '#fafaff', dark: '#ffffff' },
  'Tint/Primary/200': { light: '#e8e6ff', dark: '#ffffff' },
  'Tint/Primary/300': { light: '#d5d3ff', dark: '#ffffff' },
  'Tint/Primary/400': { light: '#c4bfff', dark: '#ffffff' },
  'Tint/Primary/500': { light: '#b0abff', dark: '#ffffff' },
  'Tint/Primary/600': { light: '#9d98ff', dark: '#ffffff' },
  'Tint/Primary/700': { light: '#8b84ff', dark: '#ffffff' },
  'Tint/Primary/800': { light: '#7871ff', dark: '#ffffff' },
  'Tint/Primary/900': { light: '#665eff', dark: '#ffffff' },

  'Shade/Primary/100': { light: '#05005d', dark: '#ffffff' },
  'Shade/Primary/200': { light: '#060071', dark: '#ffffff' },
  'Shade/Primary/300': { light: '#070085', dark: '#ffffff' },
  'Shade/Primary/400': { light: '#090098', dark: '#ffffff' },
  'Shade/Primary/500': { light: '#0900ab', dark: '#ffffff' },
  'Shade/Primary/600': { light: '#0a00bf', dark: '#ffffff' },
  'Shade/Primary/700': { light: '#0b00d4', dark: '#ffffff' },
  'Shade/Primary/800': { light: '#0c00e6', dark: '#ffffff' },
  'Shade/Primary/900': { light: '#0d00fa', dark: '#ffffff' },

  'Tint/Secondary/100': { light: '#fbfff9', dark: '#ffffff' },
  'Tint/Secondary/200': { light: '#f0ffe4', dark: '#ffffff' },
  'Tint/Secondary/300': { light: '#e4ffd1', dark: '#ffffff' },
  'Tint/Secondary/400': { light: '#daffbe', dark: '#ffffff' },
  'Tint/Secondary/500': { light: '#ceffa9', dark: '#ffffff' },
  'Tint/Secondary/600': { light: '#c4ff96', dark: '#ffffff' },
  'Tint/Secondary/700': { light: '#b8ff82', dark: '#ffffff' },
  'Tint/Secondary/800': { light: '#adff6f', dark: '#ffffff' },
  'Tint/Secondary/900': { light: '#96ff47', dark: '#ffffff' },

  'Shade/100': { light: '#6bf800', dark: '#ffffff' },
  'Shade/200': { light: '#62e400', dark: '#ffffff' },

  'System/Danger':  { light: '#ff0000', dark: '#ff0000' },
  'System/Success': { light: '#629c28', dark: '#629c28' },
  'System/Warning': { light: '#ff8400', dark: '#ff8400' },
  'System/Natural': { light: '#d9d9d9', dark: '#d9d9d9' },
};

export default { foundation, neon };
