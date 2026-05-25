// Layer 2 — Semantic & component color tokens
// Source: Fyscal_token collection, Figma file 8dGEq5WuFEitIQxYUmezTr
// Keys match Figma variable names exactly (/ separators, original casing, original typos).
// No hex values here — all values reference foundation tokens from colors.js.

import { foundation } from './colors';

const f = foundation;

// ─── Background ───────────────────────────────────────────────────────────────
export const background = {
  'background/bg-default':   f['Main/White'],           // #ffffff / #171717
  'background/bg-secondary': f['Mono/100'],             // #e5e5e5 / #242424
  'background/bg-tertiary':  f['Tint/Secondary/100'],   // #e6edff / #f6fff1
};

// ─── Text ─────────────────────────────────────────────────────────────────────
export const text = {
  'main-text/default':     f['Main/Black'],    // #171717 / #ffffff
  'main-text/description': f['Mono/500'],      // #7f7f7f / #7f7f7f
  'main-text/placeholder': f['Mono/300'],      // #b2b2b2 / #6a6a6a
  'main-text/disabled':    f['Mono/200'],      // #cccccc / #484848
  'main-text/brand':       f['Main/Primary'],  // #352eff / #a1ff5b
  'main-text/inverterd':   f['Main/White'],    // #ffffff / #171717 (sic: "inverterd")
};

// ─── Icon ─────────────────────────────────────────────────────────────────────
export const icon = {
  'icon/default':  f['Main/Black'],   // #171717 / #ffffff
  'icon/active':   f['Main/Primary'], // #352eff / #a1ff5b
  'icon/subtle':   f['Mono/300'],     // #b2b2b2 / #6a6a6a
  'icon/disabled': f['Mono/200'],     // #cccccc / #484848
  'icon/inverted': f['Main/White'],   // #ffffff / #171717
};

// ─── Button — primary ─────────────────────────────────────────────────────────
export const button = {
  'btn/primary/default':       f['Main/Primary'],    // #352eff / #a1ff5b
  'btn/primary/hover':         f['Main/Tertiary 1'], // #7c9dff / #7c9dff
  'btn/primary/clicked':       f['Main/Tertiary 2'], // #030192 / #a1ff5b
  'btn/primary/disabled':      f['Mono/100'],        // #e5e5e5 / #242424
  'btn/primary/loading':       f['Main/Primary'],    // #352eff / #a1ff5b
  'btn/primary/text-default':  f['Main/White'],      // #ffffff / #171717
  'btn/primary/text-inverted': f['Main/Black'],      // #171717 / #ffffff

  // Secondary
  'btn/secondary/default':          f['Main/Transparant'],  // #ffffff00 / #171717
  'btn/secondary/hover':            f['Main/Grey'],         // #efefef / #cccccc
  'btn/secondary/clicked':          f['Main/Primary'],      // #352eff / #a1ff5b
  'btn/secondary/disabled':         f['Main/Transparant'],  // #ffffff00 / #171717
  'btn/secondary/loading':          f['Main/White'],        // #ffffff / #171717
  'btn/secondary/default-outline':  { light: f['Main/Grey'].light, dark: f['Main/Black'].dark },  // per Figma token
  'btn/secondary/hover-outline':    f['Main/Tertiary 1'],   // #7c9dff / #7c9dff
  'btn/secondary/clicked-outline':  f['Main/White'],        // #ffffff / #171717
  'btn/secondary/loading-outline':  f['Main/Primary'],      // #352eff / #a1ff5b
  'btn/secondary/disabled-outline': f['Mono/200'],          // #cccccc / #484848
  'btn/secondary/text-default':     f['Main/White'],        // #ffffff / #171717
  'btn/secondary/text-inverted':    f['Main/Black'],        // #171717 / #ffffff

  // Text-only
  'btn/textonly/default':  f['Main/Primary'],    // #352eff / #a1ff5b
  'btn/textonly/hover':    f['Main/Tertiary 1'], // #7c9dff / #7c9dff
  'btn/textonly/clicked':  f['Main/Tertiary 2'], // #030192 / #a1ff5b
  'btn/textonly/disabled': f['Mono/100'],        // #e5e5e5 / #242424
  'btn/textonly/loading':  f['Main/Primary'],    // #352eff / #a1ff5b

  // Sliding
  'btn/sliding/default':          f['Main/Primary'],    // #352eff / #a1ff5b
  'btn/sliding/hover':            f['Main/Tertiary 1'], // #7c9dff / #7c9dff
  'btn/sliding/clicked':          f['Main/Tertiary 2'], // #030192 / #a1ff5b
  'btn/sliding/disabled':         f['Mono/100'],        // #e5e5e5 / #242424
  'btn/sliding/loading':          f['Main/Primary'],    // #352eff / #a1ff5b
  'btn/sliding/Bg':               f['Main/White'],      // #ffffff / #171717
  'btn/sliding/sliding-disabled': f['Mono/200'],        // #cccccc / #484848
  'btn/sliding/text-default':     f['Main/White'],      // #ffffff / #171717
  'btn/sliding/text-inverted':    f['Main/Black'],      // #171717 / #ffffff

  // Swipe-up
  'btn/swipeup/default':       f['Main/Primary'],       // #352eff / #a1ff5b
  'btn/swipeup/hover':         f['Main/Tertiary 1'],    // #7c9dff / #7c9dff
  'btn/swipeup/clicked':       f['Main/Tertiary 2'],    // #030192 / #a1ff5b
  'btn/swipeup/disabled':      f['Mono/100'],           // #e5e5e5 / #242424
  'btn/swipeup/loading':       f['Main/Primary'],       // #352eff / #a1ff5b
  'btn/swipeup/Bg 2':          f['Tint/Secondary/100'], // #e6edff / #f6fff1
  'btn/swipeup/text-default':  f['Main/White'],         // #ffffff / #171717
  'btn/swipeup/text-inverted': f['Main/Black'],         // #171717 / #ffffff
};

