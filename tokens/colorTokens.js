// Layer 2 — Semantic & component color tokens
// Source: Fyscal_token collection, Figma file 8dGEq5WuFEitIQxYUmezTr
// Keys match Figma variable names exactly (/ separators, original casing, original typos).
// Dark values are alias-resolved through Fyscal_foundation Light → Dark mode switching.

// ─── Background ───────────────────────────────────────────────────────────────
export const background = {
  'background/bg-default':   { light: '#ffffff', dark: '#171717' }, // → Main/White
  'background/bg-secondary': { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'background/bg-tertiary':  { light: '#e6edff', dark: '#f6fff1' }, // → Tint/Secondary/100
};

// ─── Text ─────────────────────────────────────────────────────────────────────
export const text = {
  'main-text/default':     { light: '#171717', dark: '#ffffff' }, // → Main/Black
  'main-text/description': { light: '#7f7f7f', dark: '#7f7f7f' }, // → Mono/500 (neutral)
  'main-text/placeholder': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300
  'main-text/disabled':    { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'main-text/brand':       { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'main-text/inverterd':   { light: '#ffffff', dark: '#171717' }, // → Main/White (sic: "inverterd")
};

// ─── Icon ─────────────────────────────────────────────────────────────────────
export const icon = {
  'icon/default':  { light: '#171717', dark: '#ffffff' }, // → Main/Black
  'icon/active':   { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'icon/subtle':   { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300
  'icon/disabled': { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'icon/inverted': { light: '#ffffff', dark: '#171717' }, // → Main/White
};

// ─── Button — primary ─────────────────────────────────────────────────────────
export const button = {
  'btn/primary/default':       { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/primary/hover':         { light: '#7c9dff', dark: '#7c9dff' }, // → Main/Tertiary 1
  'btn/primary/clicked':       { light: '#030192', dark: '#a1ff5b' }, // → Main/Tertiary 2
  'btn/primary/disabled':      { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'btn/primary/loading':       { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/primary/text-default':  { light: '#ffffff', dark: '#171717' }, // → Main/White
  'btn/primary/text-inverted': { light: '#171717', dark: '#ffffff' }, // → Main/Black

  // Secondary
  'btn/secondary/default':          { light: '#ffffff00', dark: '#171717' }, // → Main/Transparant
  'btn/secondary/hover':            { light: '#efefef',   dark: '#cccccc' }, // → Main/Grey
  'btn/secondary/clicked':          { light: '#352eff',   dark: '#a1ff5b' }, // → Main/Primary
  'btn/secondary/disabled':         { light: '#ffffff00', dark: '#171717' }, // → Main/Transparant
  'btn/secondary/loading':          { light: '#ffffff',   dark: '#171717' }, // → Main/White
  'btn/secondary/default-outline':  { light: '#efefef',   dark: '#171717' }, // per Figma token
  'btn/secondary/hover-outline':    { light: '#7c9dff',   dark: '#7c9dff' }, // → Main/Tertiary 1
  'btn/secondary/clicked-outline':  { light: '#ffffff',   dark: '#171717' }, // → Main/White
  'btn/secondary/loading-outline':  { light: '#352eff',   dark: '#a1ff5b' }, // → Main/Primary
  'btn/secondary/disabled-outline': { light: '#cccccc',   dark: '#484848' }, // → Mono/200
  'btn/secondary/text-default':     { light: '#ffffff',   dark: '#171717' }, // → Main/White
  'btn/secondary/text-inverted':    { light: '#171717',   dark: '#ffffff' }, // → Main/Black

  // Text-only
  'btn/textonly/default':  { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/textonly/hover':    { light: '#7c9dff', dark: '#7c9dff' }, // → Main/Tertiary 1
  'btn/textonly/clicked':  { light: '#030192', dark: '#a1ff5b' }, // → Main/Tertiary 2
  'btn/textonly/disabled': { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'btn/textonly/loading':  { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary

  // Sliding
  'btn/sliding/default':          { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/sliding/hover':            { light: '#7c9dff', dark: '#7c9dff' }, // → Main/Tertiary 1
  'btn/sliding/clicked':          { light: '#030192', dark: '#a1ff5b' }, // → Main/Tertiary 2
  'btn/sliding/disabled':         { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'btn/sliding/loading':          { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/sliding/Bg':               { light: '#ffffff', dark: '#171717' }, // → Main/White
  'btn/sliding/sliding-disabled': { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'btn/sliding/text-default':     { light: '#ffffff', dark: '#171717' }, // → Main/White
  'btn/sliding/text-inverted':    { light: '#171717', dark: '#ffffff' }, // → Main/Black

  // Swipe-up
  'btn/swipeup/default':       { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/swipeup/hover':         { light: '#7c9dff', dark: '#7c9dff' }, // → Main/Tertiary 1
  'btn/swipeup/clicked':       { light: '#030192', dark: '#a1ff5b' }, // → Main/Tertiary 2
  'btn/swipeup/disabled':      { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'btn/swipeup/loading':       { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'btn/swipeup/Bg 2':          { light: '#e6edff', dark: '#f6fff1' }, // → Tint/Secondary/100
  'btn/swipeup/text-default':  { light: '#ffffff', dark: '#171717' }, // → Main/White
  'btn/swipeup/text-inverted': { light: '#171717', dark: '#ffffff' }, // → Main/Black
};

// ─── Input field ──────────────────────────────────────────────────────────────
export const inputField = {
  // Default state
  'input-field/default/bg-box':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'input-field/default/outline-box':      { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'input-field/default/text-placeholder': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300

  // Active state
  'input-field/active/bg-box-active':      { light: '#ffffff', dark: '#171717' }, // → Main/White
  'input-field/active/outline-box-active': { light: '#191919', dark: '#e5e5e5' }, // → Mono/900
  'input-field/active/text-active':        { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  // Focus state
  'input-field/focus/bg-box':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'input-field/focus/outline-box':      { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'input-field/focus/text-placeholder': { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  // Error state (both modes identical per spec)
  'input-field/error/bg-box':           { light: '#ff00001a', dark: '#ff00001a' },
  'input-field/error/outline-box':      { light: '#ff0000',   dark: '#ff0000'   },
  'input-field/error/text-placeholder': { light: '#191919',   dark: '#191919'   },
  'input-field/error/label-error':      { light: '#ff0000',   dark: '#ff0000'   },
  'input-field/error/icon-error':       { light: '#ff0000',   dark: '#ff0000'   },

  // Disabled state (both modes identical per spec)
  'input-field/disabled/bg-box-disabled':      { light: '#efefef', dark: '#efefef' },
  'input-field/disabled/outline-box-disabled': { light: '#cccccc', dark: '#cccccc' },
  'input-field/disabled/text-disabled':        { light: '#b2b2b2', dark: '#e5e5e5' },
};

// ─── OTP ──────────────────────────────────────────────────────────────────────
export const otp = {
  'OTP/default/bg-box':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'OTP/default/outline-box':      { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'OTP/default/text-placeholder': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300

  'OTP/focus/bg-box':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'OTP/focus/outline-box':      { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'OTP/focus/text-placeholder': { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  'OTP/active/bg-box-active':      { light: '#ffffff', dark: '#171717' }, // → Main/White
  'OTP/active/outline-box-active': { light: '#191919', dark: '#e5e5e5' }, // → Mono/900
  'OTP/active/text-active':        { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  'OTP/disabled/bg-box-disabled':      { light: '#efefef', dark: '#efefef' },
  'OTP/disabled/outline-box-disabled': { light: '#cccccc', dark: '#cccccc' },
  'OTP/disabled/text-disabled':        { light: '#cccccc', dark: '#cccccc' },
};

// ─── Checkbox ─────────────────────────────────────────────────────────────────
export const checkbox = {
  'Checkbox/default/bg-box':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'Checkbox/default/outline-box':      { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'Checkbox/default/text-placeholder': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300

  'Checkbox/active/bg-box-active':      { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'Checkbox/active/outline-box-active': { light: '#191919', dark: '#e5e5e5' }, // → Mono/900
  'Checkbox/active/text-active':        { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  'Checkbox/disabled/bg-box-disabled':      { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'Checkbox/disabled/outline-box-disabled': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300
  'Checkbox/disabled/text-disabled':        { light: '#cccccc', dark: '#484848' }, // → Mono/200
};

// ─── Toggle ───────────────────────────────────────────────────────────────────
export const toggle = {
  'toggle/default/bg-box':           { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'toggle/default/text-placeholder': { light: '#b2b2b2', dark: '#6a6a6a' }, // → Mono/300

  'toggle/active/bg-box-active': { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'toggle/active/text-active':   { light: '#191919', dark: '#e5e5e5' }, // → Mono/900

  'toggle/disabled/bg-box-disabled':   { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'toggle/disabled/text-disabled':     { light: '#cccccc', dark: '#484848' }, // → Mono/200
  'toggle/disabled/bg-box-disabled 2': { light: '#e4ebff', dark: '#e4ebff' }, // → Tint/Primary/100 (approx)
};

// ─── Alert ────────────────────────────────────────────────────────────────────
// Note: "waring" is the Figma token name (sic) — do NOT correct.
export const alert = {
  'alert/primary/bg-box':      { light: '#352eff1a', dark: '#352eff1a' }, // → System/Primary-soft
  'alert/primary/text-brand':  { light: '#352eff',   dark: '#a1ff5b'   }, // → Main/Primary
  'alert/primary/icon':        { light: '#352eff',   dark: '#a1ff5b'   }, // → Main/Primary

  'alert/waring/bg-box':       { light: '#ff84001a', dark: '#ff84001a' }, // → System/Warning-soft
  'alert/waring/text-warning': { light: '#ff8400',   dark: '#ff8400'   }, // → System/Warning
  'alert/waring/icon':         { light: '#ff8400',   dark: '#ff8400'   }, // → System/Warning

  'alert/success/bg-box':       { light: '#629c281a', dark: '#629c281a' }, // → System/Success-soft
  'alert/success/text-success': { light: '#629c28',   dark: '#629c28'   }, // → System/Success
  'alert/success/icon':         { light: '#629c28',   dark: '#629c28'   }, // → System/Success

  'alert/danger/bg-box':       { light: '#ff00001a', dark: '#ff00001a' }, // → System/Danger-soft
  'alert/danger/text-danger':  { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
  'alert/danger/icon':         { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
};

// ─── Badge & Chip ─────────────────────────────────────────────────────────────
// Note: "waring" is the Figma token name (sic) — do NOT correct.
export const badgeChip = {
  'badge & chip/primary/bg-box':  { light: '#352eff',   dark: '#a1ff5b' }, // → Main/Primary
  'badge & chip/primary/text':    { light: '#ffffff',   dark: '#171717' }, // → Main/White
  'badge & chip/primary/outline': { light: '#7c9dff',   dark: '#7c9dff' }, // → Main/Tertiary 1
  'badge & chip/primary/icon':    { light: '#ffffff',   dark: '#171717' }, // → Main/White

  'badge & chip/white/bg-box':  { light: '#e5e5e5', dark: '#242424' }, // → Mono/100
  'badge & chip/white/text':    { light: '#171717', dark: '#ffffff'  }, // → Main/Black
  'badge & chip/white/outline': { light: '#efefef', dark: '#cccccc'  }, // → Main/Grey
  'badge & chip/white/icon':    { light: '#171717', dark: '#ffffff'  }, // → Main/Black

  'badge & chip/waring/bg-box':  { light: '#ff84001a', dark: '#ff84001a' }, // → System/Warning-soft
  'badge & chip/waring/text':    { light: '#ff8400',   dark: '#ff8400'   }, // → System/Warning
  'badge & chip/waring/outline': { light: '#ff8400',   dark: '#ff8400'   }, // → System/Warning
  'badge & chip/waring/icon':    { light: '#ff8400',   dark: '#ff8400'   }, // → System/Warning

  'badge & chip/success/bg-box':  { light: '#629c281a', dark: '#629c281a' }, // → System/Success-soft
  'badge & chip/success/text':    { light: '#629c28',   dark: '#629c28'   }, // → System/Success
  'badge & chip/success/outline': { light: '#629c28',   dark: '#629c28'   }, // → System/Success
  'badge & chip/success/icon':    { light: '#629c28',   dark: '#629c28'   }, // → System/Success

  'badge & chip/danger/bg-box':  { light: '#ff00001a', dark: '#ff00001a' }, // → System/Danger-soft
  'badge & chip/danger/text':    { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
  'badge & chip/danger/outline': { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
  'badge & chip/danger/icon':    { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
};

// ─── Toast ────────────────────────────────────────────────────────────────────
export const toast = {
  'toast/bg-default': { light: '#ffffff', dark: '#171717' }, // → Main/White
  'toast/text-title': { light: '#171717', dark: '#ffffff'  }, // → Main/Black
  'toast/text-desc':  { light: '#7f7f7f', dark: '#7f7f7f'  }, // → Mono/500
  'toast/icon':       { light: '#171717', dark: '#ffffff'  }, // → Main/Black
  'toast/outline':    { light: '#efefef', dark: '#cccccc'  }, // → Main/Grey
};

// ─── Divider ──────────────────────────────────────────────────────────────────
// Figma token name is "devider" (intentional typo — match exactly, never correct).
export const divider = {
  'devider/default': { light: '#efefef', dark: '#484848' },
};

// ─── Border ───────────────────────────────────────────────────────────────────
export const border = {
  'border/default':  { light: '#171717', dark: '#ffffff' }, // → Main/Black
  'border/inverted': { light: '#ffffff', dark: '#171717' }, // → Main/White
  'border/active':   { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
  'border/subtle':   { light: '#efefef', dark: '#b2b2b2' }, // per Figma token
  'border/disabled': { light: '#cccccc', dark: '#484848' }, // → Mono/200
};

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navBar = {
  'nav bar/bg-primary':   { light: '#030192', dark: '#ffffff' }, // → Main/Tertiary 2 (light) / white (dark)
  'nav bar/bg-secondary': { light: '#efefef', dark: '#ffffff' }, // → Main/Grey
  'nav bar/bg-tertiary':  { light: '#ffffff', dark: '#ffffff' }, // → Main/White (both)
  'nav bar/bg-card':      { light: '#efefef', dark: '#ffffff' }, // → Main/Grey
  'nav bar/active-state': { light: '#352eff', dark: '#ffffff' }, // per Figma token
  'nav bar/icon-default': { light: '#171717', dark: '#ffffff' }, // per Figma token
  'nav bar/text-default': { light: '#171717', dark: '#ffffff' }, // per Figma token
};

export const menu = {
  'menu/bg-primary':   { light: '#030192', dark: '#ffffff' }, // → Main/Tertiary 2
  'menu/bg-secondary': { light: '#efefef', dark: '#ffffff' }, // → Main/Grey
  'menu/bg-tertiary':  { light: '#ffffff', dark: '#ffffff' }, // → Main/White
};

// ─── Tags (from TOKEN.json component layer) ───────────────────────────────────
export const tags = {
  errorBg:     { light: '#ee4d37', dark: '#ee4d37' },
  errorText:   { light: '#ffffff', dark: '#ffffff' },
  successBg:   { light: '#e6f9f1', dark: '#e6f9f1' },
  successText: { light: '#06c270', dark: '#06c270' },
  infoBg:      { light: '#c2d0f2', dark: '#c2d0f2' },
  infoText:    { light: '#144cc7', dark: '#144cc7' },
  warningBg:   { light: '#fbddc2', dark: '#fbddc2' },
  warningText: { light: '#f08d32', dark: '#f08d32' },
};

// ─── Search (from TOKEN.json component layer) ────────────────────────────────
export const search = {
  default:             { light: '#8a8a8a', dark: '#8a8a8a' },
  active:              { light: '#0d0d0d', dark: '#0d0d0d' },
  focus:               { light: '#6a35ff', dark: '#6a35ff' },
  disabled:            { light: '#d2d2d2', dark: '#d2d2d2' },
  errorState:          { light: '#ee4d37', dark: '#ee4d37' },
  defaultPlaceholder:  { light: '#8a8a8a', dark: '#8a8a8a' },
  disabledText:        { light: '#d2d2d2', dark: '#d2d2d2' },
};

// ─── Loader ───────────────────────────────────────────────────────────────────
export const loader = {
  'loader/spin': { light: '#352eff', dark: '#a1ff5b' }, // → Main/Primary
};

// ─── Coachmark ────────────────────────────────────────────────────────────────
export const coachmark = {
  'coachmark/dots':             { light: '#352eff', dark: '#ffffff' }, // → Main/Primary (light) / white (dark)
  'coachmark/dot-dash':         { light: '#352eff', dark: '#ffffff' },
  'coachmark/text-title':       { light: '#ffffff', dark: '#ffffff' }, // always white (dark bg component)
  'coachmark/text-description': { light: '#ffffff', dark: '#ffffff' },
};

// ─── Bubble ───────────────────────────────────────────────────────────────────
export const bubble = {
  'bubble/bg-incoming':    { light: '#efefef',   dark: '#ffffff' }, // per Figma token
  'bubble/bg-outcoming':   { light: '#352eff19', dark: '#ffffff' }, // per Figma token
  'bubble/name-incoming':  { light: '#352eff',   dark: '#ffffff' }, // per Figma token
  'bubble/text-outcoming': { light: '#171717',   dark: '#ffffff' }, // per Figma token
  'bubble/text-incoming':  { light: '#171717',   dark: '#ffffff' }, // per Figma token
};

// ─── Balance ──────────────────────────────────────────────────────────────────
export const balance = {
  'Balance/Bg':           { light: '#ffffff', dark: '#171717' }, // → Main/White
  'Balance/Bg-secondary': { light: '#efefef', dark: '#cccccc' }, // → Main/Grey
};

// ─── Gain & Loss ──────────────────────────────────────────────────────────────
export const gainLoss = {
  'gain&loss/success/bg-box':    { light: '#629c281a', dark: '#629c281a' }, // → System/Success-soft
  'gain&loss/success/text-gain': { light: '#629c28',   dark: '#629c28'   }, // → System/Success
  'gain&loss/success/icon':      { light: '#629c28',   dark: '#629c28'   }, // → System/Success
  'gain&loss/danger/bg-box':     { light: '#ff00001a', dark: '#ff00001a' }, // → System/Danger-soft
  'gain&loss/danger/text-loss':  { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
  'gain&loss/danger/icon':       { light: '#ff0000',   dark: '#ff0000'   }, // fixed red
};

export default {
  background, text, icon, button, inputField, otp, checkbox,
  toggle, alert, badgeChip, toast, divider, border, navBar,
  menu, tags, search, loader, coachmark, bubble, balance, gainLoss,
};