// ─── Input field ──────────────────────────────────────────────────────────────
export const inputField = {
  // Default state
  'input-field/default/bg-box':           f['Main/White'], // #ffffff / #171717
  'input-field/default/outline-box':      f['Mono/200'],   // #cccccc / #484848
  'input-field/default/text-placeholder': f['Mono/300'],   // #b2b2b2 / #6a6a6a

  // Active state
  'input-field/active/bg-box-active':      f['Main/White'], // #ffffff / #171717
  'input-field/active/outline-box-active': f['Mono/900'],   // #191919 / #e5e5e5
  'input-field/active/text-active':        f['Mono/900'],   // #191919 / #e5e5e5

  // Focus state
  'input-field/focus/bg-box':           f['Main/White'],   // #ffffff / #171717
  'input-field/focus/outline-box':      f['Main/Primary'], // #352eff / #a1ff5b
  'input-field/focus/text-placeholder': f['Mono/900'],     // #191919 / #e5e5e5

  // Error state (both modes identical per spec)
  'input-field/error/bg-box':           f['System/Danger-soft'], // #ff00001a
  'input-field/error/outline-box':      f['System/Danger'],      // #ff0000
  'input-field/error/text-placeholder': { light: f['Mono/900'].light, dark: f['Mono/900'].light }, // #191919 both
  'input-field/error/label-error':      f['System/Danger'],      // #ff0000
  'input-field/error/icon-error':       f['System/Danger'],      // #ff0000

  // Disabled state (both modes identical per spec)
  'input-field/disabled/bg-box-disabled':      { light: f['Main/Grey'].light, dark: f['Main/Grey'].light }, // #efefef both
  'input-field/disabled/outline-box-disabled': { light: f['Mono/200'].light, dark: f['Mono/200'].light },   // #cccccc both
  'input-field/disabled/text-disabled':        { light: f['Mono/300'].light, dark: f['Mono/900'].dark },    // #b2b2b2 / #e5e5e5
};

// ─── OTP ──────────────────────────────────────────────────────────────────────
export const otp = {
  'OTP/default/bg-box':           f['Main/White'], // #ffffff / #171717
  'OTP/default/outline-box':      f['Mono/200'],   // #cccccc / #484848
  'OTP/default/text-placeholder': f['Mono/300'],   // #b2b2b2 / #6a6a6a

  'OTP/focus/bg-box':           f['Main/White'],   // #ffffff / #171717
  'OTP/focus/outline-box':      f['Main/Primary'], // #352eff / #a1ff5b
  'OTP/focus/text-placeholder': f['Mono/900'],     // #191919 / #e5e5e5

  'OTP/active/bg-box-active':      f['Main/White'], // #ffffff / #171717
  'OTP/active/outline-box-active': f['Mono/900'],   // #191919 / #e5e5e5
  'OTP/active/text-active':        f['Mono/900'],   // #191919 / #e5e5e5

  'OTP/disabled/bg-box-disabled':      { light: f['Main/Grey'].light, dark: f['Main/Grey'].light }, // #efefef both
  'OTP/disabled/outline-box-disabled': { light: f['Mono/200'].light, dark: f['Mono/200'].light },   // #cccccc both
  'OTP/disabled/text-disabled':        { light: f['Mono/200'].light, dark: f['Mono/200'].light },   // #cccccc both
};

// ─── Checkbox ─────────────────────────────────────────────────────────────────
export const checkbox = {
  'Checkbox/default/bg-box':           f['Main/White'], // #ffffff / #171717
  'Checkbox/default/outline-box':      f['Mono/200'],   // #cccccc / #484848
  'Checkbox/default/text-placeholder': f['Mono/300'],   // #b2b2b2 / #6a6a6a

  'Checkbox/active/bg-box-active':      f['Main/Primary'], // #352eff / #a1ff5b
  'Checkbox/active/outline-box-active': f['Mono/900'],     // #191919 / #e5e5e5
  'Checkbox/active/text-active':        f['Mono/900'],     // #191919 / #e5e5e5

  'Checkbox/disabled/bg-box-disabled':      f['Mono/100'], // #e5e5e5 / #242424
  'Checkbox/disabled/outline-box-disabled': f['Mono/300'], // #b2b2b2 / #6a6a6a
  'Checkbox/disabled/text-disabled':        f['Mono/200'], // #cccccc / #484848
};

// ─── Toggle ───────────────────────────────────────────────────────────────────
export const toggle = {
  'toggle/default/bg-box':           f['Mono/100'], // #e5e5e5 / #242424
  'toggle/default/text-placeholder': f['Mono/300'], // #b2b2b2 / #6a6a6a

  'toggle/active/bg-box-active': f['Main/Primary'], // #352eff / #a1ff5b
  'toggle/active/text-active':   f['Mono/900'],     // #191919 / #e5e5e5

  'toggle/disabled/bg-box-disabled':   f['Mono/100'], // #e5e5e5 / #242424
  'toggle/disabled/text-disabled':     f['Mono/200'], // #cccccc / #484848
  // Note: dark value in Figma is #e4ebff (same both modes) — mapped to Tint/Primary/200 light
  'toggle/disabled/bg-box-disabled 2': { light: f['Tint/Primary/200'].light, dark: f['Tint/Primary/200'].light },
};

// ─── Alert ────────────────────────────────────────────────────────────────────
// Note: "waring" is the Figma token name (sic) — do NOT correct.
export const alert = {
  'alert/primary/bg-box':      f['System/Primary-soft'], // #352eff1a
  'alert/primary/text-brand':  f['Main/Primary'],        // #352eff / #a1ff5b
  'alert/primary/icon':        f['Main/Primary'],        // #352eff / #a1ff5b

  'alert/waring/bg-box':       f['System/Warning-soft'], // #ff84001a
  'alert/waring/text-warning': f['System/Warning'],      // #ff8400
  'alert/waring/icon':         f['System/Warning'],      // #ff8400

  'alert/success/bg-box':       f['System/Success-soft'], // #629c281a
  'alert/success/text-success': f['System/Success'],      // #629c28
  'alert/success/icon':         f['System/Success'],      // #629c28

  'alert/danger/bg-box':       f['System/Danger-soft'],  // #ff00001a
  'alert/danger/text-danger':  f['System/Danger'],       // #ff0000
  'alert/danger/icon':         f['System/Danger'],       // #ff0000
};

// ─── Badge & Chip ─────────────────────────────────────────────────────────────
// Note: "waring" is the Figma token name (sic) — do NOT correct.
export const badgeChip = {
  'badge & chip/primary/bg-box':  f['Main/Primary'],    // #352eff / #a1ff5b
  'badge & chip/primary/text':    f['Main/White'],      // #ffffff / #171717
  'badge & chip/primary/outline': f['Main/Tertiary 1'], // #7c9dff / #7c9dff
  'badge & chip/primary/icon':    f['Main/White'],      // #ffffff / #171717

  'badge & chip/white/bg-box':  f['Mono/100'],   // #e5e5e5 / #242424
  'badge & chip/white/text':    f['Main/Black'],  // #171717 / #ffffff
  'badge & chip/white/outline': f['Main/Grey'],   // #efefef / #cccccc
  'badge & chip/white/icon':    f['Main/Black'],  // #171717 / #ffffff

  'badge & chip/waring/bg-box':  f['System/Warning-soft'], // #ff84001a
  'badge & chip/waring/text':    f['System/Warning'],      // #ff8400
  'badge & chip/waring/outline': f['System/Warning'],      // #ff8400
  'badge & chip/waring/icon':    f['System/Warning'],      // #ff8400

  'badge & chip/success/bg-box':  f['System/Success-soft'], // #629c281a
  'badge & chip/success/text':    f['System/Success'],      // #629c28
  'badge & chip/success/outline': f['System/Success'],      // #629c28
  'badge & chip/success/icon':    f['System/Success'],      // #629c28

  'badge & chip/danger/bg-box':  f['System/Danger-soft'], // #ff00001a
  'badge & chip/danger/text':    f['System/Danger'],      // #ff0000
  'badge & chip/danger/outline': f['System/Danger'],      // #ff0000
  'badge & chip/danger/icon':    f['System/Danger'],      // #ff0000
};

// ─── Toast ────────────────────────────────────────────────────────────────────
export const toast = {
  'toast/bg-default': f['Main/White'],  // #ffffff / #171717
  'toast/text-title': f['Main/Black'],  // #171717 / #ffffff
  'toast/text-desc':  f['Mono/500'],    // #7f7f7f / #7f7f7f
  'toast/icon':       f['Main/Black'],  // #171717 / #ffffff
  'toast/outline':    f['Main/Grey'],   // #efefef / #cccccc
};

// ─── Divider ──────────────────────────────────────────────────────────────────
// Figma token name is "devider" (intentional typo — match exactly, never correct).
export const divider = {
  'devider/default': { light: f['Main/Grey'].light, dark: f['Mono/200'].dark }, // #efefef / #484848
};

// ─── Border ───────────────────────────────────────────────────────────────────
export const border = {
  'border/default':  f['Main/Black'],   // #171717 / #ffffff
  'border/inverted': f['Main/White'],   // #ffffff / #171717
  'border/active':   f['Main/Primary'], // #352eff / #a1ff5b
  'border/subtle':   { light: f['Main/Grey'].light, dark: f['Mono/300'].light }, // #efefef / #b2b2b2
  'border/disabled': f['Mono/200'],     // #cccccc / #484848
};

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navBar = {
  'nav bar/bg-primary':   { light: f['Main/Tertiary 2'].light, dark: f['Main/White'].light }, // #030192 / #ffffff
  'nav bar/bg-secondary': { light: f['Main/Grey'].light,       dark: f['Main/White'].light }, // #efefef / #ffffff
  'nav bar/bg-tertiary':  { light: f['Main/White'].light,      dark: f['Main/White'].light }, // #ffffff both
  'nav bar/bg-card':      { light: f['Main/Grey'].light,       dark: f['Main/White'].light }, // #efefef / #ffffff
  'nav bar/active-state': { light: f['Main/Primary'].light,    dark: f['Main/White'].light }, // per Figma token
  'nav bar/icon-default': { light: f['Main/Black'].light,      dark: f['Main/White'].light }, // per Figma token
  'nav bar/text-default': { light: f['Main/Black'].light,      dark: f['Main/White'].light }, // per Figma token
};

export const menu = {
  'menu/bg-primary':   { light: f['Main/Tertiary 2'].light, dark: f['Main/White'].light }, // #030192 / #ffffff
  'menu/bg-secondary': { light: f['Main/Grey'].light,       dark: f['Main/White'].light }, // #efefef / #ffffff
  'menu/bg-tertiary':  { light: f['Main/White'].light,      dark: f['Main/White'].light }, // #ffffff both
};

// ─── Tags (from TOKEN.json component layer) ───────────────────────────────────
// Note: tags use baseColors values directly (kiqBase / error / success / info / warning scales)
// These are invariant (same in both modes) — we reference foundation where possible,
// or fall back to foundation system tokens.
export const tags = {
  errorBg:     { light: f['System/Danger'].light,  dark: f['System/Danger'].light  }, // #ee4d37 — note: slightly different red than System/Danger; kept as-is from base
  errorText:   { light: f['Main/White'].light,     dark: f['Main/White'].light     }, // #ffffff
  successBg:   { light: f['System/Success-soft'].light.replace('1a', ''), dark: f['System/Success-soft'].light.replace('1a', '') }, // approximation; true value is baseColors.success[100]
  successText: { light: f['System/Success'].light, dark: f['System/Success'].light },
  infoBg:      { light: f['Tint/Primary/100'].dark,  dark: f['Tint/Primary/100'].dark  }, // #c2d0f2 — Tint/Primary/100 dark approx
  infoText:    { light: f['Shade/Primary/500'].light, dark: f['Shade/Primary/500'].light }, // #1a177f approx → info.500
  warningBg:   { light: f['System/Warning-soft'].light.replace('1a', 'c2'), dark: f['System/Warning-soft'].light.replace('1a', 'c2') }, // approximation; true value is baseColors.warning[100]
  warningText: { light: f['System/Warning'].light, dark: f['System/Warning'].light },
};

// ─── Search (from TOKEN.json component layer) ─────────────────────────────────
// These values map to baseColors.popBlack / popWhite / poliPurple scales.
// All invariant (same light and dark per original file).
export const search = {
  default:            { light: f['Mono/400'].light,   dark: f['Mono/400'].light   }, // #8a8a8a → approx Mono/400 light
  active:             { light: f['Mono/900'].light,   dark: f['Mono/900'].light   }, // #0d0d0d → approx Mono/900 light
  focus:              { light: f['Main/Primary'].light, dark: f['Main/Primary'].light }, // #6a35ff → poliPurple.500, closest is Main/Primary light
  disabled:           { light: f['Mono/200'].light,   dark: f['Mono/200'].light   }, // #d2d2d2 → approx Mono/200 light
  errorState:         { light: f['System/Danger'].light, dark: f['System/Danger'].light }, // #ee4d37
  defaultPlaceholder: { light: f['Mono/400'].light,   dark: f['Mono/400'].light   }, // #8a8a8a
  disabledText:       { light: f['Mono/200'].light,   dark: f['Mono/200'].light   }, // #d2d2d2
};

// ─── Loader ───────────────────────────────────────────────────────────────────
export const loader = {
  'loader/spin': f['Main/Primary'], // #352eff / #a1ff5b
};

// ─── Coachmark ────────────────────────────────────────────────────────────────
export const coachmark = {
  'coachmark/dots':             { light: f['Main/Primary'].light, dark: f['Main/White'].light }, // #352eff / #ffffff
  'coachmark/dot-dash':         { light: f['Main/Primary'].light, dark: f['Main/White'].light },
  'coachmark/text-title':       { light: f['Main/White'].light,   dark: f['Main/White'].light }, // always white
  'coachmark/text-description': { light: f['Main/White'].light,   dark: f['Main/White'].light },
};

// ─── Bubble ───────────────────────────────────────────────────────────────────
// Note: 'bubble/bg-outcoming' uses #352eff19 (primary with ~10% alpha) — unique value stored in baseColors.fyscal.bubbleOutcomingBg
import { baseColors } from './baseColors';

export const bubble = {
  'bubble/bg-incoming':    { light: f['Main/Grey'].light,  dark: f['Main/White'].light }, // #efefef / #ffffff
  'bubble/bg-outcoming':   { light: baseColors.fyscal.bubbleOutcomingBg, dark: f['Main/White'].light }, // #352eff19 / #ffffff
  'bubble/name-incoming':  { light: f['Main/Primary'].light, dark: f['Main/White'].light }, // #352eff / #ffffff
  'bubble/text-outcoming': { light: f['Main/Black'].light,   dark: f['Main/White'].light }, // #171717 / #ffffff
  'bubble/text-incoming':  { light: f['Main/Black'].light,   dark: f['Main/White'].light }, // #171717 / #ffffff
};

// ─── Balance ──────────────────────────────────────────────────────────────────
export const balance = {
  'Balance/Bg':           f['Main/White'], // #ffffff / #171717
  'Balance/Bg-secondary': f['Main/Grey'],  // #efefef / #cccccc
};

// ─── Gain & Loss ──────────────────────────────────────────────────────────────
export const gainLoss = {
  'gain&loss/success/bg-box':    f['System/Success-soft'], // #629c281a
  'gain&loss/success/text-gain': f['System/Success'],      // #629c28
  'gain&loss/success/icon':      f['System/Success'],      // #629c28
  'gain&loss/danger/bg-box':     f['System/Danger-soft'],  // #ff00001a
  'gain&loss/danger/text-loss':  f['System/Danger'],       // #ff0000
  'gain&loss/danger/icon':       f['System/Danger'],       // #ff0000
};

export default {
  background, text, icon, button, inputField, otp, checkbox,
  toggle, alert, badgeChip, toast, divider, border, navBar,
  menu, tags, search, loader, coachmark, bubble, balance, gainLoss,
};
